# Graph Report - postline  (2026-12-16)

## Corpus Check
- 288 files · ~365,350 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 64 file(s) not represented in the graph (top: .css 59, .example 2, .jsonc 2)

## Summary
- 2199 nodes · 6564 edges · 107 communities (86 shown, 21 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 95 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c3ef74c7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shared/src/index.ts
- theme.ts
- notes.ts
- web/package.json
- Settings.tsx
- routes/api.ts
- PipelineEditor.tsx
- queries.ts
- 0001_init.sql
- format.ts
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
- runView.ts
- lib/media.ts
- lib/api.ts
- RunStage.tsx
- outbox.ts
- agent.ts
- Make.tsx
- MediaStore
- postline-runner.mjs
- usage.ts
- pipeline.ts
- NotesPanel.tsx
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
- PlatformPreview.tsx
- Commands
- Calendar.tsx
- ref_node_fs
- Engine
- web/tsconfig.json
- 7. Optional extras
- routes/oauth.ts
- notes.test.ts
- deploy-live.mjs
- api/tsconfig.json
- createSymbiote
- Postline runner
- lib/api.ts
- shared/tsconfig.json
- Postline
- Ponytail
- checks.ts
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
- scripts
- db/metrics.ts
- FoldRow
- nav.ts
- legs.test.ts
- StepTools.tsx
- shared/src/index.ts
- RunLog.tsx
- dependencies
- slop.ts
- rules.ts
- apply-migrations.ts
- Platform
- protectedResource
- AngleDial
- 0022_wallpaper.sql

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 114 edges
2. `Button` - 88 edges
3. `ApiError` - 64 edges
4. `react` - 64 edges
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

## Communities (107 total, 21 thin omitted)

### Community 0 - "shared/src/index.ts"
Cohesion: 0.33
Nodes (5): dominantHue(), hueOf(), prepareWallpaper(), WALLPAPER_MAX_CHARS, WALLPAPER_MAX_SIDE

### Community 1 - "theme.ts"
Cohesion: 0.11
Nodes (26): Accent, angleVars(), appearanceAttrs(), applyAppearance(), BuiltInWallpaper, clamp(), darkQuery(), DEFAULT_APPEARANCE (+18 more)

### Community 2 - "notes.ts"
Cohesion: 0.07
Nodes (35): addNote(), claimEnrichment(), deleteNote(), getNote(), listNotes(), markNotesUsed(), NewNote, notePhoto() (+27 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (39): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+31 more)

### Community 4 - "Settings.tsx"
Cohesion: 0.12
Nodes (25): AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Slider(), StyleCards(), Swatch, ACCENTS (+17 more)

### Community 5 - "routes/api.ts"
Cohesion: 0.10
Nodes (23): itemsForPost(), listPostMedia(), deleteWallpaper(), putWallpaper(), wallpaperData(), wallpaperInfo, fetchSkillText(), captureBody (+15 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.07
Nodes (62): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+54 more)

### Community 7 - "queries.ts"
Cohesion: 0.09
Nodes (60): AgentIsland(), SHORT, WHAT, CaptureSheet(), useCapture(), CaptureButton(), Overlays(), ProjectSwitcher() (+52 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (49): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+41 more)

### Community 9 - "format.ts"
Cohesion: 0.12
Nodes (14): Wallpaper(), SetupGate(), compact, day, makeDay(), makeTime(), setDisplayTz(), time (+6 more)

### Community 10 - "config.ts"
Cohesion: 0.13
Nodes (22): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, aiEngineOf(), DEFAULT_QUEUE_LIMIT, envRoutine(), PublicConfig (+14 more)

### Community 11 - "server.ts"
Cohesion: 0.11
Nodes (24): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+16 more)

### Community 12 - "api/package.json"
Cohesion: 0.12
Nodes (15): devDependencies, @cloudflare/vitest-plugin, @cloudflare/workers-types, wrangler, @postline/shared, zod, name, private (+7 more)

