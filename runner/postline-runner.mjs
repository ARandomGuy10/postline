#!/usr/bin/env node
// Runs Postline's research and drafting on your own computer with Claude Code,
// on your Claude plan. Asks Postline for queued runs every 20 seconds; for each
// one it starts `claude -p` with the same prompt the cloud routine uses.
// Claude can only run curl (to reach Postline's API) and search the web, in an
// empty temporary folder. No dependencies; needs Node 20+ and Claude Code.
//
//   node --env-file=runner/.env runner/postline-runner.mjs
//
// See runner/README.md for the .env values.

import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const env = process.env;
const API = (env.POSTLINE_API ?? "").replace(/\/+$/, "");
const POLL_MS = Number(env.POSTLINE_POLL_SECONDS ?? 20) * 1000;
const TIMEOUT_MS = Number(env.POSTLINE_RUN_MINUTES ?? 30) * 60 * 1000;
const CLAUDE = env.CLAUDE_BIN ?? "claude";
const PROMPTS = { create: "create.md", rescore: "rescore.md", weekly: "weekly.md" };

for (const k of ["POSTLINE_API", "CF_ACCESS_CLIENT_ID", "CF_ACCESS_CLIENT_SECRET"]) {
  if (!env[k]) {
    console.error(`Missing ${k}. Copy runner/.env.example to runner/.env and fill it in.`);
    process.exit(1);
  }
}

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

function runClaude(prompt, cwd) {
  return new Promise((resolve) => {
    const args = ["-p", prompt, "--permission-mode", "dontAsk", "--allowedTools", "Bash(curl *)", "WebSearch", "WebFetch", "--output-format", "text"];
    if (env.CLAUDE_MODEL) args.push("--model", env.CLAUDE_MODEL);
    const child = spawn(CLAUDE, args, {
      cwd,
      env: { ...env, POSTLINE_API: API },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let out = "";
    child.stdout.on("data", (d) => (out = (out + d).slice(-4000)));
    child.stderr.on("data", (d) => (out = (out + d).slice(-4000)));
    const timer = setTimeout(() => child.kill("SIGTERM"), TIMEOUT_MS);
    child.on("error", (err) => {
      clearTimeout(timer);
      resolve({ code: -1, out: `Could not start Claude Code (${err.message}). Is it installed and signed in?` });
    });
    child.on("close", (code, signal) => {
      clearTimeout(timer);
      resolve({ code: signal ? -1 : code, out: signal ? `Stopped after ${TIMEOUT_MS / 60000} minutes` : out });
    });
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
  log(`Run ${run.id}: ${run.kind} started`);
  try {
    const { code, out } = await runClaude(prompt, cwd);
    if (code === 0) {
      log(`Run ${run.id}: finished`);
      // The prompt has Claude close the run itself; this only catches a run it left open.
      await api("PATCH", `/agent/runs/${run.id}`, { status: "done", summary: "Finished on your computer" }).catch(() => {});
    } else {
      log(`Run ${run.id}: failed\n${out.slice(-800)}`);
      await api("PATCH", `/agent/runs/${run.id}`, { status: "failed", error: out.slice(-1500) || `Claude Code exited with ${code}` }).catch(() => {});
    }
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
}

let stopping = false;
process.on("SIGINT", () => {
  if (stopping) process.exit(130);
  stopping = true;
  log("Stopping after the current run (Ctrl+C again to quit now)");
});

log(`Postline runner watching ${API}`);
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
