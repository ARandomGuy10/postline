# Graph Report - postline  (2026-12-16)

## Corpus Check
- 291 files · ~367,217 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 64 file(s) not represented in the graph (top: .css 59, .example 2, .jsonc 2)

## Summary
- 2205 nodes · 6702 edges · 107 communities (87 shown, 20 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 96 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c3ef74c7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- WallpaperPicker.tsx
- theme.ts
- src/capture.ts
- web/package.json
- lib/api.ts
- routes/api.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- Make.tsx
- ApiError
- server.ts
- api/package.json
- ui/index.ts
- main.tsx
- Postline features
- package.json
- routes/library.ts
- access.ts
- cron.ts
- runView.ts
- lib/media.ts
- react
- RunStage.tsx
- outbox.ts
- PipelineSwitcher.tsx
- dependencies
- MediaStore
- postline-runner.mjs
- usage.ts
- pipeline.ts
- pipeline-run.ts
- setup.mjs
- runner-offline.test.ts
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
- Button
- shared/tsconfig.json
- Postline
- Ponytail
- PlatformPreview.tsx
- legs.test.ts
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
- Settings.tsx
- Pipeline
- scheduler/index.ts
- NotesPanel.tsx
- db/metrics.ts
- Library.tsx
- shared/src/index.ts
- appearanceAttrs
- keepOldLook
- api/test/pipeline.test.ts
- RunLog.tsx
- devDependencies
- run-events.test.ts
- tools.ts
- ref_vitest
- weekly.md
- AngleDial
- scripts
- 0022_wallpaper.sql

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 119 edges
2. `Button` - 97 edges
3. `react` - 66 edges
4. `ApiError` - 64 edges
5. `toast()` - 54 edges
6. `call()` - 46 edges
7. `PipelineEditor()` - 45 edges
8. `Sk()` - 43 edges
9. `useOverlayParam()` - 40 edges
10. `FoldRow()` - 39 edges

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

## Communities (107 total, 20 thin omitted)

### Community 0 - "WallpaperPicker.tsx"
Cohesion: 0.18
Nodes (11): WallpaperTiles(), WallTile, WallpaperPicker(), Appearance, Wallpaper, WALLPAPERS, dominantHue(), hueOf() (+3 more)

### Community 1 - "theme.ts"
Cohesion: 0.13
Nodes (22): themeItems(), Accent, applyAppearance(), BuiltInWallpaper, clamp(), darkQuery(), get(), Gradient (+14 more)

### Community 2 - "src/capture.ts"
Cohesion: 0.10
Nodes (23): NewNote, NoteRow, CAPTURE_HOME, CaptureRedirect(), CaptureInput, Note, Ctor(), Recognition (+15 more)

### Community 3 - "web/package.json"
Cohesion: 0.10
Nodes (17): @postline/shared, vitest, name, private, type, version, manifest, APP_NAME (+9 more)

### Community 4 - "lib/api.ts"
Cohesion: 0.07
Nodes (40): AddSkillSheet(), SkillRow(), SkillSheet(), StepSkills(), ChannelMatcher(), label(), Row(), Select() (+32 more)

### Community 5 - "routes/api.ts"
Cohesion: 0.08
Nodes (33): itemsForPost(), listPostMedia(), addNote(), claimEnrichment(), deleteNote(), getNote(), listNotes(), markNotesUsed() (+25 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.08
Nodes (49): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), BriefEditor(), DAY (+41 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.15
Nodes (30): ASKS, Form(), QuickChange, QuickChangeSheet(), RequestChangesSheet(), TextField(), Chip(), NeedsMedia() (+22 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (49): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+41 more)

### Community 9 - "Make.tsx"
Cohesion: 0.05
Nodes (78): AgentIsland(), SHORT, WHAT, AgentLine(), AgentNode, EditOnComputer(), NEED_ICON, PhoneHome() (+70 more)

### Community 10 - "ApiError"
Cohesion: 0.07
Nodes (41): ownerOnly(), RunRow, deleteSetting(), getSetting(), settingsFor(), completeFor(), AI_ENGINES, AiEngine (+33 more)

### Community 11 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 12 - "api/package.json"
Cohesion: 0.07
Nodes (29): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+21 more)

### Community 13 - "ui/index.ts"
Cohesion: 0.09
Nodes (40): LibrarySheet(), INFO, PartsPicker(), ButtonProps, IconButton, IconButtonProps, SearchBox(), TextAreaProps (+32 more)

### Community 14 - "main.tsx"
Cohesion: 0.09
Nodes (40): CaptureForm(), CaptureSheet(), useCapture(), CaptureButton(), BLURB, PhoneTabs(), Overlays(), ProjectSwitcher() (+32 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (42): Add a post you wrote, Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day, Getting started (+34 more)

### Community 16 - "package.json"
Cohesion: 0.06
Nodes (32): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+24 more)

### Community 17 - "routes/library.ts"
Cohesion: 0.06
Nodes (60): addRoot(), claimScan(), countRoots(), deleteItem(), getItem(), getRoot(), knownKeys(), LibraryItemDetail (+52 more)

### Community 18 - "access.ts"
Cohesion: 0.09
Nodes (29): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+21 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (32): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+24 more)

