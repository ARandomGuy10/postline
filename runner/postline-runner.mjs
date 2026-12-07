#!/usr/bin/env node
// Runs Postline's research and drafting on your own computer with Claude Code,
// on your Claude plan. Asks Postline for queued runs every 20 seconds; for each
// one it starts `claude -p` with the same prompt the cloud routine uses, and
// streams what Claude does (searches, API calls, notes, errors) to the run log
// in Postline. Claude works in an empty temporary folder with only Bash, web
// search and web fetch. No dependencies; needs Node 20+ and Claude Code.
//
//   node --env-file=runner/.env runner/postline-runner.mjs
//
// See runner/README.md for the .env values.

import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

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

function claudeArgs(prompt) {
  const base = ["-p", prompt, "--output-format", "stream-json", "--verbose", "--tools", "Bash,WebSearch,WebFetch"];
  // project: the run folder is empty, so the user's own settings and hooks are skipped
  // (a hook that rewrites commands, for one, breaks the allow rule below).
  base.push("--setting-sources", "project", "--strict-mcp-config");
  if (MODE === "strict") base.push("--permission-mode", "dontAsk", "--allowedTools", "Bash(curl *)", "WebSearch", "WebFetch");
  else base.push("--permission-mode", "auto");
  if (env.CLAUDE_MODEL) base.push("--model", env.CLAUDE_MODEL);
  return base;
}

function runClaude(runId, prompt, cwd) {
  return new Promise((resolve) => {
    const child = spawn(CLAUDE, claudeArgs(prompt), { cwd, env: { ...env, POSTLINE_API: API }, stdio: ["ignore", "pipe", "pipe"] });
    let queue = [];
    let last = "";
    let stderr = "";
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
  log(`Run ${run.id}: ${run.kind} started (${MODE} mode)`);
  try {
    const { code, out } = await runClaude(run.id, prompt, cwd);
    if (code === 0) {
      // The prompt has Claude close the run itself. If it is still open, Claude
      // stopped without reporting back, which usually means it couldn't do the work.
      const closed = await api("PATCH", `/agent/runs/${run.id}`, {
        status: "failed",
        error: `Claude finished without reporting back. Last output: ${out}`.slice(0, 1900),
      }).then(
        () => false,
        () => true,
      );
      log(`Run ${run.id}: ${closed ? "finished" : "ended without reporting back, marked failed"}`);
    } else {
      log(`Run ${run.id}: failed\n${out.slice(-800)}`);
      await api("PATCH", `/agent/runs/${run.id}`, { status: "failed", error: out.slice(-1500) || `Claude Code exited with ${code}` }).catch(() => {});
    }
  } finally {
    await rm(cwd, { recursive: true, force: true });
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
  while (!stopping) {
    try {
      const { run } = await api("POST", "/agent/runs/claim");
      if (run) {
        await work(run).catch(async (err) => {
          log(`Run ${run.id}: ${err.message}`);
          await api("PATCH", `/agent/runs/${run.id}`, { status: "failed", error: err.message }).catch(() => {});
        });
        continue;
      }
    } catch (err) {
      log(`Couldn't reach Postline: ${err.message}`);
    }
    await new Promise((r) => setTimeout(r, POLL_MS));
  }
}
