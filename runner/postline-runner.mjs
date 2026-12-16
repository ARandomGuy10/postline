#!/usr/bin/env node
// Runs Postline's research and drafting on your own computer with Claude Code,
// on your Claude plan. Asks Postline for queued runs every 20 seconds; for each
// one it starts `claude -p` with the same prompt the cloud routine uses, and
// streams what Claude does (searches, API calls, notes, errors) to the run log
// in Postline. Claude works in an empty temporary folder with the tools the
// pipeline's steps picked: web, files, code, helper agents, and the owner's own
// skills and connectors when a step names them. A guard hook (runner/guard.mjs)
// blocks connectors and skills no step picked and anything that posts or sends.
// No dependencies; needs Node 20+ and Claude Code.
//
// It also answers the Claude chat in the app (routines/chat.md), every few seconds.
//
//   node --env-file=runner/.env runner/postline-runner.mjs
//
// See runner/README.md for the .env values.

import { execFile, spawn } from "node:child_process";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { scanRoot } from "./library.mjs";
import { checkTools, TOOLS } from "./setup.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const env = process.env;
const API = (env.POSTLINE_API ?? "").replace(/\/+$/, "");
const POLL_MS = Number(env.POSTLINE_POLL_SECONDS ?? 20) * 1000;
const TIMEOUT_MS = Number(env.POSTLINE_RUN_MINUTES ?? 30) * 60 * 1000;
const CLAUDE = env.CLAUDE_BIN ?? "claude";
// auto (recommended): Claude Code's safety classifier approves normal commands and blocks risky ones.
// strict: only curl, web search and web fetch, nothing else.
const MODE = env.POSTLINE_PERMISSION_MODE === "strict" ? "strict" : "auto";
const PROMPTS = { create: "create.md", rescore: "rescore.md", weekly: "weekly.md" };

const headers = {
  "CF-Access-Client-Id": env.CF_ACCESS_CLIENT_ID,
  "CF-Access-Client-Secret": env.CF_ACCESS_CLIENT_SECRET,
  "Content-Type": "application/json",
};
const log = (...a) => console.log(new Date().toLocaleTimeString(), ...a);

