# Changelog

## Milestone 1: scaffold (2026-12-04)
- npm workspaces monorepo: `packages/shared` (stage machine, rules schema, score, ids, app name) and `apps/api` (Cloudflare Worker, Hono, Zod).
- D1 schema and seed (NetWorthTrackr with rules and one X account, WatchlistLabs placeholder).
- `transition()`: the only writer of `posts.stage`; transition table, optimistic version lock, audit event in the same batch.
- Cloudflare Access JWT verification; actor comes from the verified token only (me or routine).
- First `/api` routes: projects, posts list and detail, transition.
- CI: lint, typecheck, tests (Vitest with a local D1 via `@cloudflare/vitest-plugin`).
- `docs/VERIFIED.md` records what was checked against current docs and what changed from the spec.

## Milestone 3: routine API (2026-12-04)
- `/agent/*` for routines (service token only, 60 requests/minute): projects, context, create/edit/read posts in research or draft, score with server-side total and auto-promotion to review, run status.
- `RoutineClient` (the only caller of Anthropic's `/fire`), `startRun` (run row first, one fire, no retry, refuses a duplicate active run, friendly 429).
- `/api/runs` (start, list, read) and `PATCH /api/posts/:id` for edits with the version lock.
- Hourly cron marks runs stuck in `requested` for 2 hours as failed.
- `routines/create.md`, `routines/rescore.md` and a setup table in `routines/README.md`.
- The Run research sheet and Runs list ship with the dashboard (milestone 2).
