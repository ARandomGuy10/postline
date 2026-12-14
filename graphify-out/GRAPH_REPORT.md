# Graph Report - postline  (2026-12-14)

## Corpus Check
- 270 files · ~309,604 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 60 file(s) not represented in the graph (top: .css 55, .example 2, .jsonc 2)

## Summary
- 2086 nodes · 6167 edges · 106 communities (88 shown, 18 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 88 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cd8b7888`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/api.ts
- Settings.tsx
- lib/capture.ts
- web/package.json
- StepSkills.tsx
- main.tsx
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- server.ts
- setup.ts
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
- stages.ts
- ProjectSettings.tsx
- Calendar.tsx
- Button
- postline-runner.mjs
- config.ts
- PipelineSwitcher.tsx
- pipeline.ts
- posts.ts
- pipeline-run.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- sphere.ts
- Making Claude work your way
- README.md
- Shell.tsx
- Architecture
- Pipelines
- runs.ts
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
- api/src/index.ts
- ref_vitest
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- legs.test.ts
- Backlog
- agent.ts
- oauth.test.ts
- Credits
- run-legs.ts
- coverage.ts
- rules.ts
- src/skills.ts
- StepTools.tsx
- ulid
- scheduler/index.ts
- src/capture.ts
- scripts
- MetricsList.tsx
- toast
- src/score.ts
- Making it yours
- secrets.ts
- shared/src/index.ts
- RunLog.tsx
- queries.ts
- runner-offline.test.ts
- PlatformPreview
- media.test.ts
- Changelog
- CaptureRedirect.tsx
- apply-migrations.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 105 edges
2. `Button` - 86 edges
3. `ApiError` - 64 edges
4. `react` - 61 edges
5. `toast()` - 50 edges
6. `call()` - 44 edges
7. `PipelineEditor()` - 41 edges
8. `Sk()` - 39 edges
9. `FoldRow()` - 37 edges
10. `useOverlayParam()` - 34 edges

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

## Communities (106 total, 18 thin omitted)

### Community 0 - "lib/api.ts"
Cohesion: 0.08
Nodes (24): Activity, ActivityRun, AgentToken, Channel, ConnectRequest, Learning, LibraryItem, LibraryItemDetail (+16 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.06
Nodes (55): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+47 more)

### Community 2 - "lib/capture.ts"
Cohesion: 0.25
Nodes (7): Ctor(), Recognition, RecognitionCtor, SpeechResultList, useHoldToTalk(), CAPTURE_PHOTO_MAX_CHARS, CAPTURE_PHOTO_MAX_SIDE

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (39): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+31 more)

### Community 4 - "StepSkills.tsx"
Cohesion: 0.14
Nodes (23): HandoffField(), LibrarySheet(), NotesStepBody(), PanelHead(), PasteSheet(), Shared(), StepPanel(), TemplatesSheet() (+15 more)

### Community 5 - "main.tsx"
Cohesion: 0.16
Nodes (10): Toaster(), MOVED, NAV, NavItem, newPath(), Part, go(), queryClient (+2 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.12
Nodes (30): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+22 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.16
Nodes (27): RequestChangesSheet(), ProgressBar(), LIMITS, NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post (+19 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (49): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+41 more)

### Community 9 - "server.ts"
Cohesion: 0.11
Nodes (25): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+17 more)

### Community 10 - "setup.ts"
Cohesion: 0.11
Nodes (21): AGENT_TOKEN_PREFIX, ownerOnly(), listAgentTokens(), revokeAgentToken(), createAccount(), getAccount(), removeAccount(), updateAccount() (+13 more)

### Community 11 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.17
Nodes (12): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+4 more)

### Community 12 - "api/package.json"
Cohesion: 0.09
Nodes (21): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+13 more)

### Community 13 - "Icon"
Cohesion: 0.17
Nodes (16): ButtonProps, IconButtonProps, Icon(), IconName, ICONS, IconLink(), IconTiles(), Opt (+8 more)

### Community 14 - "Make.tsx"
Cohesion: 0.18
Nodes (15): AgentLine(), AgentNode, useStudio(), Actions, AgentView, describe(), LiveTab(), Make() (+7 more)

### Community 15 - "Postline features"
Cohesion: 0.13
Nodes (15): Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Images and video, Learn, Postline features (+7 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "routes/library.ts"
Cohesion: 0.06
Nodes (58): addRoot(), claimScan(), countRoots(), deleteItem(), getItem(), getRoot(), itemsForPost(), knownKeys() (+50 more)

### Community 18 - "access.ts"
Cohesion: 0.20
Nodes (15): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+7 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (36): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+28 more)

### Community 20 - "runView.ts"
Cohesion: 0.12
Nodes (20): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+12 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (56): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+48 more)

### Community 22 - "ui/index.ts"
Cohesion: 0.13
Nodes (36): FORMAT_ICON, PostCard(), ResultRow(), Coverage(), dayNum(), platformName(), PLATFORMS, EmptyHero() (+28 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.26
Nodes (13): Frame, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail(), reducedMotion() (+5 more)

### Community 24 - "stages.ts"
Cohesion: 0.15
Nodes (16): PostListQuery, PostRow, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS (+8 more)

### Community 25 - "ProjectSettings.tsx"
Cohesion: 0.22
Nodes (15): factLines(), ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft, ProjectForm(), Segmented() (+7 more)

### Community 26 - "Calendar.tsx"
Cohesion: 0.25
Nodes (13): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+5 more)

### Community 27 - "Button"
Cohesion: 0.10
Nodes (50): AccountsEditor(), AiFields(), AiForm(), ENGINE_NAME, KINDS, listText(), OPTIONS, Props (+42 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.12
Nodes (32): API, ask(), BUILTIN, catalogue(), claudeArgs(), cleanEnrichment(), clip(), enrich() (+24 more)

### Community 29 - "config.ts"
Cohesion: 0.09
Nodes (23): approvedNeedingMedia(), deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, aiEngineOf(), aiReady(), DEFAULT_QUEUE_LIMIT (+15 more)

### Community 30 - "PipelineSwitcher.tsx"
Cohesion: 0.20
Nodes (18): TriggerPanel(), DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), Field(), Select() (+10 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (50): BriefEditor(), BELOW, compileLegs(), compilePlan(), defaultStepBrief(), emptySteps(), FRESH, hasLegs() (+42 more)

### Community 32 - "posts.ts"
Cohesion: 0.09
Nodes (31): COLS, insertMetrics(), latestMetrics(), metricsForPost(), MetricsQuery, MetricsReportRow, MetricsRow, postsDueForMetrics() (+23 more)

### Community 33 - "pipeline-run.ts"
Cohesion: 0.14
Nodes (20): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), local (+12 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.11
Nodes (18): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Capture from your phone (+10 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "sphere.ts"
Cohesion: 0.16
Nodes (20): clamp(), Geo, hex(), mix(), readPalette(), RGB, toRgb(), WHITE (+12 more)

### Community 38 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Ideas, Make: Live, Make: Recipes, Making Claude work your way, Settings: Project, Skills, Slop check (+3 more)

### Community 40 - "Shell.tsx"
Cohesion: 0.17
Nodes (24): AgentIsland(), SHORT, WHAT, CaptureForm(), CaptureSheet(), useCapture(), CaptureButton(), Overlays() (+16 more)

### Community 41 - "Architecture"
Cohesion: 0.14
Nodes (12): runs(), A research run, end to end, Architecture, Data, MCP server, The big picture, The dashboard, The post lifecycle (+4 more)

### Community 42 - "Pipelines"
Cohesion: 0.14
Nodes (14): save(), API, History, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`) (+6 more)

