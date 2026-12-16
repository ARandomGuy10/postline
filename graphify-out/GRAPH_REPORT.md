# Graph Report - postline  (2026-12-16)

## Corpus Check
- 306 files · ~391,180 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 66 file(s) not represented in the graph (top: .css 61, .example 2, .jsonc 2)

## Summary
- 2320 nodes · 7144 edges · 113 communities (93 shown, 20 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 99 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8460a502`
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
- server.ts
- api/package.json
- Icon
- Shell.tsx
- Postline features
- package.json
- routes/library.ts
- views.ts
- cron.ts
- RunStage.tsx
- lib/media.ts
- Library.tsx
- ClaudeChat.tsx
- posts.ts
- routes/chat.ts
- shared/test/pipeline.test.ts
- runView.ts
- postline-runner.mjs
- usage.ts
- pipeline.ts
- Button
- setup.mjs
- library.test.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- db/skills.ts
- Driving Postline from your own agent (MCP)
- README.md
- library.mjs
- Architecture
- Pipelines
- Calendar.tsx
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
- topups.test.ts
- api/test/pipeline.test.ts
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
- ui/index.ts
- db/metrics.ts
- StepSkills.tsx
- chat.test.ts
- WallpaperPicker.tsx
- keepOldLook
- api/test/skills.test.ts
- RunLog.tsx
- createSymbiote
- 0023_chat.sql
- Engine
- reportInventory
- weekly.md
- AngleDial
- legs.test.ts
- Every day
- isClaudeStep
- 0023_chat.sql
- 0022_wallpaper.sql
- stepTools
- Where posts go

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
- `The post lifecycle` --references--> `transition()`  [INFERRED]
  docs/ARCHITECTURE.md → apps/api/src/db/posts.ts
- `Pipelines` --references--> `transition()`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/db/posts.ts
- `Scheduler adapters (`apps/api/src/scheduler/`)` --references--> `createPost()`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/db/posts.ts
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts
- `Step types` --references--> `mix()`  [INFERRED]
  docs/PIPELINE.md → apps/web/src/components/run/palette.ts

## Import Cycles
- None detected.

## Communities (113 total, 20 thin omitted)

### Community 0 - "lib/wallpaper.ts"
Cohesion: 0.19
Nodes (11): WallpaperTiles(), WallpaperPicker(), Appearance, Wallpaper, WALLPAPERS, wallpaperUrl(), dominantHue(), hueOf() (+3 more)

### Community 1 - "theme.ts"
Cohesion: 0.11
Nodes (27): Accent, applyAppearance(), BuiltInWallpaper, clamp(), darkQuery(), get(), Gradient, hasSavedAppearance() (+19 more)

### Community 2 - "src/capture.ts"
Cohesion: 0.10
Nodes (23): NewNote, NoteRow, CAPTURE_HOME, CaptureRedirect(), CaptureInput, Note, Ctor(), Recognition (+15 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (39): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+31 more)

### Community 4 - "lib/api.ts"
Cohesion: 0.07
Nodes (36): RetryRun(), Leg, STATE, ChannelMatcher(), label(), Row(), Option, Select() (+28 more)

### Community 5 - "routes/api.ts"
Cohesion: 0.05
Nodes (62): addChatAction(), itemsForPost(), claimEnrichment(), deleteNote(), getNote(), listNotes(), notePhoto(), notesForPost() (+54 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.08
Nodes (36): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+28 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.12
Nodes (39): FORMAT_ICON, PostCard(), RequestChangesSheet(), ProgressBar(), StageLabel(), NeedsMedia(), RuleCheck(), ScoreBar() (+31 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (49): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+41 more)

### Community 9 - "Make.tsx"
Cohesion: 0.07
Nodes (54): AgentLine(), AgentNode, EditOnComputer(), PhoneRecipes(), RecipeCard(), runPipeline(), HistorySheet(), savedByLabel() (+46 more)

### Community 10 - "config.ts"
Cohesion: 0.07
Nodes (46): ownerOnly(), deleteSetting(), settingsFor(), completeSetup(), getWorkspace(), renameWorkspace(), setupCounts(), WorkspaceRow (+38 more)

### Community 11 - "server.ts"
Cohesion: 0.05
Nodes (49): checksFor(), apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS (+41 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "Icon"
Cohesion: 0.09
Nodes (36): AskBar(), ActionCard(), Actions(), Meta(), RULE_KEY, RunCard(), ChatComposer(), ChatPanel() (+28 more)

### Community 14 - "Shell.tsx"
Cohesion: 0.17
Nodes (29): AgentIsland(), SHORT, WHAT, CaptureForm(), CaptureSheet(), useCapture(), CaptureButton(), ClaudeChat() (+21 more)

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
Nodes (34): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+26 more)

### Community 20 - "RunStage.tsx"
Cohesion: 0.14
Nodes (26): Frame, Geo, Pointer, stageGeo(), hex(), Pal, readPalette(), RGB (+18 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+46 more)

### Community 22 - "Library.tsx"
Cohesion: 0.18
Nodes (20): ClipGridSkeleton(), ClipTile(), EditForm(), LibraryDrawer(), Patch, resolution(), STATUS_ICON, AddFolderSheet() (+12 more)

### Community 23 - "ClaudeChat.tsx"
Cohesion: 0.10
Nodes (35): DoingWell(), reachOf(), Standout, standouts(), FORMAT_LABEL, kindLabel(), ReadyCards(), WeekDay (+27 more)

### Community 24 - "posts.ts"
Cohesion: 0.07
Nodes (45): insertMetrics(), createPost(), EDIT_COLUMNS, getPost(), NewPost, PostEdit, PostListQuery, PostRow (+37 more)

### Community 25 - "routes/chat.ts"
Cohesion: 0.11
Nodes (30): createChatToken(), newAgentSecret(), CHAT_SHOW_MS, CHAT_WAIT_MS, ChatActionKind, ChatActionRow, ChatJobRow, ChatStatus (+22 more)

### Community 26 - "shared/test/pipeline.test.ts"
Cohesion: 0.17
Nodes (25): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), toScheduler() (+17 more)

### Community 27 - "runView.ts"
Cohesion: 0.13
Nodes (19): RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun(), host() (+11 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.13
Nodes (32): ACTIVITY, activityOf(), API, ask(), BUILTIN, catalogue(), chatAnswer(), chatArgs() (+24 more)

### Community 29 - "usage.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 30 - "pipeline.ts"
Cohesion: 0.07
Nodes (37): WorkspaceConfig, Need, NEED_TEXT, OutputInfo, OUTPUTS, outputSchema, BELOW, defaultStepBrief() (+29 more)

### Community 31 - "Button"
Cohesion: 0.10
Nodes (29): Wallpaper(), INFO, PartsPicker(), WorkspaceForm(), Button, Switch(), BrandMark(), StepBars() (+21 more)

### Community 32 - "setup.mjs"
Cohesion: 0.23
Nodes (10): API, ask(), here, installCommand(), main(), packageManager(), run(), SKIP_WHISPER (+2 more)

### Community 33 - "library.test.ts"
Cohesion: 0.17
Nodes (11): scheduled(), body(), Item, json(), Root, routine(), needs(), Commands (+3 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 38 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 40 - "library.mjs"
Cohesion: 0.17
Nodes (19): BATCH, expandHome(), fileKey(), frame(), hasCommand(), kindOf(), parseDescriptions(), parseProbe() (+11 more)

### Community 41 - "Architecture"
Cohesion: 0.09
Nodes (18): MediaStore, runs(), A research run, end to end, Architecture, Data, MCP server, Media storage, Pieces (+10 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (11): Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates, Tools (+3 more)

### Community 43 - "Calendar.tsx"
Cohesion: 0.25
Nodes (13): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+5 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 46 - "nav.ts"
Cohesion: 0.21
Nodes (10): MOVED, NAV, NavItem, newPath(), Part, Phase, PHASES, go() (+2 more)

### Community 47 - "sphere.ts"
Cohesion: 0.23
Nodes (11): mix(), createSphere(), dot3(), DOTS, DR_DOT, nearDots(), OWNER, REGION (+3 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "7. Optional extras"
Cohesion: 0.29
Nodes (7): 7. Optional extras, Capture from your phone, Catalogue your own footage (Library), Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 50 - "routes/oauth.ts"
Cohesion: 0.08
Nodes (31): AGENT_TOKEN_PREFIX, AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), createChatJob(), addNote() (+23 more)

### Community 51 - "call"
Cohesion: 0.12
Nodes (17): asRoutine(), capture(), claim(), json(), Note, call(), MediaJson, PNG (+9 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.13
Nodes (9): norm(), verdict(), ALLOWED, bad, walk(), approvedFile, blocked, listing (+1 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "reportInventory"
Cohesion: 0.26
Nodes (11): AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Slider(), StyleCards(), Swatch, WallTile (+3 more)

### Community 56 - "Postline runner"
Cohesion: 0.20
Nodes (9): Cataloguing your footage (Library), Keep it running (optional, macOS), One-time setup, Postline runner, Reading captured links, Run it, The Claude chat, The run log (+1 more)

### Community 57 - "lib/api.ts"
Cohesion: 0.10
Nodes (41): Composer(), AiFields(), AiForm(), ENGINE_NAME, KINDS, listText(), OPTIONS, Props (+33 more)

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
Cohesion: 0.16
Nodes (20): ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram(), LIMITS (+12 more)

### Community 62 - "legs.test.ts"
Cohesion: 0.09
Nodes (20): createScheduledRun(), startRun(), publicSettings(), putSetting(), SettingRow, Complete, rules, NWT (+12 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "topups.test.ts"
Cohesion: 0.22
Nodes (8): daysCovered(), covered(), local, NOW, off, reels, text, writePipelines()

### Community 74 - "api/test/pipeline.test.ts"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 75 - "Scheduler"
Cohesion: 0.17
Nodes (9): Scheduler, Scheduler adapters, AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility (+1 more)

### Community 76 - "ApiError"
Cohesion: 0.06
Nodes (48): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+40 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "agent.ts"
Cohesion: 0.09
Nodes (45): activeRunOf(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+37 more)

### Community 80 - "shared/src/index.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "2026-12-04"
Cohesion: 0.12
Nodes (14): bufferMetrics(), 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+6 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "Settings.tsx"
Cohesion: 0.14
Nodes (13): ACCENTS, GRADIENTS, MODES, PALETTES, RUN_VISUALS, SIDEBARS, STYLES, SURFACES (+5 more)

### Community 84 - "Pipeline"
Cohesion: 0.17
Nodes (14): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), PipelineVersion, dayList(), PIPELINE_HISTORY_MAX, PIPELINE_VERSION_ACTIONS (+6 more)

### Community 85 - "scheduler/index.ts"
Cohesion: 0.14
Nodes (13): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+5 more)

### Community 86 - "ui/index.ts"
Cohesion: 0.10
Nodes (42): enrichmentOf(), FILTERS, fmtCount(), LinkFacts(), linkTitle(), NoteRow(), NotesPanel(), SOURCE (+34 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.18
Nodes (19): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+11 more)

### Community 91 - "StepSkills.tsx"
Cohesion: 0.10
Nodes (45): ASKS, Form(), QuickChange, QuickChangeSheet(), BriefEditor(), HandoffField(), StepPanel(), TriggerPanel() (+37 more)

### Community 92 - "chat.test.ts"
Cohesion: 0.39
Nodes (8): ask(), asRunner(), asToken(), chat(), claim(), Job, json(), tool()

### Community 93 - "WallpaperPicker.tsx"
Cohesion: 0.32
Nodes (7): angleVars(), appearanceAttrs(), DEFAULT_APPEARANCE, normAngle(), resolveTheme(), wallpaperOf(), wallName()

### Community 94 - "keepOldLook"
Cohesion: 0.40
Nodes (3): Code graph (graphify) and ponytail, Layout, UI rules (check every screen before showing it)

### Community 95 - "api/test/skills.test.ts"
Cohesion: 0.23
Nodes (8): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, DEFAULT_PIPELINE

### Community 97 - "RunLog.tsx"
Cohesion: 0.23
Nodes (14): RunLegs, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), useRun() (+6 more)

### Community 98 - "createSymbiote"
Cohesion: 0.33
Nodes (6): clamp(), createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 99 - "0023_chat.sql"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Ideas, Making Claude work your way, Recipes, Recipes: Live, Settings: Project, Skills, Slop check (+3 more)

### Community 101 - "reportInventory"
Cohesion: 0.29
Nodes (8): findSkills(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn(), checkTools()

### Community 102 - "weekly.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 105 - "legs.test.ts"
Cohesion: 0.33
Nodes (5): agent(), Json, judge, savePipeline(), writeDraft()

### Community 106 - "Every day"
Cohesion: 0.17
Nodes (12): Claude chat, Every day, Home, Library, Plan: Board, Plan: Calendar, Project switcher, Quick capture (+4 more)

### Community 107 - "isClaudeStep"
Cohesion: 0.47
Nodes (6): isClaudeStep(), isCodeCheck(), legProblems(), LegStep, pipelineSegments(), stepWho()

### Community 108 - "0023_chat.sql"
Cohesion: 0.60
Nodes (4): chat_actions, chat_jobs, idx_chat_actions_job, idx_chat_jobs_ws

### Community 110 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 114 - "Where posts go"
Cohesion: 0.33
Nodes (6): Images and video, Learn, Scheduler outbox, Unschedule, Weekly learnings, Where posts go

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 692 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `setup.mjs`, `library.test.ts`, `api/test/pipeline.test.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10582010582010581 - nodes in this community are weakly interconnected._
- **Why does `main()` connect `setup.mjs` to `Pipelines`, `reportInventory`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `src/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09852216748768473 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Icon` to `lib/wallpaper.ts`, `theme.ts`, `src/capture.ts`, `web/package.json`, `lib/api.ts`, `PipelineEditor.tsx`, `PostDrawer.tsx`, `Make.tsx`, `Shell.tsx`, `RunStage.tsx`, `Library.tsx`, `ClaudeChat.tsx`, `Button`, `Calendar.tsx`, `reportInventory`, `lib/api.ts`, `PlatformPreview.tsx`, `Settings.tsx`, `ui/index.ts`, `StepSkills.tsx`, `RunLog.tsx`, `AngleDial`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.048726467331118496 - nodes in this community are weakly interconnected._