# Graph Report - postline  (2026-12-16)

## Corpus Check
- 284 files · ~362,469 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 63 file(s) not represented in the graph (top: .css 58, .example 2, .jsonc 2)

## Summary
- 2177 nodes · 6492 edges · 110 communities (89 shown, 21 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 95 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `87ae4275`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shared/src/index.ts
- theme.ts
- notes.ts
- web/package.json
- main.tsx
- routes/api.ts
- PipelineEditor.tsx
- queries.ts
- 0001_init.sql
- format.ts
- config.ts
- server.ts
- api/package.json
- ui/index.ts
- Shell.tsx
- Postline features
- package.json
- routes/library.ts
- views.ts
- cron.ts
- runView.ts
- lib/media.ts
- Learn.tsx
- RunStage.tsx
- outbox.ts
- db/skills.ts
- dependencies
- Keeping hosted SaaS cheap
- postline-runner.mjs
- usage.ts
- pipeline.ts
- pipeline-run.ts
- setup.mjs
- library.test.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- sphere.ts
- Driving Postline from your own agent (MCP)
- README.md
- library.mjs
- Architecture
- Pipelines
- topups.test.ts
- Commands
- manual-posts.test.ts
- ref_node_fs
- Engine
- web/tsconfig.json
- 7. Optional extras
- routes/oauth.ts
- call
- deploy-live.mjs
- api/tsconfig.json
- createSymbiote
- Postline runner
- lib/api.ts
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
- 2026-12-04
- src/skills.ts
- Making Claude work your way
- Pipeline
- buffer.ts
- Every day
- db/metrics.ts
- toast
- nav.ts
- legs.test.ts
- APP_NAME
- api/test/pipeline.test.ts
- RunLog.tsx
- devDependencies
- db/oauth.ts
- tools.ts
- apply-migrations.ts
- weekly.md
- runner-offline.test.ts
- scripts
- CaptureRedirect.tsx
- Toast.tsx
- Where posts go
- 0022_wallpaper.sql

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 114 edges
2. `Button` - 88 edges
3. `ApiError` - 64 edges
4. `react` - 62 edges
5. `toast()` - 52 edges
6. `call()` - 46 edges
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

## Communities (110 total, 21 thin omitted)

### Community 0 - "shared/src/index.ts"
Cohesion: 0.18
Nodes (8): MediaJson, PNG, usage(), dominantHue(), hueOf(), prepareWallpaper(), WALLPAPER_MAX_CHARS, WALLPAPER_MAX_SIDE

### Community 1 - "theme.ts"
Cohesion: 0.06
Nodes (42): Accent, ACCENTS, angleVars(), appearanceAttrs(), applyAppearance(), BuiltInWallpaper, clamp(), darkQuery() (+34 more)

### Community 2 - "notes.ts"
Cohesion: 0.07
Nodes (33): addNote(), claimEnrichment(), deleteNote(), getNote(), listNotes(), markNotesUsed(), NewNote, notePhoto() (+25 more)

### Community 3 - "web/package.json"
Cohesion: 0.14
Nodes (13): @postline/shared, vitest, name, private, type, version, @floating-ui/react, @fontsource-variable/geist (+5 more)

### Community 4 - "main.tsx"
Cohesion: 0.21
Nodes (4): Wallpaper(), queryClient, router, Moved()

### Community 5 - "routes/api.ts"
Cohesion: 0.09
Nodes (25): listLearnings(), itemsForPost(), listPostMedia(), deleteWallpaper(), putWallpaper(), wallpaperData(), wallpaperInfo, captureBody (+17 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.07
Nodes (71): HistorySheet(), savedByLabel(), what(), fixed(), stepName(), BriefEditor(), DAY, HandoffField() (+63 more)

### Community 7 - "queries.ts"
Cohesion: 0.16
Nodes (28): RequestChangesSheet(), ProgressBar(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), ScriptPreview(), Post (+20 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (49): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+41 more)

### Community 9 - "format.ts"
Cohesion: 0.19
Nodes (14): SetupGate(), Option, compact, day, makeDay(), makeTime(), setDisplayTz(), time (+6 more)

### Community 10 - "config.ts"
Cohesion: 0.07
Nodes (45): ownerOnly(), deleteSetting(), getSetting(), publicSettings(), putSetting(), SettingRow, settingsFor(), completeFor() (+37 more)

### Community 11 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "ui/index.ts"
Cohesion: 0.08
Nodes (48): INFO, PartsPicker(), AngleDial(), snap(), ButtonProps, IconButtonProps, AccentPicker(), MiniApp() (+40 more)

### Community 14 - "Shell.tsx"
Cohesion: 0.16
Nodes (26): AgentIsland(), SHORT, WHAT, CaptureForm(), CaptureSheet(), useCapture(), CaptureButton(), Overlays() (+18 more)

### Community 15 - "Postline features"
Cohesion: 0.14
Nodes (14): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+6 more)

### Community 16 - "package.json"
Cohesion: 0.06
Nodes (32): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+24 more)