### Community 20 - "runView.ts"
Cohesion: 0.12
Nodes (22): ICON, RunPanel(), RunEvent, RunPost, buildRail(), classify(), clip(), COARSE (+14 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "react"
Cohesion: 0.15
Nodes (25): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+17 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.16
Nodes (19): Frame, Geo, Pointer, stageGeo(), Pal, RGB, CREATE, KIND_ICON (+11 more)

### Community 24 - "outbox.ts"
Cohesion: 0.13
Nodes (18): insertMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), workspacesWith(), queueLimitFor() (+10 more)

### Community 25 - "PipelineSwitcher.tsx"
Cohesion: 0.12
Nodes (26): TemplatesSheet(), DAY, NewPipelineSheet(), PipelineSwitcher(), Start, makesText(), OUTPUT_ICON, RecipePicker() (+18 more)

### Community 26 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+3 more)

### Community 27 - "MediaStore"
Cohesion: 0.17
Nodes (8): MediaStore, SetupGate(), Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.11
Nodes (33): API, ask(), BUILTIN, catalogue(), claudeArgs(), cleanEnrichment(), clip(), enrich() (+25 more)

### Community 29 - "usage.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 30 - "pipeline.ts"
Cohesion: 0.09
Nodes (38): BELOW, defaultStepBrief(), draftFormats(), emptySteps(), FRESH, HOOKS, isDue(), isTimeZone() (+30 more)

### Community 31 - "pipeline-run.ts"
Cohesion: 0.15
Nodes (26): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), compileLegs() (+18 more)

### Community 32 - "setup.mjs"
Cohesion: 0.30
Nodes (10): hasCommand(), ask(), checkTools(), here, installCommand(), main(), packageManager(), run() (+2 more)

### Community 33 - "runner-offline.test.ts"
Cohesion: 0.11
Nodes (16): scheduled(), body(), Item, json(), Root, routine(), local, MONDAY_0830_AMS (+8 more)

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
Cohesion: 0.18
Nodes (18): clamp(), hex(), mix(), readPalette(), toRgb(), WHITE, createReactor(), SPIN (+10 more)

### Community 38 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 40 - "library.mjs"
Cohesion: 0.18
Nodes (18): BATCH, expandHome(), fileKey(), frame(), kindOf(), parseDescriptions(), parseProbe(), parseWhisper() (+10 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): runs(), A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard (+2 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "topups.test.ts"
Cohesion: 0.16
Nodes (11): daysCovered(), asAgent(), rpc(), tool(), covered(), local, NOW, off (+3 more)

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
Cohesion: 0.09
Nodes (24): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+16 more)

### Community 51 - "call"
Cohesion: 0.16
Nodes (16): capture(), claim(), json(), Note, call(), addNote(), json(), list() (+8 more)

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

### Community 57 - "Button"
Cohesion: 0.08
Nodes (63): factLines(), ProjectSettings(), Section(), SECTIONS, AccountsEditor(), AiFields(), AiForm(), ENGINE_NAME (+55 more)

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
Cohesion: 0.06
Nodes (47): checksFor(), ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram() (+39 more)

