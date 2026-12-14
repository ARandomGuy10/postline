# Graph Report - postline  (2026-12-14)

## Corpus Check
- 276 files · ~325,867 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 62 file(s) not represented in the graph (top: .css 57, .example 2, .jsonc 2)

## Summary
- 2131 nodes · 6368 edges · 110 communities (91 shown, 19 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 93 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fa727c80`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/api.ts
- Settings.tsx
- lib/capture.ts
- web/package.json
- access.ts
- agent.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- StepPanel
- setup.ts
- server.ts
- api/package.json
- Icon
- main.tsx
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
- db/skills.ts
- Calendar.tsx
- Button
- postline-runner.mjs
- config.ts
- pipeline.ts
- pipeline-run.ts
- setup.mjs
- library.test.ts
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
- PlatformPreview.tsx
- shared/src/index.ts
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
- Making Claude work your way
- ulid
- scheduler/index.ts
- Every day
- db/metrics.ts
- Button
- Hard rules
- legs.test.ts
- shared/test/pipeline.test.ts
- shared/src/index.ts
- RunLog.tsx
- Make.tsx
- agent-tokens.ts
- tools.ts
- ref_cloudflare_workers
- weekly.md
- runner-offline.test.ts
- stepTools
- Pipeline
- PostizScheduler
- Where posts go
- Changelog

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 112 edges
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

## Communities (110 total, 19 thin omitted)

### Community 0 - "lib/api.ts"
Cohesion: 0.09
Nodes (24): Activity, ActivityRun, AgentToken, AiEngine, ConnectRequest, Learning, LibraryOverview, LibraryQuery (+16 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (47): themeItems(), AngleDial(), snap(), AccentPicker(), Tab, tabPanelProps(), Tabs(), Accent (+39 more)

### Community 2 - "lib/capture.ts"
Cohesion: 0.12
Nodes (20): NewNote, NoteRow, CaptureInput, Note, Ctor(), Recognition, RecognitionCtor, SpeechResultList (+12 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (40): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+32 more)

### Community 4 - "access.ts"
Cohesion: 0.18
Nodes (16): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), ownerOnly(), requireActor() (+8 more)

### Community 5 - "agent.ts"
Cohesion: 0.11
Nodes (20): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+12 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.07
Nodes (59): fixed(), stepName(), DAY, HandoffField(), HOOKS, HOURS, ICON, KIND_NAME (+51 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.17
Nodes (26): RequestChangesSheet(), ProgressBar(), LIMITS, NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), ScriptPreview() (+18 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (49): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+41 more)

### Community 9 - "StepPanel"
Cohesion: 0.12
Nodes (36): EditForm(), Composer(), BriefEditor(), PasteSheet(), factLines(), ProjectSettings(), Section(), SECTIONS (+28 more)

### Community 10 - "setup.ts"
Cohesion: 0.07
Nodes (47): RunRow, deleteSetting(), getSetting(), settingsFor(), completeSetup(), getWorkspace(), renameWorkspace(), setupCounts() (+39 more)

### Community 11 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "Icon"
Cohesion: 0.10
Nodes (38): FORMAT_ICON, PostCard(), INFO, PartsPicker(), ButtonProps, IconButtonProps, MiniApp(), SceneTiles() (+30 more)

### Community 14 - "main.tsx"
Cohesion: 0.08
Nodes (35): AgentIsland(), SHORT, WHAT, CAPTURE_HOME, CaptureRedirect(), CaptureForm(), CaptureSheet(), useCapture() (+27 more)

### Community 15 - "Postline features"
Cohesion: 0.14
Nodes (14): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+6 more)

### Community 16 - "package.json"
Cohesion: 0.06
Nodes (32): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+24 more)

### Community 17 - "routes/library.ts"
Cohesion: 0.06
Nodes (60): addRoot(), claimScan(), countRoots(), deleteItem(), getItem(), getRoot(), knownKeys(), LibraryItemDetail (+52 more)

### Community 18 - "access.ts"
Cohesion: 0.11
Nodes (20): AppEnv, Env, app, aiReady(), schedulerReady(), agent, api, libraryApi (+12 more)

### Community 19 - "cron.ts"
Cohesion: 0.12
Nodes (32): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+24 more)

### Community 20 - "runView.ts"
Cohesion: 0.12
Nodes (21): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+13 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "ui/index.ts"
Cohesion: 0.10
Nodes (29): ResultRow(), SetupGate(), Coverage(), dayNum(), platformName(), PLATFORMS, SectionLabel(), StatTile() (+21 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.19
Nodes (17): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+9 more)

### Community 24 - "posts.ts"
Cohesion: 0.14
Nodes (17): insertMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), workspacesWith(), METRICS_PER_HOUR (+9 more)

### Community 25 - "db/skills.ts"
Cohesion: 0.22
Nodes (13): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+5 more)

### Community 26 - "Calendar.tsx"
Cohesion: 0.19
Nodes (20): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+12 more)

### Community 27 - "Button"
Cohesion: 0.20
Nodes (6): MediaStore, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, What hosted SaaS adds later (not now)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.11
Nodes (33): API, ask(), BUILTIN, catalogue(), claudeArgs(), cleanEnrichment(), clip(), enrich() (+25 more)

### Community 29 - "config.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 30 - "pipeline.ts"
Cohesion: 0.08
Nodes (29): NewPost, PostListQuery, Need, NEED_TEXT, Output, OutputInfo, outputSchema, BELOW (+21 more)

### Community 31 - "pipeline-run.ts"
Cohesion: 0.15
Nodes (26): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), compileLegs() (+18 more)

### Community 32 - "setup.mjs"
Cohesion: 0.30
Nodes (10): hasCommand(), ask(), checkTools(), here, installCommand(), main(), packageManager(), run() (+2 more)

### Community 33 - "library.test.ts"
Cohesion: 0.22
Nodes (8): scheduled(), body(), Item, json(), Root, routine(), Who can call what, What an agent can and can't do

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
Cohesion: 0.12
Nodes (11): publicSettings(), putSetting(), SettingRow, Complete, NWT, local, postedWithNumbers(), SAT_9 (+3 more)

### Community 40 - "library.mjs"
Cohesion: 0.18
Nodes (18): BATCH, expandHome(), fileKey(), frame(), kindOf(), parseDescriptions(), parseProbe(), parseWhisper() (+10 more)

### Community 41 - "Architecture"
Cohesion: 0.17
Nodes (11): runs(), A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard (+3 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "shared/src/index.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, NOW, off, reels, text (+2 more)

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
Cohesion: 0.10
Nodes (19): countClients(), createClient(), createRequest(), denyRequest(), getClient(), MAX_CLIENTS, OAuthClientRow, OAuthRequestRow (+11 more)

### Community 51 - "call"
Cohesion: 0.17
Nodes (13): asRoutine(), capture(), claim(), json(), Note, call(), addNote(), json() (+5 more)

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
Nodes (47): AiFields(), AiForm(), ENGINE_NAME, KINDS, listText(), OPTIONS, Props, RunnerNote() (+39 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "PlatformPreview.tsx"
Cohesion: 0.05
Nodes (57): checksFor(), ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram() (+49 more)

### Community 62 - "shared/src/index.ts"
Cohesion: 0.18
Nodes (9): seedPost(), WS, MediaJson, PNG, usage(), json(), runWith(), seedOtherWorkspace() (+1 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.05
Nodes (54): itemsForPost(), listPostMedia(), addNote(), claimEnrichment(), deleteNote(), freshNotes(), getNote(), listNotes() (+46 more)

### Community 74 - "stages.ts"
Cohesion: 0.21
Nodes (11): ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, checkTransition(), nextStages(), PRE_SCHEDULER, ROUTINE_STAGES, STAGES (+3 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "agent.ts"
Cohesion: 0.09
Nodes (47): approvedNeedingMedia(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), postDetail(), PostEdit (+39 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "run-legs.ts"
Cohesion: 0.11
Nodes (39): activeRunOf(), addRunEvents(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns(), RunEvent (+31 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "2026-12-04"
Cohesion: 0.12
Nodes (14): bufferMetrics(), 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+6 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.13
Nodes (16): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, Skill (+8 more)

### Community 83 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Ideas, Make: Live, Make: Recipes, Making Claude work your way, Settings: Project, Skills, Slop check (+3 more)

### Community 84 - "ulid"
Cohesion: 0.22
Nodes (13): insertStep(), moveStep(), newId(), orderOk(), defaultConfig(), dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges() (+5 more)

### Community 85 - "scheduler/index.ts"
Cohesion: 0.18
Nodes (11): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+3 more)

### Community 86 - "Every day"
Cohesion: 0.18
Nodes (11): Every day, Home, Library, Plan: Board, Plan: Calendar, Project switcher, Quick capture, Review (+3 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.18
Nodes (19): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+11 more)

### Community 91 - "Button"
Cohesion: 0.09
Nodes (55): ClipGridSkeleton(), ClipTile(), LibraryDrawer(), Patch, resolution(), STATUS_ICON, AddFolderSheet(), ago() (+47 more)

### Community 92 - "Hard rules"
Cohesion: 0.29
Nodes (5): Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it)

### Community 93 - "legs.test.ts"
Cohesion: 0.33
Nodes (5): agent(), Json, judge, savePipeline(), writeDraft()

### Community 94 - "shared/test/pipeline.test.ts"
Cohesion: 0.24
Nodes (10): toScheduler(), defaultStepBrief(), emptySteps(), NEEDS_WEB, pipelineSchema, pipelineSetSchema, stepBrief(), withMakes() (+2 more)

### Community 95 - "shared/src/index.ts"
Cohesion: 0.17
Nodes (10): savedBy(), viaOf(), local, MONDAY_0830_AMS, Need, Out, pipeline, save() (+2 more)

### Community 97 - "RunLog.tsx"
Cohesion: 0.22
Nodes (16): RetryRun(), Leg, RunLegs, STATE, RunPanel(), FullView(), Run, fmtTime() (+8 more)

### Community 98 - "Make.tsx"
Cohesion: 0.14
Nodes (22): AgentLine(), AgentNode, HistorySheet(), savedByLabel(), what(), whenText(), Studio, fmtAgo() (+14 more)

### Community 99 - "agent-tokens.ts"
Cohesion: 0.24
Nodes (9): agentTokenFor(), AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), createAppToken() (+1 more)

### Community 100 - "tools.ts"
Cohesion: 0.20
Nodes (8): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, PLATFORMS

### Community 101 - "ref_cloudflare_workers"
Cohesion: 0.22
Nodes (5): createScheduledRun(), MAX_RUN_EVENTS, rules, at, post()

### Community 102 - "weekly.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 104 - "runner-offline.test.ts"
Cohesion: 0.22
Nodes (7): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine, What a recipe makes (`makes`)

### Community 105 - "stepTools"
Cohesion: 0.36
Nodes (9): planText(), runSkillIds(), runToolset, skillLine(), stepConnectors(), stepSkillIds(), stepSkills(), stepTools() (+1 more)

### Community 106 - "Pipeline"
Cohesion: 0.32
Nodes (6): add(), json(), savePipeline(), SkillOut, PipelineVersion, Pipeline

### Community 108 - "Where posts go"
Cohesion: 0.33
Nodes (6): Images and video, Learn, Scheduler outbox, Unschedule, Weekly learnings, Where posts go

### Community 109 - "Changelog"
Cohesion: 0.40
Nodes (4): Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard, Milestone 3: routine API (2026-12-04)

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 656 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `runner-offline.test.ts`, `setup.mjs`, `shared/src/index.ts`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08923076923076922 - nodes in this community are weakly interconnected._
- **Why does `main()` connect `setup.mjs` to `Pipelines`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06862745098039216 - nodes in this community are weakly interconnected._
- **Why does `pipelineProblems()` connect `pipeline-run.ts` to `PipelineEditor.tsx`, `routes/api.ts`, `Pipelines`, `stepTools`, `access.ts`, `src/skills.ts`, `shared/test/pipeline.test.ts`, `pipeline.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `lib/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11666666666666667 - nodes in this community are weakly interconnected._