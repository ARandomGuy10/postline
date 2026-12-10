# How Postline is sold

Decided by Surya on 2026-12-05.

- **Now: self-hosted, lifetime access.** A buyer pays once and runs their own copy in their own Cloudflare account. We host nothing per customer.
- **Later, if wanted: hosted SaaS.** We run one deployment for many customers and charge monthly. Every change made today must keep that switch cheap.

## Self-hosted: what the buyer does

1. Buys a licence (Lemon Squeezy or Gumroad) and gets the code (zip or private repo invite) plus the setup guide.
2. Deploys to their own Cloudflare account, ideally with a "Deploy to Cloudflare" button that creates the Worker, D1 and R2 (to verify before building it). Free at single-user size; R2 asks for a card.
3. Opens the app. A first-run setup screen asks for: their products and channels, their scheduler (Buffer, Postiz, later direct posting) and its key, and their Anthropic API key (or routine ids and tokens).
4. Updates by pulling a tagged release and running one command, which deploys and applies D1 migrations.

What the buyer brings: a Cloudflare account, a scheduler account, and an Anthropic API key.

**AI engine (decided 2026-12-05): both, default to an API key.** Buyers paste one Anthropic API key and the Worker calls the Claude API itself. Claude routines (running on the buyer's own claude.ai plan) stay as an option, and are what Surya uses. Both sit behind one `AiEngine` interface, picked per workspace in settings.

Licence: sold through a private GitHub repo invite, honour system. Install target: the buyer's own Cloudflare account only (no Docker for now).

## Sell-ready checklist (self-hosted)

- [x] **First-run setup screen.** `/setup` (`screens/Setup.tsx`) walks workspace, project, accounts, scheduler and Claude; the app redirects there until it is finished (`SetupGate`). API in `routes/setup.ts`; keys AES-GCM encrypted with the `SETTINGS_KEY` Worker secret, write-only from the browser. Settings has Projects, Scheduler and Claude sections; skipped steps are to-dos on Today. Left: matching accounts to scheduler channels (needs the scheduler adapters).
- [x] **No personal data in migrations.** The NWT / WLL projects moved to `apps/api/seed/projects.sql`; a fresh install starts empty. Migration 0004 removes those rows from installs that ran the old seed, while nothing refers to them.
- [ ] **Owner by setup, not by secret.** The first person through Access during setup becomes the owner; `OWNER_EMAIL` stays as an override.
- [x] **Workspace column.** `projects`, `social_accounts`, `runs`, `posts` and `learnings` carry `workspace_id` (migration 0003); `media`, `metrics` and `post_events` reach it through their post. Self-hosted has one workspace, `default`. Left: `routes/views.ts` still queries without it (moves into `db/` after the UI PR lands), and `projects.slug` is unique across all workspaces (fix when moving to Postgres).
- [x] **Settings table** per workspace (`settings`, `db/settings.ts`); secret values encrypted (`lib/secrets.ts`).
- [ ] **One-command install and update**, migrations applied on deploy, tagged releases with a changelog.
- [ ] **Name and branding** from `APP_NAME` only; neutral default theme; no Surya-specific copy.
- [ ] **Licence** (commercial, single install), docs site, setup video.
- [ ] **API-key AI engine** (`AiEngine` with Claude API and routines adapters), default for new installs.
- [x] **R2 optional**: the app deploys without a `MEDIA` bucket and media is simply off. With one, `media_usage` meters bytes and calls per workspace, which is also the hook for per-plan storage quotas when hosted.

## Keeping hosted SaaS cheap

Rules for all code from now on:

1. **Every row belongs to a workspace.** Tables carry `workspace_id`; every query filters by it; the workspace comes from the request context (like the actor), never from the body. Self-hosted resolves it to the single workspace.
2. **Identity behind one function.** Routes ask for `{ actor, workspaceId, userId }` from middleware. Today it reads the Cloudflare Access JWT; hosted swaps it for Clerk or Supabase Auth without touching routes.
3. **Data access only in `apps/api/src/db/`.** Routes call repository functions, not `env.DB` directly, so moving from D1 (SQLite) to Postgres touches one folder. Prefer plain SQL that works in both (no SQLite-only functions in new queries where avoidable).
4. **External services behind interfaces**: `Scheduler` (done), `RoutineClient` (done), `MediaStore` (done: R2 in `lib/media-store.ts`; Supabase Storage or S3 later) and `AiEngine` (Claude routines for self-hosted, Claude API with per-workspace metering for hosted).
5. **Settings in the database, not env vars**, so each workspace can have its own keys. Env vars hold only platform secrets (encryption key, Access config).
6. **No single-owner shortcuts**: no hardcoded emails, project ids or handles outside seeds and tests.

### What hosted SaaS adds later (not now)

Signup and teams (Clerk), billing (Stripe, plan limits), per-workspace scheduler OAuth instead of API keys, the Claude API engine with usage metering, terms / privacy / GDPR. Likely stack: Vercel + Supabase (Postgres with row-level security on `workspace_id`) + Clerk + Stripe. The React app and the Hono routes move as they are.
