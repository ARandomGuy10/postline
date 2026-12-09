# Graph Report - postline  (2026-12-09)

## Corpus Check
- 189 files · ~145,420 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 47 file(s) not represented in the graph (top: .css 42, .example 2, .jsonc 2)

## Summary
- 1333 nodes · 3677 edges · 73 communities (63 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 42 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0a22cc4b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ref_vitest
- Settings.tsx
- toast
- web/package.json
- server.ts
- NotesPanel.tsx
- PipelineEditor.tsx
- queries.ts
- 0001_init.sql
- ui/index.ts
- config.ts
- ApiError
- api/package.json
- setup.ts
- react
- Postline features
- package.json
- lib/api.ts
- access.ts
- ai-engine.ts
- Shell.tsx
- RunStage.tsx
- RunLog.tsx
- runView.ts
- Today.tsx
- routes/api.ts
- sphere.ts
- pipeline.ts
- postline-runner.mjs
- stages.ts
- views.ts
- pipeline-run.ts
- Button
- agent.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- src/score.ts
- shared/src/index.ts
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- cron.ts
- Commands
- deploy-live.mjs
- Hard rules
- Engine
- web/tsconfig.json
- Backlog
- coverage.ts
- slop.ts
- guard.mjs
- api/tsconfig.json
- createSymbiote
- runClaude
- Postline runner
- How Postline is sold
- shared/tsconfig.json
- Postline
- Ponytail
- 2026-12-04
- check-css.mjs
- create.md
- rescore.md
- session-start.sh

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 73 edges
2. `Button` - 58 edges
3. `react` - 49 edges
4. `ApiError` - 42 edges
5. `useOverlayParam()` - 30 edges
6. `PipelineEditor()` - 29 edges
7. `Review()` - 29 edges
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

## Communities (73 total, 10 thin omitted)

### Community 0 - "ref_vitest"
Cohesion: 0.05
Nodes (47): MAX_RUN_EVENTS, startRun(), getSetting(), publicSettings(), putSetting(), SettingRow, getSecret(), BufferScheduler (+39 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.05
Nodes (62): themeItems(), AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), KEY_HELP, OPTIONS (+54 more)

### Community 2 - "toast"
Cohesion: 0.11
Nodes (35): Composer(), ProjectSettings(), Section(), SECTIONS, NamePicker(), AccountsEditor(), ChannelMatcher(), label() (+27 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "server.ts"
Cohesion: 0.07
Nodes (33): requireActor(), workspaceFor(), apiFor(), capabilities, handle(), mountMcp(), PROTOCOL_VERSIONS, rpcError() (+25 more)

### Community 5 - "NotesPanel.tsx"
Cohesion: 0.15
Nodes (31): FILTERS, NotesPanel(), PasteSheet(), FORMAT_ICON, PostCard(), SendBackSheet(), Kbd(), SearchBox() (+23 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (35): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+27 more)

### Community 7 - "queries.ts"
Cohesion: 0.13
Nodes (27): ProgressBar(), StageLabel(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, keys, useEditPost() (+19 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.10
Nodes (30): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+22 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.14
Nodes (21): ButtonProps, IconButtonProps, Icon(), IconName, ICONS, IconLink(), MenuItem, accentVar() (+13 more)

### Community 10 - "config.ts"
Cohesion: 0.10
Nodes (28): RunRow, deleteSetting(), settingsFor(), Env, AI_ENGINES, AiEngine, envRoutine(), PublicConfig (+20 more)

### Community 11 - "ApiError"
Cohesion: 0.15
Nodes (29): createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail(), PostEdit (+21 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.11
Nodes (29): freshNotes(), accountExists(), AccountRow, agentContext(), archiveProject(), createAccount(), createProject(), freeSlug() (+21 more)

### Community 14 - "react"
Cohesion: 0.14
Nodes (22): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+14 more)

### Community 15 - "Postline features"
Cohesion: 0.06
Nodes (32): Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day (+24 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "lib/api.ts"
Cohesion: 0.09
Nodes (23): AgentLine(), AgentNode, Activity, Media, Need, Note, NoteStatus, request() (+15 more)

### Community 18 - "access.ts"
Cohesion: 0.14
Nodes (21): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), resolveActor(), resolveCaller() (+13 more)

### Community 19 - "ai-engine.ts"
Cohesion: 0.13
Nodes (22): markNotesUsed(), addRunEvents(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), RunEvent, RunEventType (+14 more)

### Community 20 - "Shell.tsx"
Cohesion: 0.16
Nodes (20): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), NoteRow() (+12 more)

### Community 21 - "RunStage.tsx"
Cohesion: 0.17
Nodes (19): Frame, Geo, Pointer, stageGeo(), Pal, SPIN, CREATE, KIND_ICON (+11 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.17
Nodes (20): RetryRun(), ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal() (+12 more)

### Community 23 - "runView.ts"
Cohesion: 0.15
Nodes (18): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+10 more)

### Community 24 - "Today.tsx"
Cohesion: 0.18
Nodes (17): Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot(), SectionLabel(), StatTile(), StatTiles() (+9 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.13
Nodes (18): addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus, updateNote() (+10 more)

### Community 26 - "sphere.ts"
Cohesion: 0.16
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 27 - "pipeline.ts"
Cohesion: 0.12
Nodes (18): TOOL_ICON, BELOW, FRESH, HOOKS, legacySchema, short, STEP_TOOLS, StepConfig (+10 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): BUILTIN, findSkills(), headers, here, installGuard(), log(), mcpList(), okName() (+9 more)

### Community 29 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 30 - "views.ts"
Cohesion: 0.15
Nodes (12): app, aiReady(), schedulerReady(), agent, api, setup, Acc, HORIZON_DAYS (+4 more)

### Community 31 - "pipeline-run.ts"
Cohesion: 0.28
Nodes (15): runPayload(), withDraftCount(), compilePlan(), draftsPerRun(), firstOn(), pipelineProblems(), readPipeline(), runSteps() (+7 more)

### Community 32 - "Button"
Cohesion: 0.28
Nodes (14): WorkspaceForm(), Button, BrandMark(), StepBars(), Done(), firstOpen(), Head(), HOW (+6 more)

### Community 33 - "agent.ts"
Cohesion: 0.16
Nodes (13): accountInProject(), listProjects(), claimLocalRun(), parse(), plain(), plainText(), AGENT_POST_FIELDS, hits (+5 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.13
Nodes (15): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+7 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "src/score.ts"
Cohesion: 0.16
Nodes (10): RULE_FAIL_CAP, ruleCheckSchema, SCORE_KEYS, SCORE_WEIGHTS, ScoreInput, scoreInputSchema, ScoreKey, scorePartSchema (+2 more)

### Community 38 - "shared/src/index.ts"
Cohesion: 0.17
Nodes (8): local, MONDAY_0830_AMS, Need, pipeline, save(), DEFAULT_PIPELINE, Pipeline, slopCheck()

### Community 39 - "README.md"
Cohesion: 0.20
Nodes (6): 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Scheduler adapters (`apps/api/src/scheduler/`), Verified against current docs, Routines, Running them on your own computer instead

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (10): scheduled(), Can I connect without a token?, Connect, Driving Postline from your own agent (MCP), Is the token safe to keep?, Not built yet, Protocol, Tools (+2 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard, The post lifecycle (+2 more)

### Community 42 - "Pipelines"
Cohesion: 0.22
Nodes (9): score(), API, Pipelines, Rules Postline enforces, Shape, Step types, Templates, Where settings live (+1 more)

### Community 43 - "cron.ts"
Cohesion: 0.39
Nodes (8): cron(), startScheduledRuns(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns(), isDue(), localSlot()

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 46 - "Hard rules"
Cohesion: 0.25
Nodes (6): ownerOnly(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.25
Nodes (7): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility, Shipped recently

### Community 50 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 51 - "slop.ts"
Cohesion: 0.29
Nodes (7): stepBrief(), escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, slopBrief(), SlopFlag

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "createSymbiote"
Cohesion: 0.43
Nodes (4): createSymbiote(), followPointer(), grab(), snap()

### Community 55 - "runClaude"
Cohesion: 0.33
Nodes (7): API, claudeArgs(), clip(), mcpName(), redact(), runClaude(), toEvents()

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "How Postline is sold"
Cohesion: 0.33
Nodes (5): How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "2026-12-04"
Cohesion: 0.40
Nodes (5): 2026-12-04, Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare platform, Scheduler is pluggable (differs from the spec)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

## Knowledge Gaps
- **15 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `../../tsconfig.base.json` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 477 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ref_vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.05029890744176459 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05217391304347826 - nodes in this community are weakly interconnected._
- **Should `toast` be split into smaller, more focused modules?**
  _Cohesion score 0.11205073995771671 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._