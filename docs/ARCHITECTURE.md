# Architecture

Postline is one Cloudflare Worker that serves both the dashboard and its API, with a D1 (SQLite) database and an hourly cron. Claude does the research and writing somewhere else (the Claude API, a claude.ai routine, or Claude Code on your computer) and talks back to the Worker over HTTP. A scheduler (Buffer or Postiz) does the actual posting.

## The big picture

```mermaid
flowchart LR
  subgraph You
    B[Browser: dashboard]
    AG[Your agent: Claude Code, Claude Desktop]
  end
  subgraph Cloudflare[Your Cloudflare account]
    AX[Cloudflare Access login]
    W[Worker: Hono]
    D[(D1 database)]
    C[Hourly cron]
    S[Static assets: React app]
  end
  subgraph Claude[Where Claude runs]
    API[Claude API key engine]
    R[claude.ai routines]
    RN[Runner on your computer]
  end
  SCH[Scheduler: Buffer or Postiz]

  B --> AX --> W
  W --> S
  AG -- "/mcp, agent token" --> W
  W <--> D
  C --> W
  W -- starts runs --> API
  W -- fires --> R
  RN -- "claims queued runs" --> W
  R -- "/agent, service token" --> W
  W -- "approved posts only" --> SCH
```

## Pieces

| Piece | Folder | What it is |
| --- | --- | --- |
| Shared rules | `packages/shared` | The post stage machine, pipeline schema, rules schema, score weights and `computeScore`, coverage maths, ULIDs. Used by the Worker and the web app, so both agree. |
| Worker | `apps/api` | Hono app on Cloudflare Workers. Routes, database access, scheduler adapters, AI engine, MCP server, cron. |
| Dashboard | `apps/web` | React 19 + Vite + React Router + TanStack Query. Built to static files the Worker serves. |
| Routine prompts | `routines/` | The prompts Claude follows for a run (`create.md`, `rescore.md`). Pasted into claude.ai routines, and reused by the runner. |
| Runner | `runner/` | `postline-runner.mjs`: runs those prompts with Claude Code on your computer, on your Claude plan. |

One Worker serves everything on one hostname: one deploy, one login, no CORS. Paths `/api/*`, `/agent/*`, `/mcp` and `/health` go to the Worker code; anything else is a file from the built dashboard (falling back to `index.html` so the React router handles it).

## Who can call what

Every request gets an **actor**, decided by the Worker from how the request was authenticated, never from the request body.