### Community 43 - "runs.ts"
Cohesion: 0.09
Nodes (31): activeRunOf(), claimLocalRun(), countRunPosts(), listRunEvents(), listRunPosts(), listRuns(), RunEvent, RunEventType (+23 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "Every day"
Cohesion: 0.18
Nodes (11): Every day, Home, Library, Plan: Board, Plan: Calendar, Project switcher, Quick capture, Review (+3 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "PlatformPreview.tsx"
Cohesion: 0.14
Nodes (16): ACTION_ICON, Ctx, FOLD, foldText(), PlatformPreviewProps, PreviewPost, RATIO, threadParts() (+8 more)

### Community 50 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (27): agentTokenFor(), AgentTokenRow, createAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient() (+19 more)

### Community 51 - "call"
Cohesion: 0.14
Nodes (18): asRoutine(), capture(), claim(), json(), Note, call(), asAgent(), create() (+10 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.17
Nodes (7): ALLOWED, bad, walk(), approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "symbiote.ts"
Cohesion: 0.19
Nodes (10): createSymbiote(), followPointer(), grab(), simulate(), snap(), Drop, Spike, Strand (+2 more)

### Community 56 - "Postline runner"
Cohesion: 0.22
Nodes (8): Cataloguing your footage (Library), Keep it running (optional, macOS), One-time setup, Postline runner, Reading captured links, Run it, The run log, What Claude can do

### Community 57 - "library.mjs"
Cohesion: 0.16
Nodes (19): BATCH, expandHome(), fileKey(), frame(), hasCommand(), kindOf(), parseDescriptions(), parseProbe() (+11 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "api/src/index.ts"
Cohesion: 0.13
Nodes (13): Env, app, agent, api, libraryApi, oauth, oauthApi, setup (+5 more)

### Community 62 - "ref_vitest"
Cohesion: 0.11
Nodes (16): createScheduledRun(), MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, Complete, NWT, seedPost() (+8 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.06
Nodes (43): listLearnings(), listPostMedia(), addNote(), claimEnrichment(), deleteNote(), freshNotes(), getNote(), listNotes() (+35 more)

### Community 74 - "legs.test.ts"
Cohesion: 0.13
Nodes (13): scheduled(), agent(), Json, judge, savePipeline(), writeDraft(), body(), Item (+5 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "agent.ts"
Cohesion: 0.10
Nodes (46): addLearnings(), resultsTable(), weekOf(), createPost(), editPost(), getPost(), setScore(), transition() (+38 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "run-legs.ts"
Cohesion: 0.24
Nodes (22): addRunEvents(), getRun(), runPostsToCheck(), setRunLeg(), setRunUsage(), continueRun(), failLeg(), forClaude() (+14 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "rules.ts"
Cohesion: 0.11
Nodes (24): checksFor(), codeCheckFailures(), currenciesIn(), guardrailCheck(), PLATFORM_NAME, postChecks, RuleCheckResult, SYMBOLS (+16 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.08
Nodes (30): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+22 more)

### Community 83 - "StepTools.tsx"
Cohesion: 0.27
Nodes (9): NamePicker(), StepTools(), TOOL_ICON, Chip(), STEP_TOOLS, StepConfig, StepTool, TOOL_NAME (+1 more)

### Community 84 - "ulid"
Cohesion: 0.24
Nodes (8): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), seedOtherWorkspace(), ulid(), PIPELINE_HISTORY_MAX, PipelineVersionAction

### Community 85 - "scheduler/index.ts"
Cohesion: 0.11
Nodes (16): bufferMetrics(), BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare() (+8 more)

### Community 86 - "src/capture.ts"
Cohesion: 0.21
Nodes (13): NewNote, NoteRow, CaptureInput, Note, CAPTURE_KINDS, CAPTURE_SOURCES, CaptureKind, CaptureSource (+5 more)

### Community 89 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, cf-typegen, db:migrate:local, db:migrate:remote, db:seed:local, deploy, dev, test (+1 more)

### Community 90 - "MetricsList.tsx"
Cohesion: 0.10
Nodes (25): metricsReport(), MetricsList(), MetricsCapture, fmtCount(), METRIC_LABELS, metricsLine(), 2026-12-04, 2026-12-07 (+17 more)

### Community 91 - "toast"
Cohesion: 0.11
Nodes (40): ClipGridSkeleton(), ClipTile(), EditForm(), LibraryDrawer(), Patch, resolution(), STATUS_ICON, AddFolderSheet() (+32 more)

### Community 92 - "src/score.ts"
Cohesion: 0.10
Nodes (17): Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it), Pieces, computeScore(), RULE_FAIL_CAP (+9 more)

### Community 93 - "Making it yours"
Cohesion: 0.40
Nodes (5): Appearance, Keyboard, Making it yours, Phone, Projects

### Community 94 - "secrets.ts"
Cohesion: 0.50
Nodes (7): putSecret(), aad(), aesKey(), b64decode(), b64encode(), decryptSetting(), encryptSetting()

### Community 95 - "shared/src/index.ts"
Cohesion: 0.13
Nodes (14): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, local (+6 more)

### Community 97 - "RunLog.tsx"
Cohesion: 0.16
Nodes (23): RetryRun(), Leg, RunLegs, STATE, RunPanel(), Run, fmtTime(), useRetryRun() (+15 more)

### Community 98 - "queries.ts"
Cohesion: 0.11
Nodes (26): HistorySheet(), savedByLabel(), what(), INFO, PartsPicker(), SetupGate(), SetupState, compact (+18 more)

### Community 99 - "runner-offline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 100 - "PlatformPreview"
Cohesion: 0.54
Nodes (8): Actions(), Avatar(), Instagram(), LinkedIn(), MediaBox(), PlatformPreview(), TikTok(), XLike()

### Community 101 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

### Community 102 - "Changelog"
Cohesion: 0.40
Nodes (4): Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard, Milestone 3: routine API (2026-12-04)

### Community 103 - "CaptureRedirect.tsx"
Cohesion: 0.67
Nodes (3): CAPTURE_HOME, CaptureRedirect(), firstUrl()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 653 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08307692307692308 - nodes in this community are weakly interconnected._
- **Why does `pipelineProblems()` connect `pipeline-run.ts` to `PipelineEditor.tsx`, `routes/api.ts`, `Pipelines`, `src/skills.ts`, `config.ts`, `PipelineSwitcher.tsx`, `pipeline.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0597567424643046 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.047619047619047616 - nodes in this community are weakly interconnected._
- **Should `StepSkills.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13666666666666666 - nodes in this community are weakly interconnected._