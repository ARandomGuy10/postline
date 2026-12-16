# Graph Report - postline  (2026-12-16)

## Corpus Check
- 306 files · ~408,846 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 66 file(s) not represented in the graph (top: .css 61, .example 2, .jsonc 2)

## Summary
- 2325 nodes · 7154 edges · 119 communities (98 shown, 21 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 99 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `36e9c2b0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/wallpaper.ts
- theme.ts
- src/capture.ts
- web/package.json
- lib/api.ts
- routes/api.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- Make.tsx
- config.ts
- rules.ts
- api/package.json
- ClaudeChat.tsx
- queries.ts
- Postline features
- package.json
- routes/library.ts
- access.ts
- cron.ts
- RunStage.tsx
- lib/media.ts
- toast
- setup.ts
- outbox.ts
- routes/chat.ts
- shared/test/pipeline.test.ts
- runView.ts
- postline-runner.mjs
- usage.ts
- pipeline.ts
- main.tsx
- setup.mjs
- library.test.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- PipelineSwitcher.tsx
- Driving Postline from your own agent (MCP)
- README.md
- library.mjs
- MediaStore
- Pipelines
- Stage
- Commands
- manual-posts.test.ts
- nav.ts
- sphere.ts
- web/tsconfig.json
- 7. Optional extras
- routes/oauth.ts
- call
- deploy-live.mjs
- api/tsconfig.json
- ui/index.ts
- Postline runner
- Button
- shared/tsconfig.json
- Postline
- Ponytail
- PlatformPreview.tsx
- shared/src/index.ts
- create.md
- rescore.md
- session-start.sh
- topups.test.ts
- api/test/pipeline.test.ts
- Backlog
- ApiError
- oauth.test.ts
- Credits
- agent.ts
- coverage.ts
- 2026-12-04
- src/skills.ts
- Settings.tsx
- Pipeline
- scheduler/index.ts
- react
- db/metrics.ts
- StepSkills.tsx
- chat.test.ts
- AppearanceTab
- keepOldLook
- api/test/skills.test.ts
- RunLog.tsx
- createSymbiote
- Making Claude work your way
- Engine
- reportInventory
- weekly.md
- dependencies
- Architecture
- Every day
- PostizScheduler
- 0023_chat.sql
- 0022_wallpaper.sql
- WallpaperPicker.tsx
- APP_NAME
- devDependencies
- Where posts go
- scripts
- media.test.ts
- CaptureRedirect.tsx
- apply-migrations.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 130 edges
2. `Button` - 103 edges
3. `react` - 72 edges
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
- `Next up` --references--> `Scheduler`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/scheduler/types.ts
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts

## Import Cycles
- None detected.

## Communities (119 total, 21 thin omitted)

### Community 0 - "lib/wallpaper.ts"
Cohesion: 0.33
Nodes (5): dominantHue(), hueOf(), prepareWallpaper(), WALLPAPER_MAX_CHARS, WALLPAPER_MAX_SIDE

### Community 1 - "theme.ts"
Cohesion: 0.11
Nodes (25): Accent, applyAppearance(), BuiltInWallpaper, clamp(), darkQuery(), DRAWN_WALLPAPERS, get(), Gradient (+17 more)

### Community 2 - "src/capture.ts"
Cohesion: 0.11
Nodes (19): NewNote, NoteRow, CaptureInput, Note, Ctor(), Recognition, RecognitionCtor, SpeechResultList (+11 more)

### Community 3 - "web/package.json"
Cohesion: 0.13
Nodes (14): @postline/shared, vitest, name, private, type, version, @fontsource-variable/geist, @fontsource-variable/instrument-sans (+6 more)

### Community 4 - "lib/api.ts"
Cohesion: 0.09
Nodes (24): Activity, ActivityRun, AgentToken, ApiError, ChatRunner, ChatStatus, ConnectRequest, Learning (+16 more)

### Community 5 - "routes/api.ts"
Cohesion: 0.06
Nodes (42): itemsForPost(), claimEnrichment(), freshNotes(), getNote(), listNotes(), notePhoto(), notesForPost(), NoteStatus (+34 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (37): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+29 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.17
Nodes (28): RequestChangesSheet(), SkLines(), LIMITS, NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), ScriptPreview() (+20 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (49): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+41 more)

### Community 9 - "Make.tsx"
Cohesion: 0.05
Nodes (73): AgentLine(), AgentNode, DoingWell(), reachOf(), Standout, standouts(), FORMAT_LABEL, kindLabel() (+65 more)

### Community 10 - "config.ts"
Cohesion: 0.06
Nodes (45): approvedNeedingMedia(), runnerQueue, RunRow, deleteSetting(), getSetting(), settingsFor(), AI_ENGINES, AiEngine (+37 more)

### Community 11 - "rules.ts"
Cohesion: 0.11
Nodes (24): checksFor(), currenciesIn(), guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME, postChecks, RuleCheckResult (+16 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "ClaudeChat.tsx"
Cohesion: 0.13
Nodes (26): AskBar(), ActionCard(), Actions(), Meta(), RULE_KEY, RunCard(), ChatComposer(), ChatPanel() (+18 more)

### Community 14 - "queries.ts"
Cohesion: 0.17
Nodes (30): AgentIsland(), SHORT, WHAT, CaptureForm(), CaptureSheet(), useCapture(), CaptureButton(), ClaudeChat() (+22 more)

### Community 15 - "Postline features"
Cohesion: 0.14
Nodes (14): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+6 more)

### Community 16 - "package.json"
Cohesion: 0.06
Nodes (32): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+24 more)

### Community 17 - "routes/library.ts"
Cohesion: 0.06
Nodes (58): addRoot(), claimScan(), countRoots(), deleteItem(), getItem(), getRoot(), knownKeys(), LibraryItemDetail (+50 more)

### Community 18 - "access.ts"
Cohesion: 0.05
Nodes (57): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), ownerOnly(), requireActor(), resolveActor() (+49 more)

### Community 19 - "cron.ts"
Cohesion: 0.11
Nodes (28): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+20 more)

### Community 20 - "RunStage.tsx"
Cohesion: 0.18
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+46 more)

### Community 22 - "toast"
Cohesion: 0.08
Nodes (50): ClipTile(), EditForm(), LibraryDrawer(), Patch, resolution(), STATUS_ICON, ago(), LibraryFolders() (+42 more)

### Community 23 - "setup.ts"
Cohesion: 0.10
Nodes (30): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), addChatAction(), accountExists(), AccountRow, archiveProject() (+22 more)

### Community 24 - "outbox.ts"
Cohesion: 0.13
Nodes (20): insertMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), workspacesWith(), queueLimitFor() (+12 more)

### Community 25 - "routes/chat.ts"
Cohesion: 0.11
Nodes (30): createChatToken(), newAgentSecret(), CHAT_SHOW_MS, CHAT_WAIT_MS, ChatActionKind, ChatActionRow, ChatJobRow, ChatStatus (+22 more)

### Community 26 - "shared/test/pipeline.test.ts"
Cohesion: 0.20
Nodes (21): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), compileLegs() (+13 more)

### Community 27 - "runView.ts"
Cohesion: 0.14
Nodes (18): RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun(), host() (+10 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.13
Nodes (32): ACTIVITY, activityOf(), API, ask(), BUILTIN, catalogue(), chatAnswer(), chatArgs() (+24 more)

### Community 29 - "usage.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 30 - "pipeline.ts"
Cohesion: 0.08
Nodes (38): BELOW, defaultStepBrief(), FRESH, HOOKS, isClaudeStep(), JUDGE_TYPES, legacySchema, LegStep (+30 more)

### Community 31 - "main.tsx"
Cohesion: 0.21
Nodes (4): Wallpaper(), queryClient, router, Moved()

### Community 32 - "setup.mjs"
Cohesion: 0.23
Nodes (10): API, ask(), here, installCommand(), main(), packageManager(), run(), SKIP_WHISPER (+2 more)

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

### Community 37 - "PipelineSwitcher.tsx"
Cohesion: 0.12
Nodes (22): NewPost, TemplatesSheet(), DAY, Start, makesText(), OUTPUT_ICON, RecipePicker(), SOON (+14 more)

### Community 38 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 40 - "library.mjs"
Cohesion: 0.17
Nodes (19): BATCH, expandHome(), fileKey(), frame(), hasCommand(), kindOf(), parseDescriptions(), parseProbe() (+11 more)

### Community 41 - "MediaStore"
Cohesion: 0.15
Nodes (9): MediaStore, runs(), Data, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted) (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (11): Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates, Tools (+3 more)

### Community 43 - "Stage"
Cohesion: 0.17
Nodes (15): PostListQuery, TransitionInput, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, checkTransition(), nextStages() (+7 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 46 - "nav.ts"
Cohesion: 0.24
Nodes (9): MOVED, NAV, navGroups(), NavItem, newPath(), Part, Phase, PHASES (+1 more)

### Community 47 - "sphere.ts"
Cohesion: 0.16
Nodes (20): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+12 more)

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
Cohesion: 0.12
Nodes (18): MAX_RUN_EVENTS, asRoutine(), capture(), claim(), json(), Note, call(), savePipeline() (+10 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.13
Nodes (9): norm(), verdict(), ALLOWED, bad, walk(), approvedFile, blocked, listing (+1 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "ui/index.ts"
Cohesion: 0.08
Nodes (40): FORMAT_ICON, PostCard(), Leg, STATE, INFO, PartsPicker(), ButtonProps, IconButtonProps (+32 more)

### Community 56 - "Postline runner"
Cohesion: 0.20
Nodes (9): Cataloguing your footage (Library), Keep it running (optional, macOS), One-time setup, Postline runner, Reading captured links, Run it, The Claude chat, The run log (+1 more)

### Community 57 - "Button"
Cohesion: 0.07
Nodes (68): NotesStepBody(), Shared(), StepPanel(), AccountsEditor(), AiFields(), AiForm(), ENGINE_NAME, KINDS (+60 more)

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
Cohesion: 0.17
Nodes (19): ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram(), LinkedIn() (+11 more)

### Community 62 - "shared/src/index.ts"
Cohesion: 0.10
Nodes (18): startRun(), publicSettings(), putSetting(), SettingRow, Complete, NWT, seedPost(), WS (+10 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "topups.test.ts"
Cohesion: 0.21
Nodes (10): daysCovered(), covered(), local, NOW, off, reels, text, Shipped recently (+2 more)

### Community 74 - "api/test/pipeline.test.ts"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "ApiError"
Cohesion: 0.07
Nodes (63): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+55 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "agent.ts"
Cohesion: 0.07
Nodes (55): addNote(), accountInProject(), listProjects(), activeRunOf(), addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun() (+47 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "2026-12-04"
Cohesion: 0.15
Nodes (11): bufferMetrics(), 2026-12-04, 2026-12-11, Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform (+3 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.09
Nodes (29): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+21 more)

### Community 83 - "Settings.tsx"
Cohesion: 0.12
Nodes (19): tabPanelProps(), Tabs(), ACCENTS, GLASS_WALL_STYLES, GRADIENTS, MODES, PALETTES, RUN_VISUALS (+11 more)

### Community 84 - "Pipeline"
Cohesion: 0.27
Nodes (9): PipelineVersion, dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), Pipeline, STEP_INFO (+1 more)

### Community 85 - "scheduler/index.ts"
Cohesion: 0.18
Nodes (11): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+3 more)

### Community 86 - "react"
Cohesion: 0.10
Nodes (41): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+33 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.18
Nodes (19): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+11 more)

### Community 91 - "StepSkills.tsx"
Cohesion: 0.12
Nodes (30): BriefEditor(), HandoffField(), PasteSheet(), factLines(), ProjectSettings(), Section(), SECTIONS, AddSkillSheet() (+22 more)

### Community 92 - "chat.test.ts"
Cohesion: 0.39
Nodes (8): ask(), asRunner(), asToken(), chat(), claim(), Job, json(), tool()

### Community 93 - "AppearanceTab"
Cohesion: 0.17
Nodes (14): AngleDial(), snap(), Slider(), StyleCards(), angleVars(), appearanceAttrs(), DEFAULT_APPEARANCE, resolveTheme() (+6 more)

### Community 94 - "keepOldLook"
Cohesion: 0.29
Nodes (5): hasSavedAppearance(), keepOldLook(), Code graph (graphify) and ponytail, Layout, UI rules (check every screen before showing it)

### Community 95 - "api/test/skills.test.ts"
Cohesion: 0.23
Nodes (8): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, DEFAULT_PIPELINE

### Community 97 - "RunLog.tsx"
Cohesion: 0.19
Nodes (17): RetryRun(), RunLegs, ICON, RunPanel(), FullView(), Run, fmtTime(), useRetryRun() (+9 more)

### Community 98 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 99 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Ideas, Making Claude work your way, Recipes, Recipes: Live, Settings: Project, Skills, Slop check (+3 more)

### Community 101 - "reportInventory"
Cohesion: 0.29
Nodes (8): findSkills(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn(), checkTools()

### Community 102 - "weekly.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 104 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, @fontsource-variable/jetbrains-mono, lucide-react, @postline/shared, react (+4 more)

### Community 105 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Pieces, The big picture, The Claude chat, The dashboard, The post lifecycle (+1 more)

### Community 106 - "Every day"
Cohesion: 0.17
Nodes (12): Claude chat, Every day, Home, Library, Plan: Board, Plan: Calendar, Project switcher, Quick capture (+4 more)

### Community 108 - "0023_chat.sql"
Cohesion: 0.60
Nodes (4): chat_actions, chat_jobs, idx_chat_actions_job, idx_chat_jobs_ws

### Community 110 - "WallpaperPicker.tsx"
Cohesion: 0.38
Nodes (6): WallpaperPicker(), Appearance, setAppearance(), Wallpaper, WALLPAPERS, wallpaperUrl()

### Community 112 - "APP_NAME"
Cohesion: 0.33
Nodes (4): manifest, APP_NAME, vite, @vitejs/plugin-react

### Community 113 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @types/react, @types/react-dom, vite, @vitejs/plugin-react, vitest

### Community 114 - "Where posts go"
Cohesion: 0.33
Nodes (6): Images and video, Learn, Scheduler outbox, Unschedule, Weekly learnings, Where posts go

### Community 115 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, preview, test, typecheck

### Community 116 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

### Community 117 - "CaptureRedirect.tsx"
Cohesion: 0.67
Nodes (3): CAPTURE_HOME, CaptureRedirect(), firstUrl()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 694 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `setup.mjs`, `library.test.ts`, `api/test/pipeline.test.ts`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1076923076923077 - nodes in this community are weakly interconnected._
- **Why does `main()` connect `setup.mjs` to `Pipelines`, `reportInventory`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `src/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10869565217391304 - nodes in this community are weakly interconnected._
- **Why does `pipelineProblems()` connect `shared/test/pipeline.test.ts` to `PipelineSwitcher.tsx`, `routes/api.ts`, `PipelineEditor.tsx`, `Make.tsx`, `config.ts`, `Pipelines`, `src/skills.ts`, `pipeline.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._