### Community 17 - "routes/library.ts"
Cohesion: 0.06
Nodes (59): addRoot(), claimScan(), countRoots(), deleteItem(), getItem(), getRoot(), knownKeys(), LibraryItemDetail (+51 more)

### Community 18 - "views.ts"
Cohesion: 0.07
Nodes (39): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+31 more)

### Community 19 - "cron.ts"
Cohesion: 0.12
Nodes (28): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+20 more)

### Community 20 - "runView.ts"
Cohesion: 0.12
Nodes (21): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+13 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (55): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+47 more)

### Community 22 - "Learn.tsx"
Cohesion: 0.08
Nodes (47): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+39 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.14
Nodes (29): clamp(), Frame, Geo, Pointer, stageGeo(), hex(), mix(), Pal (+21 more)

### Community 24 - "outbox.ts"
Cohesion: 0.16
Nodes (15): insertMetrics(), postsInScheduler(), scheduledPerChannel(), sendablePosts(), setSendError(), workspacesWith(), queueLimitFor(), METRICS_PER_HOUR (+7 more)

### Community 25 - "db/skills.ts"
Cohesion: 0.18
Nodes (16): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), skillLookup() (+8 more)

### Community 26 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+3 more)

### Community 27 - "Keeping hosted SaaS cheap"
Cohesion: 0.25
Nodes (7): runs(), Data, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.11
Nodes (33): API, ask(), BUILTIN, catalogue(), claudeArgs(), cleanEnrichment(), clip(), enrich() (+25 more)

### Community 29 - "usage.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 30 - "pipeline.ts"
Cohesion: 0.06
Nodes (48): WorkspaceConfig, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Scheduler adapters (`apps/api/src/scheduler/`), Need, NEED_TEXT, OutputInfo, outputSchema (+40 more)

### Community 31 - "pipeline-run.ts"
Cohesion: 0.13
Nodes (28): Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), compileLegs(), compilePlan() (+20 more)

### Community 32 - "setup.mjs"
Cohesion: 0.30
Nodes (10): hasCommand(), ask(), checkTools(), here, installCommand(), main(), packageManager(), run() (+2 more)

### Community 33 - "library.test.ts"
Cohesion: 0.18
Nodes (10): scheduled(), body(), Item, json(), Root, routine(), needs(), Commands (+2 more)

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
Cohesion: 0.27
Nodes (9): dot3(), DOTS, DR_DOT, nearDots(), OWNER, REGION, SRC_DOT, V3 (+1 more)

### Community 38 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 40 - "library.mjs"
Cohesion: 0.18
Nodes (18): BATCH, expandHome(), fileKey(), frame(), kindOf(), parseDescriptions(), parseProbe(), parseWhisper() (+10 more)