| Entry | Who | How they prove it | Actor | Can do |
| --- | --- | --- | --- | --- |
| `/api/*` | You in the browser | Cloudflare Access JWT (verified against Access's keys) | `me` | Everything |
| `/mcp`, `/api/*` | Your own agent | `Authorization: Bearer plk_...` agent token (stored hashed) | `agent` | Everything except approve, schedule, keys, scheduler, sending, tokens. Stored as `me` with `via = agent:<name>` |
| `/agent/*` | A run (routine or runner) | Access service token | `routine` | Write ideas, drafts, scores, step reports, run status and usage; claim chat requests. Nothing else (403) |
| `/mcp` | The Claude chat (Claude Code in the runner) | An agent token made for one chat request (`agent_tokens.chat_job_id`, 15 minutes, revoked when the request ends) | `agent` | Same as an agent token. What it changes is recorded in `chat_actions` for the chat's cards and Undo |
| cron | The Worker itself | n/a | `system` | Send approved posts, mark posted, start scheduled runs |

Identity lives behind one middleware (`apps/api/src/auth/access.ts`), so a hosted version can swap Access for another login without touching routes.

## The post lifecycle

```mermaid
stateDiagram-v2
  [*] --> research: routine
  [*] --> draft: routine
  research --> draft: routine
  draft --> scored: routine
  scored --> review: system / me
  review --> approved: me (Approve)
  review --> draft: me (Request changes, note required)
  approved --> review: me (Undo)
  approved --> scheduled: system (outbox)
  scheduled --> posted: system
  scheduled --> approved: me / system (Unschedule)
  review --> archived: me (Reject)
  archived --> review: me (Restore)
```

The rules are in `packages/shared/src/stages.ts`. The only code that writes `posts.stage` is `transition()` in `apps/api/src/db/posts.ts`. It checks the move is allowed for that actor, checks the post's version (409 if someone else changed it first), and writes a `post_events` row in the same database batch, so every move has a history entry.

## A research run, end to end

```mermaid
sequenceDiagram
  participant You
  participant W as Worker
  participant E as AI engine
  participant D as D1
  You->>W: Run now (or cron: schedule due / days covered low)
  W->>W: Ready check on the pipeline
  W->>D: runs row (requested)
  W->>E: start: API call, fire routine, or queue for runner
  E->>W: /agent: step reports, ideas, drafts, scores
  W->>D: posts via transition(), run_events
  E->>W: /agent: run done
  W->>D: scored posts over the bar go to review
  You->>W: Approve in Review
  Note over W: Hourly cron
  W->>W: outbox: approved posts to scheduler queue
```

- **The pipeline** (`packages/shared/src/pipeline.ts`, stored per project in `projects.pipeline_json`) is turned into one numbered plan (`lib/pipeline-run.ts`) that a single Claude session follows.
- **Engines** sit behind one choice per workspace: the Claude API (`lib/ai-engine.ts`, writes posts through the same functions as `/agent` so it can't approve), claude.ai routines (`lib/routine-client.ts`, the only code that fires routines), or the runner (claims queued runs with `POST /agent/runs/claim`).
- **The cron** (`apps/api/src/cron.ts`, minute 7 of every hour) times out stale runs, starts runs whose schedule is due or whose project is running low on covered days (at most twice a day), then runs the outbox.

## Scheduler adapters

All scheduler calls live in `apps/api/src/scheduler/`. Each adapter (`buffer.ts`, `postiz.ts`) implements the `Scheduler` interface in `types.ts`, and `schedulerFor()` in `index.ts` picks one from workspace settings. Nothing else in the code knows which scheduler is used, and the UI only says "Scheduler" (except on its settings screen). Direct posting through platform APIs will be another adapter.

## Media storage

Images and video on posts live in an R2 bucket bound as `MEDIA`. Only `lib/media-store.ts` talks to R2, behind a `MediaStore` interface (put, get, delete; never list, which is billable). `lib/media.ts` holds the rules: type and size checks, a free-tier guard, serving and pruning. The guard keeps a per-workspace counter in `media_usage` (stored bytes, and this UTC month's Class A writes and Class B reads): an upload reserves its bytes and one write with a conditional `UPDATE` in the same D1 batch, so two uploads at once can't both pass the cap, and a failed write gives its bytes back. Files are served at `/media/<id>/<token>` (public, so the scheduler can fetch them; the 128-bit token is the lock), cached at the edge and in the browser for a year, and only a cache miss reads R2 and counts. Range requests work for video. The hourly cron deletes files on posts posted or archived over 30 days ago (deletes are free).

## Data

D1 (SQLite) with migrations in `apps/api/migrations/` (`0001` to `0023`). Main tables:

| Table | Holds |
| --- | --- |
| `workspaces`, `settings` | The workspace and its settings; secret values encrypted with AES-GCM using the `SETTINGS_KEY` Worker secret |
| `projects` | Each project: rules (voice, themes, guardrails), pipeline, score bar |
| `social_accounts` | Accounts per project and their scheduler channel |
| `posts`, `post_events` | Posts with stage, version, score, research, scheduler id, send error; every stage move |
| `media`, `media_usage` | Files on posts (R2 key, size, token) and the free-tier counter |
| `metrics`, `learnings` | Post metrics (one row per read at +24h, +72h, +7d, written by the outbox), weekly learnings |
| `runs`, `run_events` | Research runs and their live log, including the step each event belongs to |
| `agent_tokens` | Agent tokens, stored as SHA-256 hashes |
| `notes` | Ideas: the owner's notes, captured links (with what the runner read) and small photos |
| `chat_jobs`, `chat_actions` | Claude chat requests (claimed by the runner, with Claude's answer and next steps) and what each changed (before and after), for the cards and Undo |
| `library_roots`, `library_items` | Folders on the owner's computer the runner scans, and the photos and videos it catalogued there: name, description, tags, folder, length, transcript and timed moments, a small JPEG thumbnail (data URL). Never the file |

Every row carries a `workspace_id` (directly, or through its post) taken from the request context. Self-hosted installs have one workspace, `default`. All SQL lives in `apps/api/src/db/`, so a move to Postgres touches one folder. See `docs/PRODUCT.md` for the rules that keep a hosted version cheap.

## The dashboard

- Screens in `apps/web/src/screens`, composites in `src/components`, the UI kit in `src/components/ui`. Screens may not use raw HTML controls; they compose the kit, so changing a component changes it everywhere (ESLint enforces this).
- Colours and fonts live only in `src/styles/themes.css`, spacing and motion in `tokens.css`, the Glass look in `styles/glass.css`, the wallpaper styles (Full wallpaper, Drawn, Window, Desk, Duotone) in `styles/wallpaper.css` drawn by one fixed `.pl-wall` layer. See-through panels over a wallpaper get a dark (light mode: milky) tint and a strong blur from `[data-wp][data-solid="false"]` in themes.css, so text stays AA over any picture. Appearance settings switch `data-theme`, `data-look`, `data-wp` and `data-accent` attributes; nothing is hardcoded. An uploaded wallpaper is a shrunk JPEG in the D1 `wallpapers` table (one per workspace), served by `GET /api/wallpaper?v=<save time>`.
- Data comes from `/api` through TanStack Query, with optimistic updates for Approve, Reject and Unschedule.

## The Claude chat

The app posts a request to `POST /api/chat` (owner only). The runner polls `POST /agent/chat/claim` every 5 seconds in its own loop, next to runs; claiming makes a short-lived agent token for that request. The runner starts `claude -p` with `routines/chat.md`, Postline's MCP server (that token) as its only MCP server, web search and page reading, and no shell or files. The `/api` routes the MCP tools call record what changed (`lib/chat-actions.ts`) when the caller's token belongs to a chat request. The runner reports what Claude is doing and its final answer to `PATCH /agent/chat/:id`; the owner's Stop ends the request and revokes the token. Undo (`POST /api/chat/actions/:id/undo`) puts things back as the owner, and refuses when the thing changed since.

## MCP server

`POST /mcp` (`apps/api/src/mcp/`) is a stateless MCP server, one tool per app action. Each tool calls the app's own `/api` routes, with no SQL or business rules of its own, so every rule above still applies to agents. See `docs/MCP.md`.

## Why these choices

- **Cloudflare Workers with static assets, not Pages:** Cloudflare now points new projects there, and one Worker means one deploy and one login.
- **D1:** free at single-user size and close to the Worker. Plain SQL keeps a later move to Postgres simple.
- **Cloudflare Access for login:** no auth code to maintain, free for one user. A built-in login is on the backlog for buyers without Zero Trust.
- **Bring your own scheduler and AI:** buyers keep their own accounts and costs; Postline adds the judgement and the approval step.
