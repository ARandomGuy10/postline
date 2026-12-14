# Commands

Run from the repo root unless a row says otherwise.

## Everyday

| Command | What it does |
| --- | --- |
| `npm install` | Installs every workspace (`.npmrc` sets `legacy-peer-deps`, needed for vitest's peers). |
| `npm run dev:api` | The Worker on http://localhost:8787 with a local D1. Needs `apps/api/.dev.vars` (copy `.dev.vars.example`). |
| `npm run dev:web` | The dashboard on http://localhost:5173, proxying `/api` to :8787 and sending `x-dev-actor: me`. |
| `npm run check` | Lint, CSS check, typecheck, build and tests. Must pass before every push (CI runs the same). |
| `npm run build` | Builds the dashboard into `apps/web/dist`. |

## Checks one at a time

| Command | What it does |
| --- | --- |
| `npm run lint` | ESLint plus `scripts/check-css.mjs` (no raw colours or font names outside the theme files). |
| `npm run typecheck` | TypeScript in every workspace. |
| `npm test` | Vitest in every workspace, plus the runner's tests (`node --test runner/runner.test.mjs`). |
| `npm test -w @postline/api -- <file or name>` | One API test file or test name. |

## Database (D1)

| Command | What it does |
| --- | --- |
| `npm run db:migrate:local` | Applies `apps/api/migrations/*.sql` to the local database. |
| `npm run db:seed:local` | Loads demo data: two projects (`seed/projects.sql`) and posts and runs (`seed/dev.sql`). Not a migration; fresh installs start empty. |
| `npm run db:migrate:remote -w @postline/api` | Applies migrations to the live database using `wrangler.jsonc`. Prefer `deploy:live`, which checks for destructive migrations first. |
| `cd apps/api && npx wrangler d1 execute postline --local --command "SELECT stage, count(*) FROM posts GROUP BY 1"` | Ad-hoc SQL on the local database. Add `--remote --config wrangler.live.jsonc` for live (read-only queries, please). |
| `cd apps/api && npx wrangler d1 migrations list postline --remote --config wrangler.live.jsonc` | Which migrations are still pending on live. |

New migration: add `apps/api/migrations/00NN_<what>.sql` (next number). One that deletes data (`DELETE FROM`, `DROP`, `TRUNCATE`) blocks the deploy until its file name is in `apps/api/migrations/approved-destructive.txt`.

## Deploying

| Command | What it does |
| --- | --- |
| `npm run deploy:live` | Builds, applies pending D1 migrations (stopping on unapproved destructive ones) and deploys with `apps/api/wrangler.live.jsonc`. Cloudflare Workers Builds runs this on every merge to main. |
| `cd apps/api && npx wrangler secret put <NAME> --config wrangler.live.jsonc` | Sets a Worker secret, such as `SETTINGS_KEY` or `OWNER_EMAIL`. |
| `cd apps/api && npx wrangler tail --config wrangler.live.jsonc` | Streams the live Worker's logs (cron, outbox, errors are JSON lines). |
| `npm run cf-typegen -w @postline/api` | Regenerates Worker binding types after changing `wrangler.jsonc`. |

## Calling the API locally

```sh
curl -H 'x-dev-actor: me' http://localhost:8787/api/projects
curl -H 'x-dev-actor: me' http://localhost:8787/api/pipeline/schema
curl -H 'x-dev-actor: routine' http://localhost:8787/agent/...      # act as a run
curl http://localhost:8787/health
```

`x-dev-actor` only works when `.dev.vars` has `ENVIRONMENT=development` and `DEV_AUTH=1`.

## Runner (Claude Code on your computer)

| Command | What it does |
| --- | --- |
| `npm run runner:setup` | Gets the runner ready: checks Node and Claude Code, installs ffmpeg, yt-dlp and Whisper with Homebrew, winget or apt after asking (`-- --yes` skips the question, `-- --no-whisper` leaves Whisper out), and writes `runner/.env` (Postline's address and the service token) if it's missing. Safe to run again. |
| `npm run runner` | Starts the runner (`node --env-file=runner/.env runner/postline-runner.mjs`). Picks up queued runs every 20 seconds. Ctrl+C stops after the current run. |

See `runner/README.md` for permission modes and keeping it running with launchd.

## Agents (MCP)

```sh
claude mcp add --transport http postline https://<your-postline>/mcp --header "Authorization: Bearer plk_..."
claude mcp list
```

Make the token in Settings > Agents. See `docs/MCP.md`.

## Code graph (for contributors and Claude sessions)

| Command | What it does |
| --- | --- |
| `graphify update .` | Rebuilds `graphify-out/` (AST only, a few seconds). Run before committing code and commit the result. |
| `graphify query "<question>"` | Finds code by meaning. |
| `graphify explain "<X>"`, `graphify path "<A>" "<B>"`, `graphify affected <file>` | Explain a symbol, trace a path, list what a change touches. |
