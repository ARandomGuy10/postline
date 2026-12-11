# Graph Report - postline  (2026-12-11)

## Corpus Check
- 215 files · ~219,078 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1609 nodes · 4550 edges · 78 communities (65 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5ddb49a4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- theme.ts
- main.tsx
- web/package.json
- shared/src/index.ts
- Button
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- CLAUDE.md
- Postline features
- package.json
- helpers.ts
- access.ts
- ApiError
- apply-migrations.ts
- lib/media.ts
- RunLog.tsx
- stages.ts
- Button
- RunStage.tsx
- queries.ts
- postline-runner.mjs
- ProjectSettings.tsx
- src/skills.ts
- pipeline.ts
- Studio.tsx
- cron.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- ApiError
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- Studio.tsx
- Commands
- deploy-live.mjs
- db/skills.ts
- web/tsconfig.json
- Backlog
- coverage.ts
- guard.mjs
- api/tsconfig.json
- Calendar.tsx
- 2026-12-04
- Postline runner
- MediaStore
- shared/tsconfig.json
- views.ts
- Ponytail
- posts.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- StepTools.tsx
- log
- oauth.test.ts
- Credits
- coverage.ts
- apply-migrations.ts
- Postline
- manual-posts.test.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 82 edges
2. `Button` - 69 edges
3. `ApiError` - 58 edges
4. `react` - 52 edges
5. `toast()` - 37 edges
6. `PipelineEditor()` - 34 edges
7. `call()` - 31 edges
8. `Review()` - 31 edges
9. `useOverlayParam()` - 30 edges
10. `Sk()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `Milestone 1: scaffold (2026-12-04)` --references--> `transition()`  [INFERRED]
  CHANGELOG.md → apps/api/src/db/posts.ts
- `The post lifecycle` --references--> `transition()`  [INFERRED]
  docs/ARCHITECTURE.md → apps/api/src/db/posts.ts
- `Scheduler adapters (`apps/api/src/scheduler/`)` --references--> `createPost()`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/db/posts.ts
- `Next up` --references--> `Scheduler`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/scheduler/types.ts
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts

## Import Cycles
- None detected.

## Communities (78 total, 13 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.12
Nodes (15): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+7 more)

### Community 1 - "theme.ts"
Cohesion: 0.08
Nodes (40): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+32 more)

### Community 2 - "main.tsx"
Cohesion: 0.15
Nodes (15): asRoutine(), call(), MediaJson, PNG, usage(), addNote(), json(), list() (+7 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "shared/src/index.ts"
Cohesion: 0.21
Nodes (7): AgentTokenRow, createAgentToken(), createClient(), createRequest(), APP_NAME, ulid(), projectRulesSchema

### Community 5 - "Button"
Cohesion: 0.15
Nodes (28): SendBackSheet(), ProjectForm(), WorkspaceForm(), SetupGate(), Button, TextField(), BrandMark(), EmptyState() (+20 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.07
Nodes (65): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), BriefEditor(), DAY (+57 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.05
Nodes (84): AgentIsland(), SHORT, WHAT, CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime() (+76 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.11
Nodes (38): FILTERS, NoteRow(), NotesPanel(), NamePicker(), StepTools(), TOOL_ICON, ButtonProps, IconButtonProps (+30 more)

### Community 10 - "config.ts"
Cohesion: 0.12
Nodes (27): deleteSetting(), getSetting(), settingsFor(), anthropicComplete(), completeFor(), AI_ENGINES, AiEngine, DEFAULT_QUEUE_LIMIT (+19 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.10
Nodes (21): sha256Hex(), approveRequest(), countClients(), createAppToken(), denyRequest(), getClient(), MAX_CLIENTS, OAuthClientRow (+13 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.09
Nodes (33): listAgentTokens(), revokeAgentToken(), freshNotes(), accountExists(), accountInProject(), accountPlatform(), AccountRow, agentContext() (+25 more)

### Community 14 - "CLAUDE.md"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "helpers.ts"
Cohesion: 0.14
Nodes (11): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, NWT, seedPost(), WS, at (+3 more)

### Community 18 - "access.ts"
Cohesion: 0.18
Nodes (16): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+8 more)

### Community 19 - "ApiError"
Cohesion: 0.09
Nodes (26): ownerOnly(), addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts() (+18 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (55): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+47 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.19
Nodes (18): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+10 more)

### Community 23 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 24 - "Button"
Cohesion: 0.13
Nodes (21): checksFor(), Account, guardrailCheck(), MEDIA_FORMATS, PLATFORM_NAME, postChecks, RuleCheckResult, currency (+13 more)

### Community 26 - "RunStage.tsx"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 27 - "queries.ts"
Cohesion: 0.08
Nodes (45): AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label(), Row() (+37 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "ProjectSettings.tsx"
Cohesion: 0.19
Nodes (15): ProjectSettings(), Section(), SECTIONS, AccountsEditor(), lines(), ProjectDraft, TextInput(), IconTiles() (+7 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.05
Nodes (60): BELOW, BRIEF_FROM_SETTINGS, builtinOnly(), compilePlan(), defaultStepBrief(), emptySteps(), firstOn(), FRESH (+52 more)

### Community 32 - "Studio.tsx"
Cohesion: 0.11
Nodes (33): AgentLine(), AgentNode, Composer(), IconButton, SettingGroup(), CopyField(), FoldRow(), SkLines() (+25 more)

### Community 33 - "cron.ts"
Cohesion: 0.18
Nodes (21): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns(), workspacesWith() (+13 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "ApiError"
Cohesion: 0.13
Nodes (33): approvedNeedingMedia(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail() (+25 more)

### Community 39 - "README.md"
Cohesion: 0.19
Nodes (6): 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Scheduler adapters (`apps/api/src/scheduler/`), Verified against current docs, Routines, Running them on your own computer instead

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.17
Nodes (12): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+4 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard, The post lifecycle (+2 more)

### Community 42 - "Pipelines"
Cohesion: 0.20
Nodes (10): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+2 more)

### Community 43 - "Studio.tsx"
Cohesion: 0.10
Nodes (26): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+18 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 46 - "db/skills.ts"
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Calendar.tsx"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 55 - "2026-12-04"
Cohesion: 0.33
Nodes (6): 2026-12-04, Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler is pluggable (differs from the spec)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "MediaStore"
Cohesion: 0.17
Nodes (8): MediaStore, Media storage, Shipped recently, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "views.ts"
Cohesion: 0.11
Nodes (20): AppEnv, Env, app, aiReady(), schedulerReady(), FireResult, agent, api (+12 more)

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "posts.ts"
Cohesion: 0.08
Nodes (31): markNotesUsed(), cap(), cleanScore(), DEFAULT_MODEL, draftOut, DraftResult, draftWithEngine(), FALLBACK_MODELS (+23 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "StepTools.tsx"
Cohesion: 0.09
Nodes (32): addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus, updateNote() (+24 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "coverage.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+2 more)

### Community 80 - "apply-migrations.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 542 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1166429587482219 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07822410147991543 - nodes in this community are weakly interconnected._
- **Should `main.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14736842105263157 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._