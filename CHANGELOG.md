# Changelog

## Milestone 2: dashboard

- `apps/web`: React 19 dashboard in the Lightbox look. Today (covered-until, what needs you, coverage per channel), Review session (one post at a time, A/E/S/X/J/K, Undo toasts, end-of-session tally), Board (five columns, search and pager per column, drag review cards to Queued or Drafts), Post drawer (edit with live character count, score, research, history), Studio (agent line with the learning loop, per-agent panel, runs), Run research sheet, keyboard shortcuts under "?".
- UI kit in `apps/web/src/components/ui`: Button, IconButton, IconLink, Icon, Menu, Select, Drawer, Sheet, Field, TextField, TextInput, TextArea, SearchBox, Segmented, Skeleton, Pager, FoldRow, ProgressBar, ScoreBar, ScoreBreakdown, RuleCheck, StageLabel, PlatformPreview, Coverage, Toast.
- Themes: dark and light from one set of token names in `themes.css`; fonts are a token too.
- Guards: ESLint blocks native controls in screens and raw colours or font names in TS; `scripts/check-css.mjs` does the same for CSS.
- API: `GET /api/today`, `GET /api/studio`, `GET /api/accounts`; `GET /api/posts?stage=` takes a comma-separated list.
- The Worker serves the built dashboard (`assets`), with `/api`, `/agent` and `/health` going to the Worker first.
- `npm run db:seed:local` loads demo posts for local runs.
- Calendar, Results and Settings are placeholders until milestones 5 to 7.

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