### Community 62 - "legs.test.ts"
Cohesion: 0.10
Nodes (18): startRun(), publicSettings(), putSetting(), SettingRow, Complete, NWT, WS, local (+10 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "setup.ts"
Cohesion: 0.08
Nodes (37): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), accountPlatform(), AccountRow (+29 more)

### Community 74 - "posts.ts"
Cohesion: 0.11
Nodes (23): approvedNeedingMedia(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow (+15 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "agent.ts"
Cohesion: 0.07
Nodes (54): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+46 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "runs.ts"
Cohesion: 0.10
Nodes (40): activeRunOf(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+32 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "2026-12-04"
Cohesion: 0.12
Nodes (14): bufferMetrics(), 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+6 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.09
Nodes (29): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+21 more)

### Community 83 - "Settings.tsx"
Cohesion: 0.13
Nodes (22): AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Slider(), StyleCards(), Swatch, ACCENTS (+14 more)

### Community 84 - "Pipeline"
Cohesion: 0.27
Nodes (9): PipelineVersion, dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), Pipeline, STEP_INFO (+1 more)

### Community 85 - "scheduler/index.ts"
Cohesion: 0.14
Nodes (13): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+5 more)

### Community 86 - "NotesPanel.tsx"
Cohesion: 0.19
Nodes (16): enrichmentOf(), FILTERS, fmtCount(), LinkFacts(), linkTitle(), NoteRow(), NotesPanel(), SOURCE (+8 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.18
Nodes (19): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+11 more)

### Community 91 - "Library.tsx"
Cohesion: 0.13
Nodes (28): ClipGridSkeleton(), ClipTile(), EditForm(), LibraryDrawer(), Patch, resolution(), STATUS_ICON, AddFolderSheet() (+20 more)

### Community 92 - "shared/src/index.ts"
Cohesion: 0.20
Nodes (10): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), json(), runWith(), seedOtherWorkspace(), ulid() (+2 more)

### Community 93 - "appearanceAttrs"
Cohesion: 0.28
Nodes (8): angleVars(), appearanceAttrs(), DEFAULT_APPEARANCE, normAngle(), resolveTheme(), wallpaperOf(), wallpaperUrl(), wallName()

### Community 94 - "keepOldLook"
Cohesion: 0.29
Nodes (5): hasSavedAppearance(), keepOldLook(), Code graph (graphify) and ponytail, Layout, UI rules (check every screen before showing it)

### Community 95 - "api/test/pipeline.test.ts"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 97 - "RunLog.tsx"
Cohesion: 0.20
Nodes (16): RetryRun(), Leg, RunLegs, STATE, FullView(), Run, useRetryRun(), useRun() (+8 more)

### Community 98 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @types/react, @types/react-dom, vite, @vitejs/plugin-react, vitest

### Community 99 - "run-events.test.ts"
Cohesion: 0.40
Nodes (4): createScheduledRun(), MAX_RUN_EVENTS, at, post()

### Community 100 - "tools.ts"
Cohesion: 0.20
Nodes (8): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, PLATFORMS

### Community 101 - "ref_vitest"
Cohesion: 0.15
Nodes (6): asRoutine(), rules, seedPost(), MediaJson, PNG, usage()

### Community 102 - "weekly.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 105 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, preview, test, typecheck

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 669 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `setup.mjs`, `runner-offline.test.ts`, `api/test/pipeline.test.ts`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12648221343873517 - nodes in this community are weakly interconnected._
- **Why does `main()` connect `setup.mjs` to `Pipelines`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `src/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09852216748768473 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `WallpaperPicker.tsx`, `theme.ts`, `src/capture.ts`, `web/package.json`, `lib/api.ts`, `PipelineEditor.tsx`, `PostDrawer.tsx`, `Make.tsx`, `ui/index.ts`, `main.tsx`, `runView.ts`, `RunStage.tsx`, `PipelineSwitcher.tsx`, `Button`, `PlatformPreview.tsx`, `Settings.tsx`, `NotesPanel.tsx`, `Library.tsx`, `RunLog.tsx`, `AngleDial`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10476190476190476 - nodes in this community are weakly interconnected._