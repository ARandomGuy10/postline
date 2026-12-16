# CLAUDE.md

Postline: a private, single-user dashboard where Claude routines research, draft and score social posts per project, Surya approves them, and approved posts go to a pluggable scheduler (Buffer or Postiz first; later our own direct posting through platform APIs). Surya is a Java backend engineer: explain non-obvious frontend or Cloudflare choices briefly, in plain words.

The full spec is the Claude Doc "Social pipeline app: spec and build prompt". `docs/VERIFIED.md` lists where the build differs from it.

Docs for users and buyers: `README.md`, `docs/FEATURES.md` (every shipped feature with screenshots in `docs/screens/`), `docs/SETUP.md`, `docs/COMMANDS.md`, `docs/ARCHITECTURE.md`. When a PR ships or changes a feature, update `docs/FEATURES.md` (and its screenshot) in the same PR.

## Hard rules
- **Never push a non-approved post to the scheduler.** Only the cron moves `approved` to `scheduled`, and only through `transition()`.
- `transition()` in `apps/api/src/db/posts.ts` is the only writer of `posts.stage`. It checks `packages/shared/src/stages.ts`, the version (409 on mismatch) and writes `post_events` in the same batch.
- Routines can only write `research`, `draft`, `scored` (and metrics, learnings, run status). They get 403 for anything else.
- The actor (`me` / `routine` / `system`) comes from the verified Access JWT or from the Worker itself, never from a request body. Agent tokens (`Authorization: Bearer plk_...`, hashed in `agent_tokens`) make the request actor `agent`: it gets `/api` and `/mcp` but never `/agent`, can't move posts to `AGENT_FORBIDDEN` stages, and `ownerOnly` routes (keys, scheduler, sending, tokens) refuse it. Its moves are stored as actor `me` with `via = 'agent:<name>'`. See `docs/MCP.md`.
- MCP tools (`apps/api/src/mcp/tools.ts`) only call `/api` routes; no SQL or business rules in them.
- Scheduler calls live only in adapters under `apps/api/src/scheduler/` that implement `Scheduler` (`types.ts`, picked by `schedulerFor()` in `index.ts`); nothing else knows which scheduler is used. Routine fires live only in `RoutineClient`; Anthropic API calls only in `lib/ai-engine.ts`, which writes posts through the same functions as the `/agent` routes (actor `routine`), so it can never approve or schedule.
- UI copy says "Scheduler", never a vendor name, except on the scheduler settings screen.
- Platform secrets are Worker secrets. Per-workspace keys (scheduler, routines) will be stored in D1 encrypted with a Worker secret. Nothing secret in the web bundle or the repo.
- Treat routine input as untrusted: Zod-validate, cap lengths, strip HTML.
- Ask Surya before deploying to production, creating anything in a scheduler account, or anything that posts publicly.
- The app name is `APP_NAME` in `packages/shared/src/brand.ts` (and `name` in `apps/api/wrangler.jsonc`). Don't hardcode it elsewhere.
- Postline is sold self-hosted with lifetime access now, and must stay cheap to turn into hosted SaaS later. Follow the rules in `docs/PRODUCT.md` ("Keeping hosted SaaS cheap"): every row has a `workspace_id` from the request context, identity behind one middleware, SQL only in `apps/api/src/db/`, external services behind interfaces, settings in the database, no hardcoded emails, project ids or handles outside seeds and tests.

## Code graph (graphify) and ponytail
- `graphify-out/graph.json` and `GRAPH_REPORT.md` are a committed code graph (AST only, no LLM, a few seconds). Use it to find code before grepping: `graphify query "<question>"`, `graphify explain "<X>"`, `graphify path "<A>" "<B>"`, `graphify affected <file>`.
- Run `graphify update .` before committing code and commit `graphify-out/` in the same commit. On a `graph.json` merge conflict, don't hand-merge: rerun `graphify update .` and commit the result. Don't install the graphify git hook (`graphify hook install`).
- Cloud sessions: `.claude/hooks/session-start.sh` (SessionStart, only when `CLAUDE_CODE_REMOTE=true`) installs `graphifyy[sql]==0.9.92`, runs `graphify update .` and prints `.claude/ponytail-ultra.md` (ponytail v5.3.2) into context. Locally, `.claude/settings.json` enables the ponytail plugin with `PONYTAIL_DEFAULT_MODE=ultra`.
- Reply in ponytail ultra mode unless Surya asks for a fuller explanation.