### Community 13 - "ui/index.ts"
Cohesion: 0.11
Nodes (29): NamePicker(), StepTools(), ButtonProps, IconButtonProps, TextAreaProps, TextInputProps, Icon(), IconName (+21 more)

### Community 14 - "toast"
Cohesion: 0.14
Nodes (31): CaptureForm(), Composer(), BriefEditor(), HandoffField(), NotesStepBody(), Shared(), StepPanel(), factLines() (+23 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (42): Add a post you wrote, Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day, Getting started (+34 more)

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
Cohesion: 0.09
Nodes (37): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+29 more)

### Community 20 - "runView.ts"
Cohesion: 0.12
Nodes (21): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+13 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.09
Nodes (51): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+43 more)

### Community 22 - "lib/api.ts"
Cohesion: 0.06
Nodes (54): DoingWell(), reachOf(), Standout, standouts(), FORMAT_LABEL, kindLabel(), ReadyCards(), WeekDay (+46 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.18
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 24 - "outbox.ts"
Cohesion: 0.16
Nodes (16): insertMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), workspacesWith(), queueLimitFor() (+8 more)

### Community 25 - "agent.ts"
Cohesion: 0.11
Nodes (20): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+12 more)

### Community 26 - "Make.tsx"
Cohesion: 0.15
Nodes (19): AgentLine(), AgentNode, whenText(), Tab, tabPanelProps(), Tabs(), useStudio(), Actions (+11 more)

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
Cohesion: 0.08
Nodes (56): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), BELOW (+48 more)

### Community 31 - "NotesPanel.tsx"
Cohesion: 0.21
Nodes (17): enrichmentOf(), FILTERS, fmtCount(), LinkFacts(), linkTitle(), NoteRow(), NotesPanel(), SOURCE (+9 more)

### Community 32 - "setup.mjs"
Cohesion: 0.30
Nodes (10): hasCommand(), ask(), checkTools(), here, installCommand(), main(), packageManager(), run() (+2 more)

### Community 33 - "library.test.ts"
Cohesion: 0.14
Nodes (14): transition(), scheduled(), body(), Item, json(), Root, routine(), Code graph (graphify) and ponytail (+6 more)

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

### Community 38 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 40 - "library.mjs"
Cohesion: 0.18
Nodes (18): BATCH, expandHome(), fileKey(), frame(), kindOf(), parseDescriptions(), parseProbe(), parseWhisper() (+10 more)

