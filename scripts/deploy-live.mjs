// Deploys the live Worker: build the dashboard, apply D1 migrations, deploy.
// Run by Cloudflare Workers Builds on every merge to main (`npm run deploy:live`).
//
// Safety: a pending migration that deletes data (DELETE FROM, DROP, TRUNCATE)
// stops the whole deploy unless its file name is listed in
// apps/api/migrations/approved-destructive.txt. Add a name there only with the
// owner's go. When it stops, nothing changes on the live site.
import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const API = "apps/api";
const CONFIG = "wrangler.live.jsonc";
const MIGRATIONS = join(API, "migrations");
const DESTRUCTIVE = /\b(DELETE\s+FROM|DROP\s+(TABLE|INDEX|VIEW|TRIGGER)|TRUNCATE)\b/i;

const run = (cmd, opts = {}) => execSync(cmd, { stdio: "inherit", ...opts });
const read = (cmd) => execSync(cmd, { cwd: API, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });

if (!existsSync("apps/web/dist/index.html")) run("npm run build");

const listing = read(`npx wrangler d1 migrations list postline --remote --config ${CONFIG}`);
const pending = /no migrations to apply/i.test(listing) ? [] : [...new Set(listing.match(/\d{4}_[\w-]+\.sql/g) ?? [])];
console.log(pending.length ? `Pending migrations: ${pending.join(", ")}` : "No pending migrations");

const approvedFile = join(MIGRATIONS, "approved-destructive.txt");
const approved = existsSync(approvedFile)
  ? readFileSync(approvedFile, "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"))
  : [];
const blocked = pending.filter((f) => DESTRUCTIVE.test(readFileSync(join(MIGRATIONS, f), "utf8")) && !approved.includes(f));
if (blocked.length) {
  console.error(`\nDeploy stopped: ${blocked.join(", ")} deletes data and is not approved.`);
  console.error(`Add the file name to ${approvedFile} once the owner agrees, then merge again.`);
  process.exit(1);
}

if (pending.length) run(`npx wrangler d1 migrations apply postline --remote --config ${CONFIG}`, { cwd: API });
run(`npx wrangler deploy --config ${CONFIG}`, { cwd: API });
