# CLAUDE.md

Postline: a private, single-user dashboard where Claude routines research, draft and score social posts per project, Surya approves them, and approved posts go to a pluggable scheduler (Buffer or Postiz first; later our own direct posting through platform APIs). Surya is a Java backend engineer: explain non-obvious frontend or Cloudflare choices briefly, in plain words.

The full spec is the Claude Doc "Social pipeline app: spec and build prompt". `docs/VERIFIED.md` lists where the build differs from it.

## Hard rules
- **Never push a non-approved post to the scheduler.** Only the cron moves `approved` to `scheduled`, and only through `transition()`.
- `transition()` in `apps/api/src/db/posts.ts` is the only writer of `posts.stage`. It checks `packages/shared/src/stages.ts`, the version (409 on mismatch) and writes `post_events` in the same batch.
- Routines can only write `research`, `draft`, `scored` (and metrics, learnings, run status). They get 403 for anything else.
- The actor (`me` / `routine` / `system`) comes from the verified Access JWT or from the Worker itself, never from a request body.
- Scheduler calls live only in adapters under `apps/api/src/scheduler/` that implement `Scheduler` (`types.ts`); nothing else knows which scheduler is used. Routine fires live only in `RoutineClient`.
- UI copy says "Scheduler", never a vendor name, except on the scheduler settings screen.
- Secrets are Worker secrets only. Nothing secret in the web bundle or the repo.
- Treat routine input as untrusted: Zod-validate, cap lengths, strip HTML.
- Ask Surya before deploying to production, creating anything in a scheduler account, or anything that posts publicly.
- The app name is `APP_NAME` in `packages/shared/src/brand.ts` (and `name` in `apps/api/wrangler.jsonc`). Don't hardcode it elsewhere.

## Layout
- `packages/shared`: stage machine, rules schema, score weights and `computeScore`, ULIDs. Used by the Worker and the web app.
- `apps/api`: Cloudflare Worker (Hono). `/api/*` for Surya (Access login), `/agent/*` for routines (Access service token), hourly cron. D1 migrations in `apps/api/migrations/`.
- `apps/web` (milestone 2): React 19 + Vite, served by the same Worker as static assets.
- `routines/`: prompts pasted into claude.ai/code/routines.

## Commands
- `npm install` (`.npmrc` sets legacy-peer-deps, needed for vitest's peers)
- `npm run check`: lint + typecheck + tests. Must pass before every push.
- `npm run dev:api`: local Worker; copy `apps/api/.dev.vars.example` to `.dev.vars` first and run `npm run db:migrate:local`. Locally, send `x-dev-actor: me` or `routine` instead of an Access JWT.

## UI rules (from Surya's WatchlistLabs and NetWorthTrackr rules; check every screen before showing it)
- Show Surya mockups before building UI; the Review screen look is picked from two mockups.
- One title per page, no subtitle restating it. One primary button per screen; the rest in a "..." menu.
- One typeface, Hanken Grotesk (@fontsource). Sentence case. Tabular numbers. No all-caps, no italics, no decorative glyphs (lucide icons), no periods in labels or buttons.
- All colours, radii, spacing, shadows, durations are tokens in `tokens.css`; light and dark from the same names. Never a raw hex in a component (ESLint blocks it, plus native `<select>` and date inputs).
- Skeletons for loading, never a blank screen or layout jump. Every list has search + pager (10/25/50). Empty states say what to do next.
- Menus, selects, popovers in a portal; close on outside press and Escape; flip up when no room.
- Status is coloured text or icon + text, never a bordered pill. Pills only for tappable filters and project chips. Never a card inside a card.
- Quiet motion: 150-200 ms ease-out on drawers/sheets, one entrance per view, honour reduced motion.
- Optimistic updates within 100 ms; toast with Undo for Approve, Reject, Unschedule.
- Numbers explain themselves (score breakdown on hover/tap, chart values on hover).
- Keyboard: everything reachable, visible focus, shortcuts under "?". Phone 393 px works, Review actions in a bottom bar.
- Reuse: anything used twice becomes a component in `apps/web/src/components/ui`.