async function api(method, path, body) {
  const res = await fetch(`${API}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined, redirect: "manual" });
  if (res.status >= 300 && res.status < 400) throw new Error("Cloudflare Access sent a login page: check the service token and the Access policy");
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error?.message ?? `HTTP ${res.status}`);
  return data;
}

// Never let the service token reach the run log, even if Claude prints a command with it.
const secrets = [env.CF_ACCESS_CLIENT_SECRET, env.CF_ACCESS_CLIENT_ID].filter((s) => s && s.length > 8);
export function redact(text) {
  let t = String(text);
  for (const s of secrets) t = t.split(s).join("[hidden]");
  return t.replace(/(CF-Access-Client-Secret:\s*)\S+/gi, "$1[hidden]");
}
const clip = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

/** Turns one line of `claude --output-format stream-json` into run-log events. */
export function toEvents(msg) {
  const at = new Date().toISOString();
  const out = [];
  const push = (type, text) => text && out.push({ at, type, text: clip(redact(text).trim(), 2000) });
  if (msg.type === "assistant") {
    for (const c of msg.message?.content ?? []) {
      if (c.type === "text") push("note", c.text);
      if (c.type === "tool_use") {
        const i = c.input ?? {};
        if (c.name === "WebSearch") push("search", `Searched: ${i.query ?? ""}`);
        else if (c.name === "WebFetch") push("fetch", `Read: ${i.url ?? ""}`);
        else if (c.name === "Bash") push(/\bcurl\b/.test(i.command ?? "") ? "api" : "tool", `${i.description ? `${i.description}: ` : ""}${i.command ?? ""}`);
        else push("tool", `${c.name}`);
      }
    }
  } else if (msg.type === "user") {
    for (const c of msg.message?.content ?? []) {
      if (c.type !== "tool_result") continue;
      const text = typeof c.content === "string" ? c.content : (c.content ?? []).map((p) => p.text ?? "").join("\n");
      if (c.is_error) push("error", text || "A tool call failed");
      else if (/"error"\s*:\s*\{/.test(text)) push("error", `Postline answered: ${text}`);
    }
  } else if (msg.type === "result") {
    push(msg.is_error ? "error" : "result", msg.result || (msg.is_error ? `Claude stopped (${msg.subtype})` : "Finished"));
  }
  return out;
}

/**
 * What the run used, from Claude Code's final `result` line: tokens, its cost
 * estimate at API prices, time and turns. Null for any other line or when it
 * carries no usage. Shape: runUsageSchema in packages/shared/src/usage.ts.
 */
export function usageOf(msg) {
  if (msg?.type !== "result" || !msg.usage) return null;
  const n = (v) => (Number.isFinite(v) && v >= 0 ? Math.round(v) : 0);
  const u = msg.usage;
  const models = Object.keys(msg.modelUsage ?? {});
  const out = {
    source: "claude-code",
    inputTokens: n(u.input_tokens),
    outputTokens: n(u.output_tokens),
    cacheReadTokens: n(u.cache_read_input_tokens),
    cacheWriteTokens: n(u.cache_creation_input_tokens),
  };
  if (Number.isFinite(msg.total_cost_usd) && msg.total_cost_usd >= 0) out.costUsd = Math.round(msg.total_cost_usd * 10000) / 10000;
  if (Number.isFinite(msg.duration_ms)) out.durationMs = n(msg.duration_ms);
  if (Number.isFinite(msg.num_turns)) out.turns = n(msg.num_turns);
  // The main model: the one with the most output tokens.
  const main = models.sort((a, b) => (msg.modelUsage[b]?.outputTokens ?? 0) - (msg.modelUsage[a]?.outputTokens ?? 0))[0];
  if (main && /^[\w.:@/[\]-]{1,80}$/.test(main)) out.model = main;
  return out;
}

// Step tools (packages/shared/src/pipeline.ts STEP_TOOLS) to Claude Code's built-in tools.
// Bash is always there: Claude reaches Postline with curl.
const BUILTIN = {
  search: ["WebSearch"],
  read: ["WebFetch"],
  postline: [],
  files: ["Read", "Write", "Edit", "Glob", "Grep"],
  code: [],
  agents: ["Agent"],
  skills: ["Skill"],
  connectors: [],
};
// Runs queued before steps picked tools get what every run had then.
const OLD_TOOLSET = { tools: ["search", "read", "postline"], connectors: [], skills: [] };

/** The run's toolset from its payload, with anything unexpected dropped. */
export function toolsetOf(payload) {
  const t = payload?.toolset;
  if (!t || !Array.isArray(t.tools)) return OLD_TOOLSET;
  const names = (xs) => (Array.isArray(xs) ? xs.filter((x) => typeof x === "string" && /^[\w .:@/+-]{1,80}$/.test(x)) : []);
  return { tools: t.tools.filter((x) => x in BUILTIN), connectors: names(t.connectors), skills: names(t.skills) };
}

export function claudeArgs(prompt, toolset = OLD_TOOLSET, mode = MODE) {
  const builtins = ["Bash", ...new Set(toolset.tools.flatMap((t) => BUILTIN[t] ?? []))];
  const base = ["-p", prompt, "--output-format", "stream-json", "--verbose", "--tools", builtins.join(",")];
  // The owner's own setup (user settings: MCP servers, claude.ai connectors,
  // skills, plugins) only loads when a step picked a connector or a skill.
  // Otherwise the run is sealed off: only the run folder's project settings,
  // which hold Postline's guard hook, and no MCP servers at all.
  const own = toolset.connectors.length > 0 || toolset.skills.length > 0;
  if (own) base.push("--setting-sources", "user,project,local");
  else base.push("--setting-sources", "project", "--strict-mcp-config");
  if (!toolset.skills.length) base.push("--disallowedTools", "Skill");
  if (!toolset.connectors.length) base.push("--disallowedTools", "mcp__*");
  if (mode === "strict") {
    const allow = ["Bash(curl *)", ...builtins.filter((b) => b !== "Bash")];
    if (toolset.tools.includes("code")) allow.push("Bash(python3 *)", "Bash(node *)", "Bash(jq *)");
    for (const c of toolset.connectors) allow.push(`mcp__${mcpName(c)}`);
    base.push("--permission-mode", "dontAsk", "--allowedTools", ...allow);
  } else base.push("--permission-mode", "auto");
  if (env.CLAUDE_MODEL) base.push("--model", env.CLAUDE_MODEL);
  return base;
}

/** Claude Code's server part of an MCP tool name ("claude.ai Notion" -> "claude_ai_Notion"). */
export const mcpName = (s) => s.replace(/[^A-Za-z0-9_-]/g, "_");

/** Puts Postline's guard hook in the run folder, where `--setting-sources project` finds it. */
async function installGuard(cwd, toolset) {
  await mkdir(join(cwd, ".claude"), { recursive: true });
  const policy = join(cwd, ".claude", "postline-guard.json");
  await writeFile(policy, JSON.stringify({ connectors: toolset.connectors, skills: toolset.skills }));
  const command = `${JSON.stringify(process.execPath)} ${JSON.stringify(join(here, "guard.mjs"))} ${JSON.stringify(policy)}`;
  const settings = { hooks: { PreToolUse: [{ matcher: "mcp__.*|Skill", hooks: [{ type: "command", command, timeout: 10 }] }] } };
  await writeFile(join(cwd, ".claude", "settings.json"), JSON.stringify(settings, null, 2));
}

function runClaude(runId, prompt, cwd, toolset) {
  return new Promise((resolve) => {
    const child = spawn(CLAUDE, claudeArgs(prompt, toolset), { cwd, env: { ...env, POSTLINE_API: API }, stdio: ["ignore", "pipe", "pipe"] });
    let queue = [];
    let last = "";
    let stderr = "";
    let usage = null;
    const flush = async () => {
      if (!queue.length) return;
      const batch = queue.splice(0, 100);
      await api("POST", `/agent/runs/${runId}/events`, { events: batch }).catch((err) => log(`Run ${runId}: log upload failed (${err.message})`));
    };
    const ticker = setInterval(flush, 3000);
    createInterface({ input: child.stdout }).on("line", (line) => {
      let msg;
      try {
        msg = JSON.parse(line);
      } catch {
        return;
      }
      usage = usageOf(msg) ?? usage;
      for (const e of toEvents(msg)) {
        queue.push(e);
        last = e.text;
      }
    });
    child.stderr.on("data", (d) => (stderr = (stderr + d).slice(-2000)));
    const timer = setTimeout(() => child.kill("SIGTERM"), TIMEOUT_MS);
    const done = async (result) => {
      clearTimeout(timer);
      clearInterval(ticker);
      await flush();
      await flush();
      if (usage) await api("PUT", `/agent/runs/${runId}/usage`, usage).catch((err) => log(`Run ${runId}: usage upload failed (${err.message})`));
      resolve(result);
    };
    child.on("error", (err) => done({ code: -1, out: `Could not start Claude Code (${err.message}). Is it installed and signed in?` }));
    child.on("close", (code, signal) =>
      done({ code: signal ? -1 : code, out: signal ? `Stopped after ${TIMEOUT_MS / 60000} minutes` : redact(stderr.trim() || last) }),
    );
  });
}

async function work(run) {
  const file = PROMPTS[run.kind];
  if (!file) return api("PATCH", `/agent/runs/${run.id}`, { status: "failed", error: `Unknown run kind ${run.kind}` });
  const prompt = `${await readFile(join(here, "..", "routines", file), "utf8")}

<routine-fire-payload>
${JSON.stringify(run.payload)}
</routine-fire-payload>`;
  const cwd = await mkdtemp(join(tmpdir(), "postline-run-"));
  const toolset = toolsetOf(run.payload);
  await installGuard(cwd, toolset);
  const extra = [...toolset.connectors, ...toolset.skills];
  log(`Run ${run.id}: ${run.kind} started (${MODE} mode; tools ${toolset.tools.join(", ")}${extra.length ? `; ${extra.join(", ")}` : ""})`);
  try {
    const { code, out } = await runClaude(run.id, prompt, cwd, toolset);
    if (code === 0) {
      // The prompt has Claude close the run itself. If it is still open, Claude
      // stopped without reporting back, which usually means it couldn't do the work.
      const closed = await api("PATCH", `/agent/runs/${run.id}`, {
        status: "failed",
        // A run in several sessions: only this leg. Once Claude reported it done, Postline has moved on and refuses this.
        ...(run.payload?.leg ? { leg: run.payload.leg } : {}),
        error: `Claude finished without reporting back. Last output: ${out}`.slice(0, 1900),
      }).then(
        () => false,
        () => true,
      );
      log(`Run ${run.id}: ${closed ? "finished" : "ended without reporting back, marked failed"}`);
    } else {
      log(`Run ${run.id}: failed\n${out.slice(-800)}`);
      await api("PATCH", `/agent/runs/${run.id}`, { status: "failed", error: out.slice(-1500) || `Claude Code exited with ${code}`, ...(run.payload?.leg ? { leg: run.payload.leg } : {}) }).catch(() => {});
    }
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
}

// Captured links (quick capture in the app, the share sheet, the Shortcut):
// when no run is waiting, read one link with Claude Code on this computer and
// tell Postline what it found (title, transcript, length, views vs usual).
const ENRICH_MS = Number(env.POSTLINE_ENRICH_MINUTES ?? 10) * 60 * 1000;
const ENRICH_TOOLSET = { tools: ["search", "read"], connectors: [], skills: [] };

/** The last JSON object in Claude's answer, or null. */
export function parseEnrichment(text) {
  const s = String(text ?? "");
  for (let end = s.lastIndexOf("}"); end > 0; end = s.lastIndexOf("}", end - 1)) {
    for (let start = s.lastIndexOf("{", end); start >= 0; start = s.lastIndexOf("{", start - 1)) {
      try {
        const v = JSON.parse(s.slice(start, end + 1));
        if (v && typeof v === "object" && !Array.isArray(v)) return v;
      } catch {
        // keep looking further left
      }
    }
  }
  return null;
}

/** Keeps only the fields Postline takes, with the right types (Postline checks again). */
export function cleanEnrichment(v) {
  const out = {};
  const str = (k, n) => typeof v?.[k] === "string" && v[k].trim() && (out[k] = clip(redact(v[k]).trim(), n));
  const num = (k, int) => Number.isFinite(v?.[k]) && v[k] >= 0 && (out[k] = int ? Math.round(v[k]) : v[k]);
  str("title", 300); str("author", 200); str("platform", 40); str("summary", 1500); str("transcript", 12000); str("hook", 300); str("error", 500);
  num("lengthSeconds"); num("views", true); num("usualViews", true);
  return out;
}

/** Runs Claude Code once with a toolset in cwd and returns its final answer ("" when it fails or times out). */
function ask(prompt, toolset, cwd, ms) {
  return new Promise((resolve) => {
    const child = spawn(CLAUDE, claudeArgs(prompt, toolset), { cwd, env: { ...env, POSTLINE_API: API }, stdio: ["ignore", "pipe", "ignore"] });
    let result = "";
    createInterface({ input: child.stdout }).on("line", (line) => {
      try {
        const msg = JSON.parse(line);
        if (msg.type === "result") result = msg.result ?? "";
      } catch {
        // not a JSON line
      }
    });
    const timer = setTimeout(() => child.kill("SIGTERM"), ms);
    child.on("error", () => { clearTimeout(timer); resolve(""); });
    child.on("close", () => { clearTimeout(timer); resolve(result); });
  });
}

async function enrich(note) {
  const cwd = await mkdtemp(join(tmpdir(), "postline-link-"));
  try {
    await installGuard(cwd, ENRICH_TOOLSET);
    const template = await readFile(join(here, "..", "routines", "enrich-link.md"), "utf8");
    const prompt = template.replace("{{URL}}", note.url).replace("{{TEXT}}", note.body || "(nothing)");
    const answer = await ask(prompt, ENRICH_TOOLSET, cwd, ENRICH_MS);
    const found = cleanEnrichment(parseEnrichment(answer));
    const failed = !!found.error || Object.keys(found).length === 0;
    if (failed && !found.error) found.error = "Claude couldn't read this link";
    await api("PUT", `/agent/notes/${note.id}/enrichment`, { status: failed ? "failed" : "done", enrichment: found });
    log(`Link ${note.url}: ${failed ? `couldn't read it (${found.error})` : "read"}`);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
}

// The library: folders of the owner's own photos and videos, added in the app.
// Claude only gets file tools here: it looks at stills in a temporary folder.
const LIBRARY_TOOLSET = { tools: ["files"], connectors: [], skills: [] };
const DESCRIBE_MS = Number(env.POSTLINE_DESCRIBE_MINUTES ?? 10) * 60 * 1000;

async function catalogue(root, folders) {
  const template = await readFile(join(here, "..", "routines", "describe-library.md"), "utf8");
  const askLibrary = async (prompt, cwd) => {
    await installGuard(cwd, LIBRARY_TOOLSET);
    return ask(prompt, LIBRARY_TOOLSET, cwd, DESCRIBE_MS);
  };
  await scanRoot(root, folders ?? [], { api, ask: askLibrary, log, template });
}

// What Claude Code has on this computer, so the step picker in Studio can offer it.
const INVENTORY_MS = 60 * 60 * 1000;
const okName = (n) => /^[\w .:@/+-]{1,80}$/.test(n);

/** Parses `claude mcp list`: lines like "claude.ai Notion: https://… - ✓ Connected". */
export function parseMcpList(text) {
  const out = [];
  for (const line of String(text).split("\n")) {
    const m = /^(.+?): .* - (✓|✔|✗|✘|!|⚠)\s*(.*)$/.exec(line.trim());
    if (m && okName(m[1])) out.push({ name: m[1], ok: m[2] === "✓" || m[2] === "✔" });
  }
  return out;
}

/** Reads `name:` and `description:` from a SKILL.md's front matter. */
export function skillMeta(md) {
  const fm = /^---\n([\s\S]*?)\n---/.exec(String(md))?.[1] ?? "";
  const field = (k) => new RegExp(`^${k}:\\s*(.*)$`, "m").exec(fm)?.[1]?.trim().replace(/^["']|["']$/g, "") ?? "";
  return { name: field("name"), desc: field("description").slice(0, 200) };
}

async function skillsIn(dir, prefix) {
  const out = [];
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
  for (const e of entries) {
    if (!e.isDirectory()) continue;
    const md = await readFile(join(dir, e.name, "SKILL.md"), "utf8").catch(() => null);
    if (md === null) continue;
    const meta = skillMeta(md);
    const name = `${prefix}${meta.name || e.name}`;
    if (okName(name)) out.push({ name, desc: meta.desc });
  }
  return out;
}

async function findSkills() {
  const home = join(homedir(), ".claude");
  const skills = await skillsIn(join(home, "skills"), "");
  // Plugin skills are called "<plugin>:<skill>".
  const installed = JSON.parse((await readFile(join(home, "plugins", "installed_plugins.json"), "utf8").catch(() => "{}")) || "{}");
  for (const [id, entries] of Object.entries(installed.plugins ?? {})) {
    const plugin = id.split("@")[0];
    for (const e of Array.isArray(entries) ? entries : [entries]) {
      if (e?.installPath) skills.push(...(await skillsIn(join(e.installPath, "skills"), `${plugin}:`)));
    }
  }
  const seen = new Set();
  return skills.filter((s) => !seen.has(s.name) && seen.add(s.name)).slice(0, 300);
}

function mcpList() {
  return new Promise((resolve) => {
    execFile(CLAUDE, ["mcp", "list"], { timeout: 90_000, maxBuffer: 1 << 20 }, (err, stdout) => resolve(err && !stdout ? "" : stdout));
  });
}

async function reportInventory() {
  try {
    const [list, skills, tools] = await Promise.all([mcpList(), findSkills(), checkTools()]);
    const connectors = parseMcpList(list).slice(0, 100);
    await api("PUT", "/agent/runner/inventory", { at: new Date().toISOString(), connectors, skills, tools });
    const missing = TOOLS.filter((t) => !tools[t.id]);
    if (missing.length) log(`Not installed: ${missing.map((t) => `${t.name} (${t.why})`).join(", ")}. Run: npm run runner:setup`);
    log(`Told Postline about ${connectors.length} connectors and ${skills.length} skills on this computer`);
  } catch (err) {
    log(`Couldn't report connectors and skills: ${err.message}`);
  }
}