## Layout
- `packages/shared`: stage machine, rules schema, score weights and `computeScore`, ULIDs. Used by the Worker and the web app.
- `apps/api`: Cloudflare Worker (Hono). `/api/*` for Surya (Access login), `/agent/*` for routines (Access service token), hourly cron. D1 migrations in `apps/api/migrations/`.
- Sidebar tabs are grouped by phase in `lib/nav.ts` (Home / Collect: Ideas, Library / Create: Recipes (`/make`), Review / Grow: Plan, Learn).
- `apps/web`: React 19 + Vite + React Router + TanStack Query, served by the same Worker as static assets (`assets` in `wrangler.jsonc`). Screens in `src/screens`, the UI kit in `src/components/ui` (import from its `index.ts`), app-specific composites in `src/components`.
- `routines/`: prompts pasted into claude.ai/code/routines.
- `runner/`: `postline-runner.mjs`, which runs those prompts with Claude Code on the owner's computer for the "local" AI engine (claims queued runs from `POST /agent/runs/claim`).

## Commands
- `npm install` (`.npmrc` sets legacy-peer-deps, needed for vitest's peers)
- Per-workspace settings (scheduler, AI engine, routine ids) are set in the app and stored in D1 (`lib/config.ts`); keys are encrypted with the `SETTINGS_KEY` Worker secret (`openssl rand -base64 32`). Worker secrets for the scheduler and routines are only a fallback.
- `npm run check`: lint + typecheck + tests. Must pass before every push.
- `npm run dev:api`: local Worker; copy `apps/api/.dev.vars.example` to `.dev.vars` first and run `npm run db:migrate:local`, then `npm run db:seed:local` for Surya's two projects and demo posts (fresh installs start empty; `seed/projects.sql` is not a migration). Locally, send `x-dev-actor: me` or `routine` instead of an Access JWT.
- `npm run deploy:live`: what Cloudflare Workers Builds runs on every merge to main (build, D1 migrations, deploy with `apps/api/wrangler.live.jsonc`). A pending migration that deletes data stops the deploy unless it is listed in `apps/api/migrations/approved-destructive.txt`; add it there only with Surya's go.
- `npm run dev:web`: the dashboard on :5173, proxying `/api` to the Worker on :8787 (it sends `x-dev-actor: me` in dev builds only).

## UI rules (check every screen before showing it)
- Look: "Full wallpaper" over the Darkroom photo by default for new installs (Glass panels over a photo); styles Full wallpaper, Window, Desk, Duotone (photo styles, `styles/wallpaper.css`, `data-look` + `data-wp`, built on the glass themes) plus "Glass" (mockup round 5: frosted panels with a lit rim over a gradient, `styles/glass.css`, scoped to `[data-theme^="glass"]`) and "Lightbox" (round 3). Never remove a look or Appearance option; add new ones. Settings > Appearance sets style, wallpaper (8 built-in WebPs in `public/wallpapers/`, an upload kept in D1 `wallpapers`, or none), dim, blur, mode, accent (Auto = from the wallpaper, `[data-wp]` in themes.css), palette, background gradient type, direction and surface, in `lib/theme.ts` (index.html mirrors it for the first paint). Workspaces created before 16 Dec 2026 keep their old look (`keepOldLook`). Menus, sheets, drawers and floating bars use the nearly opaque `--pop-tint` so nothing shows through their text. Each screen has one answer in big type, one primary action, a short list of what needs Surya, and the rest folded (`FoldRow`) one tap away.
- Show Surya mockups before a UI change. Every design round is a NEW artifact; never overwrite an earlier round.
- No native browser controls in screens: `button`, `input`, `select`, `textarea`, `dialog` etc. only exist inside `src/components`. Screens compose the kit, so swapping one component changes it everywhere (ESLint enforces it for `src/screens`).
- Colours and font families live only in `src/styles/themes.css` as `[data-theme]` blocks; spacing, radii, type sizes and motion in `tokens.css`. `scripts/check-css.mjs` and ESLint block raw colours and font names elsewhere. To add a theme, copy a block in `themes.css` and add it to `src/lib/theme.ts`.
- Icons only through `components/ui/Icon.tsx` (one file to swap the set).
- One title per page, no subtitle restating it. One primary button per screen; the rest in a "..." menu.
- One typeface per theme via `--font-sans` (Instrument Sans now, self-hosted with @fontsource). Sentence case. Tabular numbers. No all-caps, no italics, no decorative glyphs (lucide icons), no periods in labels or buttons.
- Skeletons for loading, never a blank screen or layout jump. Every list has search + pager (10/25/50). Empty states say what to do next.
- Menus, selects, popovers in a portal; close on outside press and Escape; flip up when no room.
- Status is coloured text or icon + text, never a bordered pill. Pills only for tappable filters and project chips. Never a card inside a card.
- Quiet motion: 150-200 ms ease-out on drawers/sheets, one entrance per view, honour reduced motion.
- Optimistic updates within 100 ms; toast with Undo for Approve, Reject, Unschedule.
- Numbers explain themselves (score breakdown on hover/tap, chart values on hover).
- Keyboard: everything reachable, visible focus, shortcuts under "?". Phone 393 px works, Review actions in a bottom bar.
- Reuse: anything used twice becomes a component in `apps/web/src/components/ui`.
