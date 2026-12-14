# Graph Report - postline  (2026-12-14)

## Corpus Check
- 275 files · ~320,573 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 62 file(s) not represented in the graph (top: .css 57, .example 2, .jsonc 2)

## Summary
- 2115 nodes · 6318 edges · 104 communities (86 shown, 18 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 91 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `059bf2a8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/api.ts
- Settings.tsx
- lib/capture.ts
- web/package.json
- setup.ts
- main.tsx
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- StepPanel
- config.ts
- Driving Postline from your own agent (MCP)
- api/package.json
- Icon
- Make.tsx
- Postline features
- package.json
- routes/library.ts
- access.ts
- cron.ts
- runView.ts
- lib/media.ts
- ui/index.ts
- RunStage.tsx
- posts.ts
- StepTools.tsx
- Calendar.tsx
- Button
- postline-runner.mjs
- config.ts
- PipelineSwitcher.tsx
- pipeline.ts
- posts.ts
- runner-offline.test.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- sphere.ts
- ref_vitest
- README.md
- library.mjs
- Architecture
- Pipelines
- shared/src/index.ts
- Commands
- Every day
- ref_node_fs
- Engine
- web/tsconfig.json
- PlatformPreview.tsx
- routes/oauth.ts
- call
- deploy-live.mjs
- api/tsconfig.json
- symbiote.ts
- Postline runner
- library.mjs
- shared/tsconfig.json
- Postline
- Ponytail
- server.ts
- helpers.ts
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- stages.ts
- Backlog
- agent.ts
- oauth.test.ts
- Credits
- run-legs.ts
- coverage.ts
- 2026-12-04
- src/skills.ts
- main.tsx
- ulid
- scheduler/index.ts
- dependencies
- db/metrics.ts
- Button
- Scheduler
- legs.test.ts
- APP_NAME
- shared/src/index.ts
- RunLog.tsx
- queries.ts
- devDependencies
- scripts
- media.test.ts
- weekly.md

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 110 edges
2. `Button` - 86 edges
3. `ApiError` - 64 edges
4. `react` - 61 edges
5. `toast()` - 50 edges
6. `call()` - 45 edges
7. `PipelineEditor()` - 45 edges
8. `Sk()` - 39 edges
9. `FoldRow()` - 37 edges
10. `ulid()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `Milestone 1: scaffold (2026-12-04)` --references--> `transition()`  [INFERRED]
  CHANGELOG.md → apps/api/src/db/posts.ts
- `The post lifecycle` --references--> `transition()`  [INFERRED]
  docs/ARCHITECTURE.md → apps/api/src/db/posts.ts
- `Pipelines` --references--> `transition()`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/db/posts.ts
- `Scheduler adapters (`apps/api/src/scheduler/`)` --references--> `createPost()`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/db/posts.ts
- `Next up` --references--> `Scheduler`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/scheduler/types.ts

## Import Cycles
- None detected.

## Communities (104 total, 18 thin omitted)

### Community 0 - "lib/api.ts"
Cohesion: 0.08
Nodes (34): ClipGridSkeleton(), ClipTile(), Patch, resolution(), STATUS_ICON, ago(), LibraryFolders(), scanState() (+26 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (48): themeItems(), AngleDial(), snap(), SettingGroup(), UsageMeter(), Accent, ACCENTS, angleVars() (+40 more)

### Community 2 - "lib/capture.ts"
Cohesion: 0.12
Nodes (20): NewNote, NoteRow, CaptureInput, Note, Ctor(), Recognition, RecognitionCtor, SpeechResultList (+12 more)

### Community 3 - "web/package.json"
Cohesion: 0.15
Nodes (11): @postline/shared, vitest, name, private, type, version, Toaster(), lucide-react (+3 more)

### Community 4 - "setup.ts"
Cohesion: 0.09
Nodes (30): ownerOnly(), accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject() (+22 more)

### Community 5 - "main.tsx"
Cohesion: 0.25
Nodes (8): MOVED, NAV, NavItem, newPath(), Part, go(), router, Moved()

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.09
Nodes (41): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+33 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.17
Nodes (26): RequestChangesSheet(), ProgressBar(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), ScriptPreview(), spokenSeconds() (+18 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (49): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+41 more)

### Community 9 - "StepPanel"
Cohesion: 0.15
Nodes (27): BriefEditor(), HandoffField(), PanelHead(), StepPanel(), TriggerPanel(), factLines(), ProjectSettings(), Section() (+19 more)

### Community 10 - "config.ts"
Cohesion: 0.12
Nodes (26): deleteSetting(), getSetting(), settingsFor(), AI_ENGINES, AiEngine, aiEngineOf(), DEFAULT_QUEUE_LIMIT, envRoutine() (+18 more)

### Community 11 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "Icon"
Cohesion: 0.10
Nodes (37): ICON, INFO, PartsPicker(), ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles() (+29 more)

### Community 14 - "Make.tsx"
Cohesion: 0.09
Nodes (45): AgentIsland(), SHORT, WHAT, AgentLine(), AgentNode, CaptureSheet(), useCapture(), CaptureButton() (+37 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (42): Add a post you wrote, Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day, Getting started (+34 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "routes/library.ts"
Cohesion: 0.06
Nodes (60): addRoot(), claimScan(), countRoots(), deleteItem(), getItem(), getRoot(), knownKeys(), LibraryItemDetail (+52 more)

### Community 18 - "access.ts"
Cohesion: 0.07
Nodes (38): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+30 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (33): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+25 more)

### Community 20 - "runView.ts"
Cohesion: 0.15
Nodes (17): RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun(), host() (+9 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "ui/index.ts"
Cohesion: 0.11
Nodes (33): metricsReport(), MetricsList(), ResultRow(), Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot() (+25 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 24 - "posts.ts"
Cohesion: 0.19
Nodes (15): EDIT_COLUMNS, PostEdit, postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), STATUS (+7 more)

### Community 25 - "StepTools.tsx"
Cohesion: 0.22
Nodes (8): TOOL_ICON, WorkspaceConfig, RunnerInventory, STEP_TOOLS, StepConfig, StepTool, TOOL_NAME, toolRefSchema

### Community 26 - "Calendar.tsx"
Cohesion: 0.15
Nodes (24): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+16 more)

### Community 27 - "Button"
Cohesion: 0.15
Nodes (9): MediaStore, runs(), Data, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted) (+1 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.12
Nodes (32): API, ask(), BUILTIN, catalogue(), claudeArgs(), cleanEnrichment(), clip(), enrich() (+24 more)

### Community 29 - "config.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 30 - "PipelineSwitcher.tsx"
Cohesion: 0.11
Nodes (28): NewPost, PostRow, TemplatesSheet(), DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText() (+20 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (54): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), useWebPipelines() (+46 more)

### Community 32 - "posts.ts"
Cohesion: 0.16
Nodes (20): ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram(), LIMITS (+12 more)

### Community 33 - "runner-offline.test.ts"
Cohesion: 0.12
Nodes (14): scheduled(), body(), Item, json(), Root, routine(), local, MONDAY_0830_AMS (+6 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "sphere.ts"
Cohesion: 0.16
Nodes (20): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+12 more)

### Community 38 - "ref_vitest"
Cohesion: 0.15
Nodes (9): publicSettings(), putSetting(), SettingRow, Complete, WS, local, postedWithNumbers(), SAT_9 (+1 more)

### Community 40 - "library.mjs"
Cohesion: 0.16
Nodes (19): BATCH, expandHome(), fileKey(), frame(), hasCommand(), kindOf(), parseDescriptions(), parseProbe() (+11 more)

### Community 41 - "Architecture"
Cohesion: 0.22
Nodes (8): A research run, end to end, Architecture, MCP server, Pieces, The big picture, The dashboard, The post lifecycle, Why these choices

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "shared/src/index.ts"
Cohesion: 0.13
Nodes (14): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, local (+6 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "Every day"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "PlatformPreview.tsx"
Cohesion: 0.29
Nodes (7): 7. Optional extras, Capture from your phone, Catalogue your own footage (Library), Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 50 - "routes/oauth.ts"
Cohesion: 0.08
Nodes (32): AGENT_TOKEN_PREFIX, AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), addNote(), approveRequest() (+24 more)

### Community 51 - "call"
Cohesion: 0.16
Nodes (16): MAX_RUN_EVENTS, capture(), claim(), json(), Note, call(), addNote(), json() (+8 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.17
Nodes (7): ALLOWED, bad, walk(), approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "symbiote.ts"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 56 - "Postline runner"
Cohesion: 0.22
Nodes (8): Cataloguing your footage (Library), Keep it running (optional, macOS), One-time setup, Postline runner, Reading captured links, Run it, The run log, What Claude can do

### Community 57 - "library.mjs"
Cohesion: 0.10
Nodes (46): AccountsEditor(), AiFields(), AiForm(), ENGINE_NAME, KINDS, listText(), OPTIONS, Props (+38 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "server.ts"
Cohesion: 0.05
Nodes (52): checksFor(), apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS (+44 more)

### Community 62 - "helpers.ts"
Cohesion: 0.15
Nodes (8): asRoutine(), rules, NWT, seedPost(), json(), runWith(), configured, seedOtherWorkspace()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.06
Nodes (40): itemsForPost(), listPostMedia(), claimEnrichment(), deleteNote(), freshNotes(), getNote(), listNotes(), notePhoto() (+32 more)

### Community 74 - "stages.ts"
Cohesion: 0.16
Nodes (16): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, checkTransition() (+8 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "agent.ts"
Cohesion: 0.08
Nodes (58): addLearnings(), resultsTable(), weekOf(), markNotesUsed(), createPost(), editPost(), getPost(), setScore() (+50 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "run-legs.ts"
Cohesion: 0.08
Nodes (44): activeRunOf(), addRunEvents(), countRunPosts(), getRun(), listRuns(), RunEvent, RunEventType, RunPost (+36 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "2026-12-04"
Cohesion: 0.12
Nodes (14): bufferMetrics(), 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+6 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.09
Nodes (29): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+21 more)

### Community 83 - "main.tsx"
Cohesion: 0.18
Nodes (7): CAPTURE_HOME, CaptureRedirect(), queryClient, firstUrl(), @fontsource-variable/geist, @fontsource-variable/instrument-sans, react-dom

### Community 84 - "ulid"
Cohesion: 0.27
Nodes (9): PipelineVersion, dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), Pipeline, STEP_INFO (+1 more)

### Community 85 - "scheduler/index.ts"
Cohesion: 0.14
Nodes (13): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+5 more)

### Community 86 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+3 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.16
Nodes (15): COLS, insertMetrics(), latestMetrics(), metricsForPost(), MetricsQuery, MetricsReportRow, MetricsRow, postsDueForMetrics() (+7 more)

### Community 91 - "Button"
Cohesion: 0.14
Nodes (43): CaptureForm(), EditForm(), LibraryDrawer(), AddFolderSheet(), Composer(), enrichmentOf(), FILTERS, fmtCount() (+35 more)

### Community 92 - "Scheduler"
Cohesion: 0.15
Nodes (8): schedulerFor(), Scheduler, Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it), Scheduler adapters

### Community 93 - "legs.test.ts"
Cohesion: 0.29
Nodes (6): agent(), Json, judge, savePipeline(), writeDraft(), Who can call what

### Community 94 - "APP_NAME"
Cohesion: 0.33
Nodes (4): manifest, APP_NAME, vite, @vitejs/plugin-react

### Community 95 - "shared/src/index.ts"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 97 - "RunLog.tsx"
Cohesion: 0.22
Nodes (16): RetryRun(), Leg, RunLegs, STATE, RunPanel(), Run, fmtDayTime(), fmtTime() (+8 more)

### Community 98 - "queries.ts"
Cohesion: 0.16
Nodes (18): HistorySheet(), savedByLabel(), what(), SetupGate(), compact, day, fmtAgo(), makeDay() (+10 more)

### Community 99 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @types/react, @types/react-dom, vite, @vitejs/plugin-react, vitest

### Community 100 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, preview, test, typecheck

### Community 101 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

### Community 102 - "weekly.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 653 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `runner-offline.test.ts`, `shared/src/index.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08478513356562137 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06821480406386067 - nodes in this community are weakly interconnected._
- **Why does `pipelineProblems()` connect `pipeline.ts` to `PipelineEditor.tsx`, `routes/api.ts`, `Pipelines`, `access.ts`, `src/skills.ts`, `PipelineSwitcher.tsx`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `lib/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11666666666666667 - nodes in this community are weakly interconnected._