// The Claude chat in the app: requests wait in Postline and this runner does them
// with Claude Code on this computer, one at a time, alongside runs. Claude only
// gets Postline's MCP tools (with a token made for that one request, which can't
// approve, schedule or send) plus web search and reading pages.
const CHAT_POLL_MS = Number(env.POSTLINE_CHAT_POLL_SECONDS ?? 5) * 1000;

/** A plain-words line for what Claude is doing, from a tool it calls. */
const ACTIVITY = {
  get_today: "Checking what needs you", get_activity: "Checking what's running", list_posts: "Looking through your posts", get_post: "Reading a post",
  edit_post: "Editing a post", move_post: "Moving a post", request_changes: "Sending a post back", create_post: "Adding a post",
  get_project: "Reading the project's rules", update_project: "Saving a rule", list_projects: "Finding the project",
  start_run: "Starting a run", retry_run: "Retrying a run", list_runs: "Checking runs", get_run: "Checking a run",
  add_note: "Saving an idea", capture_idea: "Saving an idea", list_notes: "Reading your ideas",
  get_metrics: "Reading how posts did", get_learnings: "Reading what worked", search_library: "Searching your library", get_library: "Looking at your library",
  get_pipeline: "Reading the recipe", save_pipeline: "Saving the recipe", get_studio: "Looking at the project",
};
export function activityOf(toolName) {
  if (toolName === "WebSearch") return "Searching the web";
  if (toolName === "WebFetch") return "Reading a page";
  const m = /^mcp__postline__(\w+)$/.exec(toolName ?? "");
  if (!m) return null;
  return ACTIVITY[m[1]] ?? "Working in Postline";
}

