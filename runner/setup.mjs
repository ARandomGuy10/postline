#!/usr/bin/env node
// One command to get the runner ready on this computer:
//
//   npm run runner:setup            (asks before installing anything)
//   npm run runner:setup -- --yes   (installs without asking)
//
// It checks Node, Claude Code, ffmpeg (the Library's stills and thumbnails),
// yt-dlp (reading captured reels and videos) and Whisper (what's said in your
// clips, optional), installs what's missing with your package manager
// (Homebrew on a Mac, winget on Windows, apt on Linux), and writes runner/.env
// with Postline's address and the service token if it isn't there yet.
// Nothing is installed without a yes, unless you pass --yes.

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { platform } from "node:os";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";
import { hasCommand } from "./library.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const YES = process.argv.includes("--yes") || process.argv.includes("-y");
const SKIP_WHISPER = process.argv.includes("--no-whisper");

/** The tools the runner uses, how to check each, and how to install it per package manager. */
export const TOOLS = [
  { id: "claude", name: "Claude Code", why: "runs Claude on your plan", required: true, check: ["claude", ["--version"]], install: { brew: null, winget: null, apt: null }, manual: "Install Claude Code from https://claude.com/claude-code, then run `claude` once to sign in" },
  { id: "ffmpeg", name: "ffmpeg", why: "stills and thumbnails for your Library", required: true, check: ["ffmpeg", ["-version"]], install: { brew: "ffmpeg", winget: "Gyan.FFmpeg", apt: "ffmpeg" } },
  { id: "ytdlp", name: "yt-dlp", why: "reads reels and videos you capture", required: false, check: ["yt-dlp", ["--version"]], install: { brew: "yt-dlp", winget: "yt-dlp.yt-dlp", apt: "yt-dlp" } },
  { id: "whisper", name: "Whisper", why: "writes down what's said in your clips", required: false, check: [process.env.POSTLINE_WHISPER || "whisper", ["--help"]], install: { brew: "openai-whisper", winget: null, apt: null }, manual: "pip install openai-whisper" },
];

/** Which package manager this computer has: brew, winget, apt or null. */
export async function packageManager(os = platform()) {
  if (os === "darwin") return (await hasCommand("brew", ["--version"])) ? "brew" : null;
  if (os === "win32") return (await hasCommand("winget", ["--version"])) ? "winget" : null;
  return (await hasCommand("apt-get", ["--version"])) ? "apt" : null;
}

/** The command that installs these packages with this package manager. */
export function installCommand(pm, pkgs) {
  if (!pkgs.length) return null;
  if (pm === "brew") return ["brew", ["install", ...pkgs]];
  if (pm === "winget") return ["winget", ["install", "--silent", "--accept-package-agreements", "--accept-source-agreements", ...pkgs.flatMap((p) => ["--id", p])]];
  if (pm === "apt") return ["sudo", ["apt-get", "install", "-y", ...pkgs]];
  return null;
}

/** Which tools are on this computer: { claude: true, ffmpeg: false, ... }. The runner sends this to Postline. */
export async function checkTools() {
  const out = {};
  for (const t of TOOLS) out[t.id] = await hasCommand(t.check[0], t.check[1]);
  return out;
}

const run = (cmd, args) =>
  new Promise((resolve) => {
    const child = spawn(cmd, args, { stdio: "inherit", shell: platform() === "win32" });
    child.on("close", (code) => resolve(code === 0));
    child.on("error", () => resolve(false));
  });

async function ask(rl, q, def = "") {
  if (YES && def !== "") return def;
  const a = (await rl.question(q)).trim();
  return a || def;
}

async function writeEnv(rl) {
  const file = join(here, ".env");
  if (existsSync(file)) {
    console.log("✓ runner/.env is there");
    return;
  }
  if (YES) {
    console.log("• runner/.env is missing: run this again without --yes to fill it in, or copy runner/.env.example");
    return;
  }
  console.log("\nNow Postline's address and the service token (runner/README.md, step 3):");
  const api = (await ask(rl, "  Postline address (https://...): ")).replace(/\/+$/, "");
  const id = await ask(rl, "  CF-Access Client ID: ");
  const secret = await ask(rl, "  CF-Access Client Secret: ");
  const template = await readFile(join(here, ".env.example"), "utf8");
  const env = template
    .replace(/^POSTLINE_API=.*$/m, `POSTLINE_API=${api}`)
    .replace(/^CF_ACCESS_CLIENT_ID=.*$/m, `CF_ACCESS_CLIENT_ID=${id}`)
    .replace(/^CF_ACCESS_CLIENT_SECRET=.*$/m, `CF_ACCESS_CLIENT_SECRET=${secret}`);
  await writeFile(file, env, { mode: 0o600 });
  console.log("✓ Wrote runner/.env (only you can read it)");
}

async function main() {
  const [major] = process.versions.node.split(".").map(Number);
  console.log(major >= 20 ? `✓ Node ${process.versions.node}` : `✗ Node ${process.versions.node}: the runner needs Node 20 or newer`);
  const pm = await packageManager();
  const have = await checkTools();
  const missing = TOOLS.filter((t) => !have[t.id] && !(t.id === "whisper" && SKIP_WHISPER));
  for (const t of TOOLS) console.log(`${have[t.id] ? "✓" : t.required ? "✗" : "•"} ${t.name}: ${t.why}${have[t.id] ? "" : t.required ? " (missing)" : " (missing, optional)"}`);

  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const auto = missing.filter((t) => pm && t.install[pm]);
    const cmd = installCommand(pm, auto.map((t) => t.install[pm]));
    if (cmd) {
      const line = [cmd[0], ...cmd[1]].join(" ");
      const go = YES || /^y/i.test(await ask(rl, `\nInstall ${auto.map((t) => t.name).join(", ")} now with: ${line} ? [Y/n] `, "y"));
      if (go) console.log((await run(cmd[0], cmd[1])) ? "✓ Installed" : `✗ The install didn't finish. Run it yourself: ${line}`);
    } else if (missing.length && !pm) {
      console.log(`\nNo package manager found. ${platform() === "darwin" ? "Install Homebrew from https://brew.sh, then run this again." : "Install these yourself:"}`);
    }
    for (const t of missing.filter((t) => !(pm && t.install[pm]))) if (t.manual) console.log(`• ${t.name}: ${t.manual}`);
    await writeEnv(rl);
  } finally {
    rl.close();
  }
  const now = await checkTools();
  const stillMissing = TOOLS.filter((t) => t.required && !now[t.id]);
  console.log(stillMissing.length ? `\nStill missing: ${stillMissing.map((t) => t.name).join(", ")}. The runner works without them, but ${stillMissing.map((t) => t.why).join(" and ")} won't.` : "\nAll set. Start the runner with: npm run runner");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
