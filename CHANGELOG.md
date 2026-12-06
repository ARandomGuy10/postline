# Changelog

## Milestone 1: scaffold (2026-12-04)
- npm workspaces monorepo: `packages/shared` (stage machine, rules schema, score, ids, app name) and `apps/api` (Cloudflare Worker, Hono, Zod).
- D1 schema and seed (NetWorthTrackr with rules and one X account, WatchlistLabs placeholder).
- `transition()`: the only writer of `posts.stage`; transition table, optimistic version lock, audit event in the same batch.
- Cloudflare Access JWT verification; actor comes from the verified token only (me or routine).
- First `/api` routes: projects, posts list and detail, transition.
- CI: lint, typecheck, tests (Vitest with a local D1 via `@cloudflare/vitest-plugin`).
- `docs/VERIFIED.md` records what was checked against current docs and what changed from the spec.
