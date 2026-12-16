# Graph Report - postline  (2026-12-16)

## Corpus Check
- 295 files · ~370,091 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 65 file(s) not represented in the graph (top: .css 60, .example 2, .jsonc 2)

## Summary
- 2226 nodes · 6772 edges · 116 communities (94 shown, 22 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 96 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `929d090e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shared/src/index.ts
- theme.ts
- notes.ts
- web/package.json
- lib/api.ts
- routes/api.ts
- PipelineEditor.tsx
- queries.ts
- 0001_init.sql
- Make.tsx
- config.ts
- server.ts
- api/package.json
- ui/index.ts
- toast
- Postline features
- package.json
- routes/library.ts
- views.ts
- cron.ts
- RunStage.tsx
- lib/media.ts
- Library.tsx
- Home.tsx
- posts.ts
- agent.ts
- Make.tsx
- MediaStore
- postline-runner.mjs
- usage.ts
- pipeline.ts
- Setup.tsx
- setup.mjs
- library.test.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- checks.ts
- Driving Postline from your own agent (MCP)
- README.md
- library.mjs
- Architecture
- Pipelines
- Scheduler
- Commands
- Calendar.tsx
- ref_node_fs
- PartsPicker.tsx
- web/tsconfig.json
- 7. Optional extras
- routes/oauth.ts
- notes.test.ts
- deploy-live.mjs
- api/tsconfig.json
- Choice.tsx
- Postline runner
- AiForm.tsx
- shared/tsconfig.json
- Postline
- Ponytail
- PlatformPreview.tsx
- ref_vitest
- create.md
- rescore.md
- session-start.sh
- setup.ts
- posts.ts
- Backlog
- agent.ts
- oauth.test.ts
- Credits
- runs.ts
- coverage.ts
- WallpaperPicker.tsx
- src/skills.ts
- Settings
- Pipeline
- buffer.ts
- main.tsx
- db/metrics.ts
- Button
- lib/capture.ts
- legs.test.ts
- StepTools.tsx
- shared/src/index.ts
- RunLog.tsx
- dependencies
- Making Claude work your way
- rules.ts
- apply-migrations.ts
- Platform
- protectedResource
- AngleDial
- Every day
- runner-offline.test.ts
- rules.ts
- 0022_wallpaper.sql
- MetricsList.tsx
- PostizScheduler
- PlatformPreview
- APP_NAME
- Where posts go
- slop.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 119 edges
2. `Button` - 97 edges
3. `react` - 68 edges
4. `ApiError` - 64 edges
5. `toast()` - 54 edges
6. `call()` - 46 edges
7. `PipelineEditor()` - 45 edges
8. `Sk()` - 43 edges
9. `useOverlayParam()` - 40 edges
10. `FoldRow()` - 39 edges

## Surprising Connections (you probably didn't know these)
- `The post lifecycle` --references--> `transition()`  [INFERRED]
  docs/ARCHITECTURE.md → apps/api/src/db/posts.ts
- `Pipelines` --references--> `transition()`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/db/posts.ts
- `Scheduler adapters (`apps/api/src/scheduler/`)` --references--> `createPost()`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/db/posts.ts
- `Next up` --references--> `Scheduler`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/scheduler/types.ts
- `Step types` --references--> `mix()`  [INFERRED]
  docs/PIPELINE.md → apps/web/src/components/run/palette.ts

## Import Cycles
- None detected.

## Communities (116 total, 22 thin omitted)

### Community 0 - "shared/src/index.ts"
Cohesion: 0.19
Nodes (11): WallpaperTiles(), WallpaperPicker(), Appearance, Wallpaper, WALLPAPERS, wallpaperUrl(), dominantHue(), hueOf() (+3 more)

### Community 1 - "theme.ts"
Cohesion: 0.11
Nodes (27): Accent, applyAppearance(), BuiltInWallpaper, clamp(), darkQuery(), get(), Gradient, hasSavedAppearance() (+19 more)

### Community 2 - "notes.ts"
Cohesion: 0.16
Nodes (16): NewNote, NoteRow, CAPTURE_HOME, CaptureRedirect(), CaptureInput, Note, CAPTURE_KINDS, CAPTURE_SOURCES (+8 more)

### Community 3 - "web/package.json"
Cohesion: 0.14
Nodes (13): @postline/shared, vitest, name, private, type, version, @fontsource-variable/geist, @fontsource-variable/instrument-sans (+5 more)

### Community 4 - "lib/api.ts"
Cohesion: 0.08
Nodes (24): WeekDay, weekOf(), Activity, ActivityRun, AgentToken, Channel, ConnectRequest, Learning (+16 more)

### Community 5 - "routes/api.ts"
Cohesion: 0.05
Nodes (59): itemsForPost(), getMedia(), addNote(), claimEnrichment(), deleteNote(), getNote(), listNotes(), markNotesUsed() (+51 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (43): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HandoffField() (+35 more)

### Community 7 - "queries.ts"
Cohesion: 0.14
Nodes (32): FORMAT_ICON, PostCard(), RequestChangesSheet(), StageLabel(), LIMITS, NeedsMedia(), RuleCheck(), ScoreBar() (+24 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (49): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+41 more)

### Community 9 - "Make.tsx"
Cohesion: 0.08
Nodes (40): AgentLine(), AgentNode, EditOnComputer(), PhoneRecipes(), RecipeCard(), runPipeline(), HistorySheet(), savedByLabel() (+32 more)

### Community 10 - "config.ts"
Cohesion: 0.12
Nodes (29): deleteSetting(), getSetting(), putSetting(), SettingRow, settingsFor(), AiEngine, aiEngineOf(), DEFAULT_QUEUE_LIMIT (+21 more)

### Community 11 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "ui/index.ts"
Cohesion: 0.12
Nodes (29): LibrarySheet(), NamePicker(), StepTools(), TOOL_ICON, ResultRow(), ButtonProps, IconButtonProps, Kbd() (+21 more)

### Community 14 - "toast"
Cohesion: 0.16
Nodes (32): AgentIsland(), SHORT, WHAT, CaptureSheet(), useCapture(), CaptureButton(), BLURB, PhoneTabs() (+24 more)

### Community 15 - "Postline features"
Cohesion: 0.14
Nodes (14): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+6 more)

### Community 16 - "package.json"
Cohesion: 0.06
Nodes (32): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+24 more)

### Community 17 - "routes/library.ts"
Cohesion: 0.06
Nodes (69): addRoot(), claimScan(), countRoots(), deleteItem(), getItem(), getRoot(), knownKeys(), LibraryItemDetail (+61 more)

### Community 18 - "views.ts"
Cohesion: 0.07
Nodes (39): AccessClaims, AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+31 more)

### Community 19 - "cron.ts"
Cohesion: 0.12
Nodes (28): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+20 more)

### Community 20 - "RunStage.tsx"
Cohesion: 0.05
Nodes (64): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+56 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (53): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+45 more)

### Community 22 - "Library.tsx"
Cohesion: 0.15
Nodes (23): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+15 more)

### Community 23 - "Home.tsx"
Cohesion: 0.09
Nodes (47): DoingWell(), reachOf(), Standout, standouts(), FORMAT_LABEL, kindLabel(), ReadyCards(), WeekStrip() (+39 more)

### Community 24 - "posts.ts"
Cohesion: 0.10
Nodes (28): ownerOnly(), approvedNeedingMedia(), createPost(), EDIT_COLUMNS, listPosts(), postDetail(), PostEdit, PostRow (+20 more)

### Community 25 - "agent.ts"
Cohesion: 0.12
Nodes (23): NewPost, TemplatesSheet(), DAY, Start, makesText(), OUTPUT_ICON, RecipePicker(), SOON (+15 more)

### Community 26 - "Make.tsx"
Cohesion: 0.18
Nodes (11): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+3 more)

### Community 27 - "MediaStore"
Cohesion: 0.20
Nodes (6): MediaStore, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, What hosted SaaS adds later (not now)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.11
Nodes (33): API, ask(), BUILTIN, catalogue(), claudeArgs(), cleanEnrichment(), clip(), enrich() (+25 more)

### Community 29 - "usage.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 30 - "pipeline.ts"
Cohesion: 0.07
Nodes (56): BriefEditor(), useWebPipelines(), BELOW, BRIEF_FROM_SETTINGS, CODE_MODE_TYPES, compileLegs(), compilePlan(), defaultStepBrief() (+48 more)

### Community 31 - "Setup.tsx"
Cohesion: 0.20
Nodes (17): ChannelMatcher(), label(), Row(), BrandMark(), StepBars(), SchedulerChannel, Done(), firstOpen() (+9 more)

### Community 32 - "setup.mjs"
Cohesion: 0.30
Nodes (10): hasCommand(), ask(), checkTools(), here, installCommand(), main(), packageManager(), run() (+2 more)

### Community 33 - "library.test.ts"
Cohesion: 0.14
Nodes (13): scheduled(), agent(), writeDraft(), body(), Item, json(), Root, routine() (+5 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "checks.ts"
Cohesion: 0.22
Nodes (13): checksFor(), Tools, currenciesIn(), guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME, postChecks (+5 more)

### Community 38 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.20
Nodes (10): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+2 more)

### Community 40 - "library.mjs"
Cohesion: 0.18
Nodes (18): BATCH, expandHome(), fileKey(), frame(), kindOf(), parseDescriptions(), parseProbe(), parseWhisper() (+10 more)

### Community 41 - "Architecture"
Cohesion: 0.17
Nodes (11): runs(), A research run, end to end, Architecture, Data, MCP server, Scheduler adapters, The big picture, The dashboard (+3 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "Scheduler"
Cohesion: 0.14
Nodes (9): actorFromClaims(), Scheduler, env, 2026-12-04, Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform (+1 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "Calendar.tsx"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 47 - "PartsPicker.tsx"
Cohesion: 0.21
Nodes (10): INFO, PartsPicker(), SetupState, useSetPart(), NAME, PartsSection(), DEFAULT_PARTS, Parts (+2 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "7. Optional extras"
Cohesion: 0.29
Nodes (7): 7. Optional extras, Capture from your phone, Catalogue your own footage (Library), Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 50 - "routes/oauth.ts"
Cohesion: 0.10
Nodes (23): sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest(), getClient() (+15 more)

### Community 51 - "notes.test.ts"
Cohesion: 0.15
Nodes (16): capture(), claim(), json(), Note, call(), savePipeline(), MediaJson, PNG (+8 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.17
Nodes (7): ALLOWED, bad, walk(), approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Choice.tsx"
Cohesion: 0.26
Nodes (11): AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Slider(), StyleCards(), Swatch, WallTile (+3 more)

### Community 56 - "Postline runner"
Cohesion: 0.22
Nodes (8): Cataloguing your footage (Library), Keep it running (optional, macOS), One-time setup, Postline runner, Reading captured links, Run it, The run log, What Claude can do

### Community 57 - "AiForm.tsx"
Cohesion: 0.15
Nodes (26): AiFields(), AiForm(), ENGINE_NAME, KINDS, listText(), OPTIONS, Props, RunnerNote() (+18 more)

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
Cohesion: 0.14
Nodes (16): ACTION_ICON, Ctx, FOLD, foldText(), PlatformPreviewProps, PreviewPost, RATIO, threadParts() (+8 more)

### Community 62 - "ref_vitest"
Cohesion: 0.09
Nodes (18): MAX_RUN_EVENTS, publicSettings(), SENDS_PER_RUN, asRoutine(), NWT, seedPost(), WS, local (+10 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "setup.ts"
Cohesion: 0.07
Nodes (42): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), freshNotes(), accountExists(), accountInProject(), accountPlatform() (+34 more)

### Community 74 - "posts.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "agent.ts"
Cohesion: 0.08
Nodes (41): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+33 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "runs.ts"
Cohesion: 0.10
Nodes (47): activeRunOf(), addRunEvents(), createScheduledRun(), getRun(), logSkippedRun(), logSkippedWeekly(), RunEvent, RunEventType (+39 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "WallpaperPicker.tsx"
Cohesion: 0.20
Nodes (8): bufferMetrics(), 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer post metrics (`BufferScheduler.metrics`), Quick capture (redesign phase 1), Scheduler adapters (`apps/api/src/scheduler/`), Verified against current docs

### Community 82 - "src/skills.ts"
Cohesion: 0.09
Nodes (28): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+20 more)

### Community 83 - "Settings"
Cohesion: 0.14
Nodes (13): ACCENTS, GRADIENTS, MODES, PALETTES, RUN_VISUALS, SIDEBARS, STYLES, SURFACES (+5 more)

### Community 84 - "Pipeline"
Cohesion: 0.43
Nodes (6): dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), WEEKDAYS

### Community 85 - "buffer.ts"
Cohesion: 0.20
Nodes (9): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), RemoteStatus, ScheduleInput (+1 more)

### Community 86 - "main.tsx"
Cohesion: 0.07
Nodes (31): Wallpaper(), NotesPanel(), Segmented(), EmptyState(), PAGE_SIZES, ProgressBar(), STAGE_LOOK, UsageMeter() (+23 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.17
Nodes (14): COLS, insertMetrics(), latestMetrics(), metricsForPost(), MetricsQuery, MetricsReportRow, MetricsRow, postsDueForMetrics() (+6 more)

### Community 91 - "Button"
Cohesion: 0.08
Nodes (64): CaptureForm(), EditForm(), LibraryDrawer(), Patch, resolution(), STATUS_ICON, Composer(), enrichmentOf() (+56 more)

### Community 92 - "lib/capture.ts"
Cohesion: 0.25
Nodes (7): Ctor(), Recognition, RecognitionCtor, SpeechResultList, useHoldToTalk(), CAPTURE_PHOTO_MAX_CHARS, CAPTURE_PHOTO_MAX_SIDE

### Community 93 - "legs.test.ts"
Cohesion: 0.32
Nodes (7): angleVars(), appearanceAttrs(), DEFAULT_APPEARANCE, normAngle(), resolveTheme(), wallpaperOf(), wallName()

### Community 95 - "shared/src/index.ts"
Cohesion: 0.11
Nodes (17): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+9 more)

### Community 97 - "RunLog.tsx"
Cohesion: 0.18
Nodes (18): RetryRun(), Leg, RunLegs, STATE, Drawer(), Frame(), FullView(), OverlayProps (+10 more)

### Community 98 - "dependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @types/react, @types/react-dom, vite, @vitejs/plugin-react, vitest

### Community 99 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Ideas, Making Claude work your way, Recipes, Recipes: Live, Settings: Project, Skills, Slop check (+3 more)

### Community 100 - "rules.ts"
Cohesion: 0.20
Nodes (8): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, FORMATS

### Community 102 - "Platform"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 105 - "AngleDial"
Cohesion: 0.33
Nodes (6): scripts, build, dev, preview, test, typecheck

### Community 106 - "Every day"
Cohesion: 0.18
Nodes (11): Every day, Home, Library, Plan: Board, Plan: Calendar, Project switcher, Quick capture, Review (+3 more)

### Community 107 - "runner-offline.test.ts"
Cohesion: 0.22
Nodes (7): RUNNER_GONE_MS, RUNNER_WAIT_MS, local, MONDAY_0830_AMS, Need, pipeline, withRoutine

### Community 108 - "rules.ts"
Cohesion: 0.20
Nodes (9): ProjectDraft, currency, Format, platformLimitsSchema, PLATFORMS, PROJECT_ACCENTS, ProjectAccent, ProjectRules (+1 more)

### Community 110 - "MetricsList.tsx"
Cohesion: 0.56
Nodes (7): metricsReport(), MetricsList(), fmtCount(), METRIC_LABELS, metricsLine(), engagementRate(), engagements()

### Community 112 - "PlatformPreview"
Cohesion: 0.54
Nodes (8): Actions(), Avatar(), Instagram(), LinkedIn(), MediaBox(), PlatformPreview(), TikTok(), XLike()

### Community 113 - "APP_NAME"
Cohesion: 0.33
Nodes (4): manifest, APP_NAME, vite, @vitejs/plugin-react

### Community 114 - "Where posts go"
Cohesion: 0.33
Nodes (6): Images and video, Learn, Scheduler outbox, Unschedule, Weekly learnings, Where posts go

### Community 115 - "slop.ts"
Cohesion: 0.40
Nodes (5): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, SlopFlag

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 674 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `setup.mjs`, `library.test.ts`, `shared/src/index.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10582010582010581 - nodes in this community are weakly interconnected._
- **Why does `react` connect `toast` to `shared/src/index.ts`, `theme.ts`, `web/package.json`, `PipelineEditor.tsx`, `queries.ts`, `Make.tsx`, `ui/index.ts`, `RunStage.tsx`, `Library.tsx`, `Home.tsx`, `agent.ts`, `Setup.tsx`, `Choice.tsx`, `AiForm.tsx`, `PlatformPreview.tsx`, `Settings`, `main.tsx`, `Button`, `lib/capture.ts`, `RunLog.tsx`, `protectedResource`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `ui/index.ts` to `shared/src/index.ts`, `PipelineEditor.tsx`, `queries.ts`, `Make.tsx`, `toast`, `RunStage.tsx`, `Library.tsx`, `Home.tsx`, `agent.ts`, `Setup.tsx`, `PartsPicker.tsx`, `Choice.tsx`, `AiForm.tsx`, `PlatformPreview.tsx`, `Settings`, `main.tsx`, `Button`, `RunLog.tsx`, `PlatformPreview`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08045977011494253 - nodes in this community are weakly interconnected._