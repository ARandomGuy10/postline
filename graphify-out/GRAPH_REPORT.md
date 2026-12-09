# Graph Report - postline  (2026-12-09)

## Corpus Check
- 187 files · ~144,398 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 47 file(s) not represented in the graph (top: .css 42, .example 2, .jsonc 2)

## Summary
- 1323 nodes · 3650 edges · 78 communities (65 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 42 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `97295c6e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- pipeline.ts
- ref_vitest
- scheduler/index.ts
- Settings.tsx
- Setup.tsx
- PipelineEditor.tsx
- web/package.json
- ui/index.ts
- routes/api.ts
- 0001_init.sql
- api/package.json
- ApiError
- server.ts
- main.tsx
- package.json
- Icon
- setup.ts
- agent.ts
- Button
- lib/api.ts
- queries.ts
- access.ts
- RunLog.tsx
- shared/src/index.ts
- Setting up Postline
- Calendar.tsx
- RunStage.tsx
- sphere.ts
- config.ts
- postline-runner.mjs
- stages.ts
- runView.ts
- runs.ts
- shared/package.json
- compilerOptions
- cron.ts
- Pipelines
- Driving Postline from your own agent (MCP)
- deploy-live.mjs
- Engine
- createSymbiote
- web/tsconfig.json
- coverage.ts
- guard.mjs
- api/tsconfig.json
- runClaude
- Postline runner
- Architecture
- shared/tsconfig.json
- Ponytail
- check-css.mjs
- create.md
- rescore.md
- README.md
- session-start.sh
- Postline
- call
- api/test/pipeline.test.ts
- Postline features
- dependencies
- 2026-12-04
- Commands
- Backlog
- Every day
- Making Claude work your way
- devDependencies
- scripts
- How Postline is sold
- Making it yours
- apply-migrations.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 72 edges
2. `Button` - 58 edges
3. `react` - 49 edges
4. `ApiError` - 42 edges
5. `useOverlayParam()` - 30 edges
6. `PipelineEditor()` - 29 edges
7. `Review()` - 28 edges
8. `Sk()` - 27 edges
9. `toast()` - 27 edges
10. `useProject()` - 26 edges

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

### Community 0 - "pipeline.ts"
Cohesion: 0.05
Nodes (62): AgentIsland(), SHORT, WHAT, AgentLine(), AgentNode, ActivityRun, WorkspaceConfig, day (+54 more)

### Community 1 - "ref_vitest"
Cohesion: 0.17
Nodes (11): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, NWT, seedPost(), WS, at (+3 more)

### Community 2 - "scheduler/index.ts"
Cohesion: 0.12
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 3 - "Settings.tsx"
Cohesion: 0.07
Nodes (46): NAV, Overlays(), ProjectSwitcher(), Shell(), themeItems(), AngleDial(), snap(), IconLink() (+38 more)

### Community 4 - "Setup.tsx"
Cohesion: 0.11
Nodes (38): AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label(), Row() (+30 more)

### Community 5 - "PipelineEditor.tsx"
Cohesion: 0.14
Nodes (25): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+17 more)

### Community 6 - "web/package.json"
Cohesion: 0.15
Nodes (12): @postline/shared, vitest, name, private, type, version, lucide-react, sonner (+4 more)

### Community 7 - "ui/index.ts"
Cohesion: 0.08
Nodes (42): SetupGate(), ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch, Coverage() (+34 more)

### Community 8 - "routes/api.ts"
Cohesion: 0.10
Nodes (22): addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus, updateNote() (+14 more)

### Community 9 - "0001_init.sql"
Cohesion: 0.10
Nodes (30): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+22 more)

### Community 10 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 11 - "ApiError"
Cohesion: 0.13
Nodes (32): ownerOnly(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail() (+24 more)

### Community 12 - "server.ts"
Cohesion: 0.08
Nodes (29): apiFor(), capabilities, handle(), mountMcp(), PROTOCOL_VERSIONS, rpcError(), RpcRequest, rpcResult() (+21 more)

### Community 13 - "main.tsx"
Cohesion: 0.16
Nodes (9): queryClient, router, BARS, Results(), ResultsGhost(), @fontsource-variable/geist, @fontsource-variable/instrument-sans, react-dom (+1 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 15 - "Icon"
Cohesion: 0.18
Nodes (23): PanelHead(), StepPanel(), TriggerPanel(), ProjectSettings(), Section(), SECTIONS, NamePicker(), StepTools() (+15 more)

### Community 16 - "setup.ts"
Cohesion: 0.10
Nodes (32): agentTokenFor(), AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), accountExists(), AccountRow (+24 more)

### Community 17 - "agent.ts"
Cohesion: 0.15
Nodes (14): accountInProject(), listProjects(), claimLocalRun(), parse(), plain(), plainText(), agent, AGENT_POST_FIELDS (+6 more)

### Community 18 - "Button"
Cohesion: 0.15
Nodes (26): Composer(), FILTERS, NoteRow(), NotesPanel(), Shared(), RetryRun(), SendBackSheet(), WorkspaceForm() (+18 more)

### Community 19 - "lib/api.ts"
Cohesion: 0.09
Nodes (29): lines(), ProjectDraft, ProjectForm(), Pager(), LIMITS, Account, Activity, AgentToken (+21 more)

### Community 20 - "queries.ts"
Cohesion: 0.12
Nodes (37): FORMAT_ICON, PostCard(), SearchBox(), StageLabel(), PlatformPreview(), RuleCheck(), ScoreBar(), ScoreBreakdown() (+29 more)

### Community 21 - "access.ts"
Cohesion: 0.10
Nodes (27): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+19 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.26
Nodes (11): ICON, RunPanel(), fmtDayTime(), fmtTime(), ItemKind, RUN_STAGES, useAppearance(), Body() (+3 more)

### Community 23 - "shared/src/index.ts"
Cohesion: 0.10
Nodes (23): freshNotes(), markNotesUsed(), agentContext(), anthropicComplete(), cap(), cleanScore(), Complete, DEFAULT_MODEL (+15 more)

### Community 24 - "Setting up Postline"
Cohesion: 0.13
Nodes (15): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+7 more)

### Community 25 - "Calendar.tsx"
Cohesion: 0.30
Nodes (12): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+4 more)

### Community 26 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 27 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 28 - "config.ts"
Cohesion: 0.14
Nodes (21): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, aiReady(), envRoutine(), K, PublicConfig (+13 more)

### Community 29 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): BUILTIN, findSkills(), headers, here, installGuard(), log(), mcpList(), okName() (+9 more)

### Community 30 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 31 - "runView.ts"
Cohesion: 0.13
Nodes (19): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 32 - "runs.ts"
Cohesion: 0.13
Nodes (22): addRunEvents(), createScheduledRun(), getRun(), RunEvent, RunEventType, RunPost, RunRow, runWithEngine() (+14 more)

### Community 33 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 34 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 35 - "cron.ts"
Cohesion: 0.26
Nodes (13): cron(), startScheduledRuns(), daysCovered(), ProjectRow, scheduledProjects(), createRunSince(), timeOutStaleRuns(), runPayload() (+5 more)

### Community 36 - "Pipelines"
Cohesion: 0.22
Nodes (9): score(), API, Pipelines, Rules Postline enforces, Shape, Step types, Templates, Where settings live (+1 more)

### Community 37 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.20
Nodes (9): Can I connect without a token?, Connect, Driving Postline from your own agent (MCP), Is the token safe to keep?, Not built yet, Protocol, Tools, What an agent can and can't do (+1 more)

### Community 38 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 40 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 41 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 42 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 44 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 45 - "runClaude"
Cohesion: 0.33
Nodes (7): API, claudeArgs(), clip(), mcpName(), redact(), runClaude(), toEvents()

### Community 46 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 47 - "Architecture"
Cohesion: 0.11
Nodes (16): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it), A research run, end to end, Architecture, Data, MCP server (+8 more)

### Community 48 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 49 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 50 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 51 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 52 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 55 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 63 - "call"
Cohesion: 0.24
Nodes (8): asRoutine(), call(), addNote(), json(), list(), Note, post(), setupState()

### Community 64 - "api/test/pipeline.test.ts"
Cohesion: 0.18
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, pipeline, save() (+2 more)

### Community 65 - "Postline features"
Cohesion: 0.17
Nodes (12): Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Postline features, Safety built in, Scheduler outbox (+4 more)

### Community 66 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+3 more)

### Community 67 - "2026-12-04"
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 68 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 69 - "Backlog"
Cohesion: 0.25
Nodes (7): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility, Shipped recently

### Community 70 - "Every day"
Cohesion: 0.25
Nodes (8): Board, Calendar, Every day, Project switcher, Review, Search, The post drawer, Today

### Community 71 - "Making Claude work your way"
Cohesion: 0.29
Nodes (7): Making Claude work your way, Start a run by hand, Step tools, Studio: Live, Studio: Pipeline, Studio: Project settings, Watching a run

### Community 72 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @types/react, @types/react-dom, vite, @vitejs/plugin-react, vitest

### Community 73 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, preview, test, typecheck

### Community 74 - "How Postline is sold"
Cohesion: 0.33
Nodes (5): How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 75 - "Making it yours"
Cohesion: 0.40
Nodes (5): Appearance, Keyboard, Making it yours, Phone, Projects

## Knowledge Gaps
- **15 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `../../tsconfig.base.json` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 474 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `pipeline.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05029838022165388 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12162162162162163 - nodes in this community are weakly interconnected._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06823529411764706 - nodes in this community are weakly interconnected._
- **Should `Setup.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.113107822410148 - nodes in this community are weakly interconnected._