/** Claude Code's arguments for a chat request: Postline's MCP server only, no shell, no files, nothing of the owner's own setup. */
export function chatArgs(prompt, mcpConfigPath) {
  const args = [
    "-p", prompt, "--output-format", "stream-json", "--verbose",
    "--tools", "WebSearch,WebFetch",
    "--mcp-config", mcpConfigPath, "--strict-mcp-config",
    "--setting-sources", "project",
    "--permission-mode", "dontAsk",
    "--allowedTools", "mcp__postline", "WebSearch", "WebFetch",
    "--disallowedTools", "Skill", "Bash",
  ];
  if (env.CLAUDE_MODEL) args.push("--model", env.CLAUDE_MODEL);
  return args;
}

/** The chat prompt with the request and where the owner is filled in. */
export function chatPrompt(template, job) {
  const history = (job.history ?? []).map((h) => `- You: ${h.you}\n  Claude: ${h.claude}`).join("\n") || "(nothing yet)";
  const fill = { PROJECT: job.project ? `${job.project.name} (${job.project.slug})` : "all projects", SCREEN: job.screen || "home", POST: job.postId || "none", HISTORY: history, REQUEST: job.text };
  return template.replace(/\{\{(\w+)\}\}/g, (all, k) => (k in fill ? fill[k] : all));
}