### Community 41 - "Architecture"
Cohesion: 0.13
Nodes (11): MediaStore, A research run, end to end, Architecture, MCP server, Media storage, Pieces, Scheduler adapters, The big picture (+3 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "topups.test.ts"
Cohesion: 0.21
Nodes (10): daysCovered(), covered(), local, NOW, off, reels, text, Shipped recently (+2 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "7. Optional extras"
Cohesion: 0.29
Nodes (7): 7. Optional extras, Capture from your phone, Catalogue your own footage (Library), Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 50 - "routes/oauth.ts"
Cohesion: 0.12
Nodes (10): AGENT_TOKEN_PREFIX, LOOPBACK, origin(), protectedResource(), registration, resourceUrl(), RFC-9728, RFC-7591 (+2 more)

### Community 51 - "call"
Cohesion: 0.15
Nodes (17): capture(), claim(), json(), Note, call(), addNote(), json(), list() (+9 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.17
Nodes (7): ALLOWED, bad, walk(), approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 56 - "Postline runner"
Cohesion: 0.22
Nodes (8): Cataloguing your footage (Library), Keep it running (optional, macOS), One-time setup, Postline runner, Reading captured links, Run it, The run log, What Claude can do

### Community 57 - "lib/api.ts"
Cohesion: 0.06
Nodes (85): EditForm(), factLines(), ProjectSettings(), Section(), SECTIONS, AccountsEditor(), AiFields(), AiForm() (+77 more)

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
Cohesion: 0.07
Nodes (45): checksFor(), ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram() (+37 more)

### Community 62 - "ref_vitest"
Cohesion: 0.10
Nodes (16): createPost(), createScheduledRun(), Complete, asRoutine(), NWT, seedPost(), WS, postedWithNumbers() (+8 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "setup.ts"
Cohesion: 0.09
Nodes (33): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), accountPlatform(), AccountRow (+25 more)

### Community 74 - "posts.ts"
Cohesion: 0.10
Nodes (27): EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow, Sendable (+19 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "agent.ts"
Cohesion: 0.07
Nodes (51): addLearnings(), LEARNING_MIN_POSTS, resultsTable(), markItemsUsed(), freshNotes(), editPost(), getPost(), setScore() (+43 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "runs.ts"
Cohesion: 0.10
Nodes (42): activeRunOf(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+34 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "2026-12-04"
Cohesion: 0.15
Nodes (11): bufferMetrics(), 2026-12-04, 2026-12-11, Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform (+3 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (15): fetchSkillText(), STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), parseSkillMd(), rawSkillUrl(), RUN_SKILLS_CHARS_MAX (+7 more)

### Community 83 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Ideas, Making Claude work your way, Recipes, Recipes: Live, Settings: Project, Skills, Slop check (+3 more)

### Community 84 - "Pipeline"
Cohesion: 0.13
Nodes (21): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), insertStep(), moveStep(), newId(), orderOk() (+13 more)

### Community 85 - "buffer.ts"
Cohesion: 0.14
Nodes (11): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), postizBase(), PostizScheduler (+3 more)

### Community 86 - "Every day"
Cohesion: 0.18
Nodes (11): Every day, Home, Library, Plan: Board, Plan: Calendar, Project switcher, Quick capture, Review (+3 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.17
Nodes (20): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+12 more)

### Community 91 - "toast"
Cohesion: 0.06
Nodes (74): AgentLine(), AgentNode, ClipGridSkeleton(), ClipTile(), LibraryDrawer(), Patch, resolution(), STATUS_ICON (+66 more)

### Community 92 - "nav.ts"
Cohesion: 0.24
Nodes (8): MOVED, NAV, NavItem, newPath(), Part, Phase, PHASES, go()

### Community 93 - "legs.test.ts"
Cohesion: 0.29
Nodes (6): agent(), Json, judge, savePipeline(), writeDraft(), Who can call what

### Community 94 - "APP_NAME"
Cohesion: 0.33
Nodes (4): manifest, APP_NAME, vite, @vitejs/plugin-react

### Community 95 - "api/test/pipeline.test.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+2 more)

### Community 97 - "RunLog.tsx"
Cohesion: 0.15
Nodes (23): RetryRun(), Leg, RunLegs, STATE, RunPanel(), Drawer(), Frame(), FullView() (+15 more)

### Community 98 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @types/react, @types/react-dom, vite, @vitejs/plugin-react, vitest

### Community 99 - "db/oauth.ts"
Cohesion: 0.17
Nodes (14): sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest(), getClient() (+6 more)

### Community 100 - "tools.ts"
Cohesion: 0.18
Nodes (9): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, FORMATS (+1 more)

### Community 102 - "weekly.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 104 - "runner-offline.test.ts"
Cohesion: 0.22
Nodes (7): RUNNER_GONE_MS, RUNNER_WAIT_MS, local, MONDAY_0830_AMS, Need, pipeline, withRoutine

### Community 105 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, preview, test, typecheck

### Community 106 - "CaptureRedirect.tsx"
Cohesion: 0.67
Nodes (3): CAPTURE_HOME, CaptureRedirect(), firstUrl()

### Community 108 - "Where posts go"
Cohesion: 0.33
Nodes (6): Images and video, Learn, Scheduler outbox, Unschedule, Weekly learnings, Where posts go

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 666 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `setup.mjs`, `library.test.ts`, `routes/api.ts`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0647342995169082 - nodes in this community are weakly interconnected._
- **Why does `main()` connect `setup.mjs` to `Pipelines`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07422402159244265 - nodes in this community are weakly interconnected._
- **Why does `pipelineProblems()` connect `pipeline-run.ts` to `routes/api.ts`, `PipelineEditor.tsx`, `Pipelines`, `views.ts`, `pipeline.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._