### Community 41 - "Architecture"
Cohesion: 0.17
Nodes (11): runs(), A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard (+3 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "PlatformPreview.tsx"
Cohesion: 0.24
Nodes (16): ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram(), LinkedIn() (+8 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "Calendar.tsx"
Cohesion: 0.25
Nodes (14): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+6 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "7. Optional extras"
Cohesion: 0.29
Nodes (7): 7. Optional extras, Capture from your phone, Catalogue your own footage (Library), Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 50 - "routes/oauth.ts"
Cohesion: 0.10
Nodes (21): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+13 more)

### Community 51 - "notes.test.ts"
Cohesion: 0.60
Nodes (4): addNote(), json(), list(), Note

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
Cohesion: 0.08
Nodes (60): AccountsEditor(), AiFields(), AiForm(), ENGINE_NAME, KINDS, listText(), OPTIONS, Props (+52 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "checks.ts"
Cohesion: 0.20
Nodes (15): checksFor(), codeCheckFailures(), currenciesIn(), guardrailCheck(), needsMedia(), PLATFORM_NAME, postChecks, RuleCheckResult (+7 more)

### Community 62 - "ref_vitest"
Cohesion: 0.08
Nodes (29): createScheduledRun(), Complete, asRoutine(), capture(), claim(), json(), Note, call() (+21 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "setup.ts"
Cohesion: 0.08
Nodes (36): ownerOnly(), AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), freshNotes(), accountExists(), accountInProject() (+28 more)

### Community 74 - "posts.ts"
Cohesion: 0.09
Nodes (29): createPost(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow (+21 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "agent.ts"
Cohesion: 0.11
Nodes (35): editPost(), getPost(), setScore(), projectBy(), cap(), cleanScore(), DEFAULT_MODEL, draftOut (+27 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "runs.ts"
Cohesion: 0.10
Nodes (43): activeRunOf(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+35 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "WallpaperPicker.tsx"
Cohesion: 0.19
Nodes (12): themeItems(), WallpaperTiles(), WallTile, WallpaperPicker(), Appearance, hasSavedAppearance(), keepOldLook(), setAppearance() (+4 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.09
Nodes (29): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+21 more)

### Community 83 - "Settings"
Cohesion: 0.25
Nodes (9): INFO, PartsPicker(), Switch(), useSetPart(), subscribe(), useAppearance(), NAME, PartsSection() (+1 more)

### Community 84 - "Pipeline"
Cohesion: 0.17
Nodes (14): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), PipelineVersion, dayList(), PIPELINE_HISTORY_MAX, PIPELINE_VERSION_ACTIONS (+6 more)

### Community 85 - "buffer.ts"
Cohesion: 0.11
Nodes (16): bufferMetrics(), BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare() (+8 more)

### Community 86 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, cf-typegen, db:migrate:local, db:migrate:remote, db:seed:local, deploy, dev, test (+1 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.07
Nodes (35): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+27 more)

### Community 91 - "FoldRow"
Cohesion: 0.10
Nodes (43): ClipGridSkeleton(), ClipTile(), EditForm(), LibraryDrawer(), Patch, resolution(), STATUS_ICON, AddFolderSheet() (+35 more)

### Community 92 - "nav.ts"
Cohesion: 0.19
Nodes (12): MOVED, NAV, navGroups(), NavItem, newPath(), Part, Phase, PHASES (+4 more)

### Community 93 - "legs.test.ts"
Cohesion: 0.11
Nodes (22): startRun(), getSetting(), publicSettings(), putSetting(), SettingRow, getSecret(), K, routineCredentials() (+14 more)

### Community 94 - "StepTools.tsx"
Cohesion: 0.22
Nodes (8): TOOL_ICON, WorkspaceConfig, RunnerInventory, STEP_TOOLS, StepConfig, StepTool, TOOL_NAME, toolRefSchema

### Community 95 - "shared/src/index.ts"
Cohesion: 0.08
Nodes (22): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+14 more)

### Community 97 - "RunLog.tsx"
Cohesion: 0.22
Nodes (16): RetryRun(), Leg, RunLegs, STATE, RunPanel(), FullView(), Run, fmtTime() (+8 more)

### Community 98 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod

### Community 99 - "slop.ts"
Cohesion: 0.50
Nodes (4): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES

### Community 100 - "rules.ts"
Cohesion: 0.20
Nodes (9): ProjectDraft, currency, Format, FORMATS, platformLimitsSchema, PROJECT_ACCENTS, ProjectAccent, ProjectRules (+1 more)

### Community 102 - "Platform"
Cohesion: 0.50
Nodes (4): PlatformPreviewProps, Account, Media, Platform

### Community 104 - "protectedResource"
Cohesion: 0.67
Nodes (3): origin(), protectedResource(), resourceUrl()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 671 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `setup.mjs`, `library.test.ts`, `shared/src/index.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `main()` connect `setup.mjs` to `Pipelines`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06852497096399536 - nodes in this community are weakly interconnected._
- **Why does `react` connect `lib/api.ts` to `theme.ts`, `notes.ts`, `web/package.json`, `Settings.tsx`, `PipelineEditor.tsx`, `queries.ts`, `format.ts`, `ui/index.ts`, `toast`, `runView.ts`, `RunStage.tsx`, `Make.tsx`, `NotesPanel.tsx`, `PlatformPreview.tsx`, `Calendar.tsx`, `lib/api.ts`, `WallpaperPicker.tsx`, `FoldRow`, `StepTools.tsx`, `RunLog.tsx`, `AngleDial`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.047619047619047616 - nodes in this community are weakly interconnected._