/** Claude's reply and next steps from its final answer. Without the JSON, the answer's text is the reply. */
export function chatAnswer(text) {
  const v = parseEnrichment(text);
  const reply = typeof v?.reply === "string" && v.reply.trim() ? v.reply : String(text ?? "").replace(/\{[\s\S]*\}\s*$/, "");
  const next = Array.isArray(v?.next) ? v.next.filter((x) => typeof x === "string" && x.trim()).map((x) => clip(x.trim(), 60)).slice(0, 3) : [];
  return { reply: clip(redact(reply).trim() || "Done.", 1500), next };
}

async function doChat(job, token) {
  const cwd = await mkdtemp(join(tmpdir(), "postline-chat-"));
  const mcpConfig = join(cwd, "postline-mcp.json");
  await writeFile(mcpConfig, JSON.stringify({
    mcpServers: { postline: { type: "http", url: `${API}/mcp`, headers: { Authorization: `Bearer ${token}`, "CF-Access-Client-Id": env.CF_ACCESS_CLIENT_ID, "CF-Access-Client-Secret": env.CF_ACCESS_CLIENT_SECRET } } },
  }), { mode: 0o600 });
  const minutes = Number(env.POSTLINE_CHAT_MINUTES ?? 10);
  log(`Chat: ${clip(job.text, 80)}`);
  try {
    const template = await readFile(join(here, "..", "routines", "chat.md"), "utf8");
    const result = await new Promise((resolve) => {
      const child = spawn(CLAUDE, chatArgs(chatPrompt(template, job), mcpConfig), { cwd, env: { ...env, POSTLINE_API: API }, stdio: ["ignore", "pipe", "pipe"] });
      let final = null;
      let failed = false;
      let stderr = "";
      let sent = "";
      let pending = null;
      // Tell Postline what Claude is doing, at most every 2 seconds; stop Claude if the owner pressed Stop.
      const ticker = setInterval(async () => {
        if (!pending || pending === sent) return;
        sent = pending;
        const r = await api("PATCH", `/agent/chat/${job.id}`, { activity: pending }).catch(() => null);
        if (r?.status === "stopped") child.kill("SIGTERM");
      }, 2000);
      createInterface({ input: child.stdout }).on("line", (line) => {
        let msg;
        try { msg = JSON.parse(line); } catch { return; }
        if (msg.type === "assistant") for (const c of msg.message?.content ?? []) if (c.type === "tool_use") pending = activityOf(c.name) ?? pending;
        if (msg.type === "result") { final = msg.result ?? ""; failed = !!msg.is_error; }
      });
      child.stderr.on("data", (d) => (stderr = (stderr + d).slice(-1500)));
      const timer = setTimeout(() => child.kill("SIGTERM"), minutes * 60_000);
      const end = (out) => { clearTimeout(timer); clearInterval(ticker); resolve(out); };
      child.on("error", (err) => end({ error: `Could not start Claude Code (${err.message}). Is it installed and signed in?` }));
      child.on("close", (code, signal) => {
        if (final !== null && !failed) end({ text: final });
        else end({ error: signal ? `Stopped${signal === "SIGTERM" ? "" : ` (${signal})`}` : redact(final || stderr.trim() || `Claude Code exited with ${code}`) });
      });
    });
    if (result.error) {
      await api("PATCH", `/agent/chat/${job.id}`, { status: "failed", error: clip(result.error, 1500) }).catch(() => {});
      log(`Chat failed: ${clip(result.error, 200)}`);
    } else {
      await api("PATCH", `/agent/chat/${job.id}`, { status: "done", ...chatAnswer(result.text) });
      log("Chat answered");
    }
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
}

async function chatLoop(isStopping) {
  while (!isStopping()) {
    try {
      const { job, token } = await api("POST", "/agent/chat/claim");
      if (job && token) {
        await doChat(job, token).catch(async (err) => {
          log(`Chat: ${err.message}`);
          await api("PATCH", `/agent/chat/${job.id}`, { status: "failed", error: clip(err.message, 1500) }).catch(() => {});
        });
        continue;
      }
    } catch {
      // The main loop reports when Postline can't be reached.
    }
    await new Promise((r) => setTimeout(r, CHAT_POLL_MS));
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const k of ["POSTLINE_API", "CF_ACCESS_CLIENT_ID", "CF_ACCESS_CLIENT_SECRET"]) {
    if (!env[k]) {
      console.error(`Missing ${k}. Copy runner/.env.example to runner/.env and fill it in.`);
      process.exit(1);
    }
  }
  let stopping = false;
  process.on("SIGINT", () => {
    if (stopping) process.exit(130);
    stopping = true;
    log("Stopping after the current run (Ctrl+C again to quit now)");
  });

  log(`Postline runner watching ${API} (${MODE} mode)`);
  // Chat requests run next to runs, so a long run doesn't keep the chat waiting.
  chatLoop(() => stopping);
  let lastInventory = 0;
  while (!stopping) {
    if (Date.now() - lastInventory > INVENTORY_MS) {
      lastInventory = Date.now();
      await reportInventory();
    }
    try {
      const { run } = await api("POST", "/agent/runs/claim");
      if (run) {
        await work(run).catch(async (err) => {
          log(`Run ${run.id}: ${err.message}`);
          await api("PATCH", `/agent/runs/${run.id}`, { status: "failed", error: err.message }).catch(() => {});
        });
        continue;
      }
      const { note } = await api("POST", "/agent/notes/enrich/claim");
      if (note) {
        await enrich(note).catch(async (err) => {
          log(`Link ${note.url}: ${err.message}`);
          await api("PUT", `/agent/notes/${note.id}/enrichment`, { status: "failed", enrichment: { error: clip(err.message, 500) } }).catch(() => {});
        });
        continue;
      }
      const scan = await api("POST", "/agent/library/scan/claim");
      if (scan.root) {
        await catalogue(scan.root, scan.folders).catch(async (err) => {
          log(`Library ${scan.root.path}: ${err.message}`);
          await api("PATCH", `/agent/library/roots/${scan.root.id}`, { status: "failed", error: clip(err.message, 500) }).catch(() => {});
        });
        continue;
      }
    } catch (err) {
      log(`Couldn't reach Postline: ${err.message}`);
    }
    await new Promise((r) => setTimeout(r, POLL_MS));
  }
}
