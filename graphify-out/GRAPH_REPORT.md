# Graph Report - postline  (2026-12-16)

## Corpus Check
- 302 files · ~388,306 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 65 file(s) not represented in the graph (top: .css 60, .example 2, .jsonc 2)

## Summary
- 2299 nodes · 7074 edges · 106 communities (87 shown, 19 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 99 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `da5defc8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/wallpaper.ts
- theme.ts
- src/capture.ts
- web/package.json
- routes/chat.ts
- routes/api.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- Make.tsx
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
- RunStage.tsx
- lib/media.ts
- react
- ClaudeChat.tsx
- routine-client.ts
- RecipePicker.tsx
- shared/test/pipeline.test.ts
- Architecture
- postline-runner.mjs
- usage.ts
- pipeline.ts
- pipeline-run.ts
- setup.mjs
- library.test.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- nav.ts
- Driving Postline from your own agent (MCP)
- README.md
- library.mjs
- Every day
- Pipelines
- topups.test.ts
- Commands
- manual-posts.test.ts
- Making Claude work your way
- chat.test.ts
- web/tsconfig.json
- 7. Optional extras
- routes/oauth.ts
- call
- deploy-live.mjs
- api/tsconfig.json
- reportInventory
- Postline runner
- lib/api.ts
- shared/tsconfig.json
- Postline
- Ponytail
- PlatformPreview.tsx
- legs.test.ts
- create.md
- rescore.md
- session-start.sh
- setup.ts
- Stage
- Scheduler
- ApiError
- oauth.test.ts
- Credits
- agent.ts
- shared/src/index.ts
- 2026-12-04
- src/skills.ts
- Settings.tsx
- Pipeline
- scheduler/index.ts
- Button
- db/metrics.ts
- Library.tsx
- MediaSection.tsx
- WallpaperPicker.tsx
- keepOldLook
- api/test/pipeline.test.ts
- RunLog.tsx
- Where posts go
- 0023_chat.sql
- ref_vitest
- weekly.md
- AngleDial
- 0022_wallpaper.sql

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 130 edges
2. `Button` - 103 edges
3. `react` - 70 edges
4. `ApiError` - 67 edges
5. `toast()` - 59 edges
6. `call()` - 50 edges
7. `useOverlayParam()` - 47 edges
8. `PipelineEditor()` - 45 edges
9. `Sk()` - 45 edges
10. `useProject()` - 41 edges

## Surprising Connections (you probably didn't know these)
- `Milestone 1: scaffold (2026-12-04)` --references--> `transition()`  [INFERRED]
  CHANGELOG.md → apps/api/src/db/posts.ts
- `The post lifecycle` --references--> `transition()`  [INFERRED]
  docs/ARCHITECTURE.md → apps/api/src/db/posts.ts
- `Pipelines` --references--> `transition()`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/db/posts.ts
- `Scheduler adapters (`apps/api/src/scheduler/`)` --references--> `createPost()`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/db/posts.ts
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts

## Import Cycles
- None detected.

## Communities (106 total, 19 thin omitted)

### Community 0 - "lib/wallpaper.ts"
Cohesion: 0.33
Nodes (5): dominantHue(), hueOf(), prepareWallpaper(), WALLPAPER_MAX_CHARS, WALLPAPER_MAX_SIDE

### Community 1 - "theme.ts"
Cohesion: 0.11
Nodes (28): Accent, angleVars(), appearanceAttrs(), applyAppearance(), BuiltInWallpaper, clamp(), darkQuery(), DEFAULT_APPEARANCE (+20 more)

### Community 2 - "src/capture.ts"
Cohesion: 0.10
Nodes (23): NewNote, NoteRow, CAPTURE_HOME, CaptureRedirect(), CaptureInput, Note, Ctor(), Recognition (+15 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (39): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+31 more)

### Community 4 - "routes/chat.ts"
Cohesion: 0.11
Nodes (32): createChatToken(), newAgentSecret(), CHAT_SHOW_MS, CHAT_WAIT_MS, ChatActionKind, ChatActionRow, ChatJobRow, ChatStatus (+24 more)

### Community 5 - "routes/api.ts"
Cohesion: 0.07
Nodes (38): itemsForPost(), addNote(), claimEnrichment(), getNote(), listNotes(), notePhoto(), notesForPost(), NoteStatus (+30 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.08
Nodes (49): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HandoffField() (+41 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.17
Nodes (27): RequestChangesSheet(), LIMITS, NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), ScriptPreview(), spokenSeconds() (+19 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (49): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+41 more)

### Community 9 - "Make.tsx"
Cohesion: 0.06
Nodes (66): AgentLine(), AgentNode, EditOnComputer(), NEED_ICON, PhoneHome(), weekday(), PhoneRecipes(), RecipeCard() (+58 more)

### Community 10 - "config.ts"
Cohesion: 0.07
Nodes (46): insertMetrics(), EDIT_COLUMNS, listPosts(), postDetail(), PostEdit, postsInScheduler(), scheduledPerChannel(), Sendable (+38 more)

### Community 11 - "server.ts"
Cohesion: 0.08
Nodes (32): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+24 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "ui/index.ts"
Cohesion: 0.13
Nodes (26): ChatComposer(), ButtonProps, IconButtonProps, Kbd(), TextAreaProps, TextInputProps, Icon(), IconName (+18 more)

### Community 14 - "Shell.tsx"
Cohesion: 0.19
Nodes (25): AgentIsland(), SHORT, WHAT, CaptureForm(), CaptureSheet(), useCapture(), CaptureButton(), ClaudeChat() (+17 more)

### Community 15 - "Postline features"
Cohesion: 0.14
Nodes (14): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+6 more)

### Community 16 - "package.json"
Cohesion: 0.06
Nodes (32): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+24 more)

### Community 17 - "routes/library.ts"
Cohesion: 0.06
Nodes (58): addRoot(), claimScan(), countRoots(), deleteItem(), getItem(), getRoot(), knownKeys(), LibraryItemDetail (+50 more)

### Community 18 - "views.ts"
Cohesion: 0.08
Nodes (35): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+27 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (32): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+24 more)

### Community 20 - "RunStage.tsx"
Cohesion: 0.05
Nodes (64): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+56 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+46 more)

### Community 22 - "react"
Cohesion: 0.08
Nodes (38): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+30 more)

### Community 23 - "ClaudeChat.tsx"
Cohesion: 0.13
Nodes (26): AskBar(), ActionCard(), Actions(), Meta(), RULE_KEY, RunCard(), ChatPanel(), EXAMPLES (+18 more)

### Community 24 - "routine-client.ts"
Cohesion: 0.14
Nodes (11): ownerOnly(), K, credentials(), FireResult, ROUTINE_FIRES_PER_HOUR, RoutineClient, Changelog, Milestone 1: scaffold (2026-12-04) (+3 more)

### Community 25 - "RecipePicker.tsx"
Cohesion: 0.31
Nodes (8): TemplatesSheet(), OUTPUT_ICON, RecipePicker(), SOON, Template, templateMakes(), templateNeeds(), TEMPLATES

### Community 26 - "shared/test/pipeline.test.ts"
Cohesion: 0.21
Nodes (14): useWebPipelines(), isDue(), localSlot(), NEEDS_WEB, newPipelineId(), pipelineSetSchema, pipelineWarnings(), runToolset (+6 more)

### Community 27 - "Architecture"
Cohesion: 0.09
Nodes (18): MediaStore, runs(), A research run, end to end, Architecture, Data, MCP server, Media storage, Pieces (+10 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.13
Nodes (32): ACTIVITY, activityOf(), API, ask(), BUILTIN, catalogue(), chatAnswer(), chatArgs() (+24 more)

### Community 29 - "usage.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 30 - "pipeline.ts"
Cohesion: 0.07
Nodes (38): BriefEditor(), StepTools(), TOOL_ICON, WorkspaceConfig, Need, NEED_TEXT, OutputInfo, OUTPUTS (+30 more)

### Community 31 - "pipeline-run.ts"
Cohesion: 0.16
Nodes (24): Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), compileLegs(), compilePlan() (+16 more)

### Community 32 - "setup.mjs"
Cohesion: 0.23
Nodes (10): API, ask(), here, installCommand(), main(), packageManager(), run(), SKIP_WHISPER (+2 more)

### Community 33 - "library.test.ts"
Cohesion: 0.18
Nodes (10): scheduled(), body(), Item, json(), Root, routine(), needs(), Who can call what (+2 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "nav.ts"
Cohesion: 0.22
Nodes (10): MOVED, NAV, navGroups(), newPath(), Part, Phase, PHASES, go() (+2 more)

### Community 38 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.20
Nodes (10): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+2 more)

### Community 40 - "library.mjs"
Cohesion: 0.17
Nodes (19): BATCH, expandHome(), fileKey(), frame(), hasCommand(), kindOf(), parseDescriptions(), parseProbe() (+11 more)

### Community 41 - "Every day"
Cohesion: 0.17
Nodes (12): Claude chat, Every day, Home, Library, Plan: Board, Plan: Calendar, Project switcher, Quick capture (+4 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (11): Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates, Tools (+3 more)

### Community 43 - "topups.test.ts"
Cohesion: 0.22
Nodes (8): daysCovered(), covered(), local, NOW, off, reels, text, writePipelines()

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 46 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Ideas, Making Claude work your way, Recipes, Recipes: Live, Settings: Project, Skills, Slop check (+3 more)

### Community 47 - "chat.test.ts"
Cohesion: 0.39
Nodes (8): ask(), asRunner(), asToken(), chat(), claim(), Job, json(), tool()

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "7. Optional extras"
Cohesion: 0.29
Nodes (7): 7. Optional extras, Capture from your phone, Catalogue your own footage (Library), Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 50 - "routes/oauth.ts"
Cohesion: 0.08
Nodes (32): AGENT_TOKEN_PREFIX, AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients() (+24 more)

### Community 51 - "call"
Cohesion: 0.15
Nodes (17): capture(), claim(), json(), Note, call(), addNote(), json(), list() (+9 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.13
Nodes (9): norm(), verdict(), ALLOWED, bad, walk(), approvedFile, blocked, listing (+1 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "reportInventory"
Cohesion: 0.29
Nodes (8): findSkills(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn(), checkTools()

### Community 56 - "Postline runner"
Cohesion: 0.20
Nodes (9): Cataloguing your footage (Library), Keep it running (optional, macOS), One-time setup, Postline runner, Reading captured links, Run it, The Claude chat, The run log (+1 more)

### Community 57 - "lib/api.ts"
Cohesion: 0.05
Nodes (78): AiFields(), AiForm(), ENGINE_NAME, KINDS, listText(), OPTIONS, Props, RunnerNote() (+70 more)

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
Nodes (42): checksFor(), ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram() (+34 more)

### Community 62 - "legs.test.ts"
Cohesion: 0.10
Nodes (17): startRun(), publicSettings(), putSetting(), SettingRow, Complete, WS, local, postedWithNumbers() (+9 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "setup.ts"
Cohesion: 0.10
Nodes (29): accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+21 more)

### Community 74 - "Stage"
Cohesion: 0.13
Nodes (19): NewPost, PostListQuery, PostRow, TransitionInput, Post, PostEvent, Output, Actor (+11 more)

### Community 75 - "Scheduler"
Cohesion: 0.17
Nodes (9): Scheduler, Scheduler adapters, AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility (+1 more)

### Community 76 - "ApiError"
Cohesion: 0.08
Nodes (55): addChatAction(), addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable() (+47 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "agent.ts"
Cohesion: 0.07
Nodes (53): activeRunOf(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+45 more)

### Community 80 - "shared/src/index.ts"
Cohesion: 0.18
Nodes (9): MediaJson, PNG, usage(), addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult (+1 more)

### Community 81 - "2026-12-04"
Cohesion: 0.12
Nodes (14): bufferMetrics(), 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+6 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.08
Nodes (30): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), skillLookup() (+22 more)

### Community 83 - "Settings.tsx"
Cohesion: 0.13
Nodes (22): AccentPicker(), MiniApp(), SceneTiles(), Slider(), StyleCards(), Swatch, ACCENTS, GRADIENTS (+14 more)

### Community 84 - "Pipeline"
Cohesion: 0.27
Nodes (9): PipelineVersion, dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), Pipeline, STEP_INFO (+1 more)

### Community 85 - "scheduler/index.ts"
Cohesion: 0.14
Nodes (13): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+5 more)

### Community 86 - "Button"
Cohesion: 0.08
Nodes (65): EditForm(), LibraryDrawer(), Patch, resolution(), STATUS_ICON, Composer(), enrichmentOf(), FILTERS (+57 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.17
Nodes (20): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+12 more)

### Community 91 - "Library.tsx"
Cohesion: 0.22
Nodes (15): ClipGridSkeleton(), ClipTile(), AddFolderSheet(), ago(), LibraryFolders(), MissingTools(), scanState(), LibraryOverview (+7 more)

### Community 92 - "MediaSection.tsx"
Cohesion: 0.48
Nodes (6): SettingGroup(), UsageMeter(), fmtBytes(), fmtCount(), KEY, MediaSection()

### Community 93 - "WallpaperPicker.tsx"
Cohesion: 0.27
Nodes (9): themeItems(), WallpaperTiles(), WallTile, WallpaperPicker(), Appearance, setAppearance(), Wallpaper, WALLPAPERS (+1 more)

### Community 94 - "keepOldLook"
Cohesion: 0.25
Nodes (6): hasSavedAppearance(), keepOldLook(), Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

### Community 95 - "api/test/pipeline.test.ts"
Cohesion: 0.17
Nodes (9): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History (+1 more)

### Community 97 - "RunLog.tsx"
Cohesion: 0.18
Nodes (19): RetryRun(), Leg, RunLegs, STATE, RunPanel(), Drawer(), Frame(), FullView() (+11 more)

### Community 98 - "Where posts go"
Cohesion: 0.33
Nodes (6): Images and video, Learn, Scheduler outbox, Unschedule, Weekly learnings, Where posts go

### Community 99 - "0023_chat.sql"
Cohesion: 0.60
Nodes (4): chat_actions, chat_jobs, idx_chat_actions_job, idx_chat_jobs_ws

### Community 101 - "ref_vitest"
Cohesion: 0.11
Nodes (12): createScheduledRun(), asRoutine(), rules, NWT, seedPost(), asAgent(), rpc(), tool() (+4 more)

### Community 102 - "weekly.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 687 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `setup.mjs`, `library.test.ts`, `api/test/pipeline.test.ts`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1103448275862069 - nodes in this community are weakly interconnected._
- **Why does `main()` connect `setup.mjs` to `Pipelines`, `reportInventory`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `src/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09852216748768473 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `theme.ts`, `src/capture.ts`, `web/package.json`, `PipelineEditor.tsx`, `PostDrawer.tsx`, `Make.tsx`, `ui/index.ts`, `Shell.tsx`, `RunStage.tsx`, `ClaudeChat.tsx`, `pipeline.ts`, `lib/api.ts`, `PlatformPreview.tsx`, `Settings.tsx`, `Button`, `Library.tsx`, `WallpaperPicker.tsx`, `RunLog.tsx`, `AngleDial`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.047619047619047616 - nodes in this community are weakly interconnected._