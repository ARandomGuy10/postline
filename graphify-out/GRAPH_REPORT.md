# Graph Report - postline  (2026-12-14)

## Corpus Check
- 260 files · ~290,147 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 59 file(s) not represented in the graph (top: .css 54, .example 2, .jsonc 2)

## Summary
- 1964 nodes · 5777 edges · 99 communities (83 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 80 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `419599b8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- src/capture.ts
- Settings.tsx
- src/capture.ts
- web/package.json
- Button
- Studio.tsx
- PipelineEditor.tsx
- Icon
- 0001_init.sql
- server.ts
- config.ts
- Driving Postline from your own agent (MCP)
- api/package.json
- ui/index.ts
- runs.ts
- Postline features
- package.json
- setup.ts
- views.ts
- cron.ts
- tools.ts
- lib/media.ts
- RunLog.tsx
- usage.ts
- posts.ts
- StepPanel
- Board.tsx
- Button
- postline-runner.mjs
- ConnectionsSection.tsx
- PipelineSwitcher.tsx
- pipeline.ts
- outbox.ts
- checks.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- sphere.ts
- PipelineSwitcher.tsx
- README.md
- MediaStore
- Architecture
- Pipelines
- config.ts
- Commands
- StepTools.tsx
- apply-migrations.ts
- enrich-link.md
- web/tsconfig.json
- AccountsEditor.tsx
- routes/oauth.ts
- call
- deploy-live.mjs
- api/tsconfig.json
- createSymbiote
- Postline runner
- CLAUDE.md
- shared/tsconfig.json
- Postline
- Ponytail
- tools.ts
- ref_vitest
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- runClaude
- Backlog
- ApiError
- oauth.test.ts
- Credits
- runs.ts
- coverage.ts
- PlatformPreview.tsx
- src/skills.ts
- StepTools.tsx
- Pipeline
- scheduler/index.ts
- check-css.mjs
- Hard rules
- db/metrics.ts
- toast
- CLAUDE.md
- Making it yours
- protectedResource
- slop.ts
- notes.test.ts
- weekly.md

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 99 edges
2. `Button` - 80 edges
3. `ApiError` - 63 edges
4. `react` - 58 edges
5. `toast()` - 45 edges
6. `call()` - 42 edges
7. `PipelineEditor()` - 41 edges
8. `Sk()` - 35 edges
9. `useProject()` - 35 edges
10. `FoldRow()` - 33 edges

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

## Communities (99 total, 16 thin omitted)

### Community 0 - "src/capture.ts"
Cohesion: 0.12
Nodes (22): NewNote, NoteRow, Activity, ActivityRun, AgentToken, CaptureInput, ConnectRequest, Learning (+14 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (44): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+36 more)

### Community 2 - "src/capture.ts"
Cohesion: 0.12
Nodes (16): CAPTURE_HOME, CaptureRedirect(), Ctor(), Recognition, RecognitionCtor, SpeechResultList, useHoldToTalk(), CAPTURE_KINDS (+8 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (40): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+32 more)

### Community 4 - "Button"
Cohesion: 0.14
Nodes (30): HistorySheet(), savedByLabel(), what(), PasteSheet(), AddSkillSheet(), SkillRow(), SkillSheet(), StepSkills() (+22 more)

### Community 5 - "Studio.tsx"
Cohesion: 0.10
Nodes (19): SetupGate(), Sk(), compact, day, makeDay(), makeTime(), setDisplayTz(), time (+11 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (34): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+26 more)

### Community 7 - "Icon"
Cohesion: 0.15
Nodes (31): FORMAT_ICON, PostCard(), Icon(), clearAnchor(), Menu(), ProgressBar(), StageLabel(), LIMITS (+23 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (43): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+35 more)

### Community 9 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 10 - "config.ts"
Cohesion: 0.08
Nodes (39): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), deleteSetting(), settingsFor(), completeSetup(), getWorkspace() (+31 more)

### Community 11 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "ui/index.ts"
Cohesion: 0.13
Nodes (24): ButtonProps, IconButton, IconButtonProps, TextAreaProps, TextInputProps, IconName, ICONS, MenuItem (+16 more)

### Community 14 - "runs.ts"
Cohesion: 0.10
Nodes (36): AgentLine(), AgentNode, enrichmentOf(), FILTERS, fmtCount(), LinkFacts(), linkTitle(), NoteRow() (+28 more)

### Community 15 - "Postline features"
Cohesion: 0.13
Nodes (15): Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Images and video, Learn, Postline features (+7 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "setup.ts"
Cohesion: 0.13
Nodes (16): addUsage(), parse(), plain(), plainText(), AGENT_POST_FIELDS, enrichReport, hits, learningsBody (+8 more)

### Community 18 - "views.ts"
Cohesion: 0.08
Nodes (35): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), ownerOnly(), requireActor(), resolveActor() (+27 more)

### Community 19 - "cron.ts"
Cohesion: 0.07
Nodes (42): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+34 more)

### Community 20 - "tools.ts"
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (57): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+49 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.11
Nodes (30): ResultRow(), INFO, PartsPicker(), Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot() (+22 more)

### Community 23 - "usage.ts"
Cohesion: 0.18
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 24 - "posts.ts"
Cohesion: 0.11
Nodes (24): approvedNeedingMedia(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow (+16 more)

### Community 25 - "StepPanel"
Cohesion: 0.16
Nodes (24): BriefEditor(), HandoffField(), NotesStepBody(), Shared(), StepPanel(), factLines(), ProjectSettings(), Section() (+16 more)

### Community 26 - "Board.tsx"
Cohesion: 0.26
Nodes (13): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+5 more)

### Community 27 - "Button"
Cohesion: 0.16
Nodes (17): AiFields(), ENGINE_NAME, KINDS, listText(), OPTIONS, Props, RunnerNote(), seenLabel() (+9 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.15
Nodes (18): BUILTIN, ENRICH_TOOLSET, findSkills(), headers, here, installGuard(), log(), mcpList() (+10 more)

### Community 29 - "ConnectionsSection.tsx"
Cohesion: 0.32
Nodes (13): AiForm(), KEY_HELP, OPTIONS, SchedulerFields(), SchedulerForm(), SwitchRow(), api, SchedulerProvider (+5 more)

### Community 30 - "PipelineSwitcher.tsx"
Cohesion: 0.23
Nodes (13): PanelHead(), TriggerPanel(), DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), displayTz() (+5 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (36): BELOW, defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue(), isTimeZone(), JUDGE_TYPES (+28 more)

### Community 32 - "outbox.ts"
Cohesion: 0.13
Nodes (16): insertMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), queueLimitFor(), METRICS_PER_HOUR (+8 more)

### Community 33 - "checks.ts"
Cohesion: 0.19
Nodes (20): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), compileLegs() (+12 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (17): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Capture from your phone (+9 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "sphere.ts"
Cohesion: 0.16
Nodes (20): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+12 more)

### Community 38 - "PipelineSwitcher.tsx"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Ideas, Make: Live, Make: Recipes, Making Claude work your way, Settings: Project, Skills, Slop check (+3 more)

### Community 40 - "MediaStore"
Cohesion: 0.17
Nodes (22): AgentIsland(), SHORT, WHAT, CaptureForm(), CaptureSheet(), useCapture(), CaptureButton(), Overlays() (+14 more)

### Community 41 - "Architecture"
Cohesion: 0.12
Nodes (14): runs(), A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard (+6 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "config.ts"
Cohesion: 0.12
Nodes (18): getSetting(), getSecret(), routineCredentials(), credentials(), FireResult, ROUTINE_FIRES_PER_HOUR, RoutineClient, LegDeps (+10 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "StepTools.tsx"
Cohesion: 0.18
Nodes (11): Every day, Home, Library, Plan: Board, Plan: Calendar, Project switcher, Quick capture, Review (+3 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "AccountsEditor.tsx"
Cohesion: 0.23
Nodes (9): AccountsEditor(), ChannelMatcher(), label(), Row(), IconTiles(), ApiError, request(), SchedulerChannel (+1 more)

### Community 50 - "routes/oauth.ts"
Cohesion: 0.10
Nodes (21): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+13 more)

### Community 51 - "call"
Cohesion: 0.11
Nodes (22): capture(), claim(), json(), Note, call(), savePipeline(), asAgent(), create() (+14 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 56 - "Postline runner"
Cohesion: 0.25
Nodes (7): Keep it running (optional, macOS), One-time setup, Postline runner, Reading captured links, Run it, The run log, What Claude can do

### Community 57 - "CLAUDE.md"
Cohesion: 0.24
Nodes (13): WorkspaceForm(), BrandMark(), Done(), firstOpen(), Head(), HOW, PartsStep(), Setup() (+5 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "tools.ts"
Cohesion: 0.18
Nodes (9): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, FORMATS (+1 more)

### Community 62 - "ref_vitest"
Cohesion: 0.08
Nodes (26): createScheduledRun(), startRun(), publicSettings(), putSetting(), SettingRow, workspacesWith(), Complete, asRoutine() (+18 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.06
Nodes (45): addNote(), claimEnrichment(), deleteNote(), freshNotes(), getNote(), listNotes(), notePhoto(), notesForPost() (+37 more)

### Community 74 - "runClaude"
Cohesion: 0.25
Nodes (11): API, claudeArgs(), cleanEnrichment(), clip(), enrich(), mcpName(), parseEnrichment(), redact() (+3 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "ApiError"
Cohesion: 0.08
Nodes (51): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+43 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "runs.ts"
Cohesion: 0.10
Nodes (39): activeRunOf(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+31 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "PlatformPreview.tsx"
Cohesion: 0.07
Nodes (45): checksFor(), ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram() (+37 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "StepTools.tsx"
Cohesion: 0.22
Nodes (8): TOOL_ICON, WorkspaceConfig, RunnerInventory, STEP_TOOLS, StepConfig, StepTool, TOOL_NAME, toolRefSchema

### Community 84 - "Pipeline"
Cohesion: 0.16
Nodes (15): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), PipelineVersion, dayList(), PIPELINE_HISTORY_MAX, PIPELINE_VERSION_ACTIONS (+7 more)

### Community 85 - "scheduler/index.ts"
Cohesion: 0.13
Nodes (14): bufferMetrics(), BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare() (+6 more)

### Community 86 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 89 - "Hard rules"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.07
Nodes (36): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+28 more)

### Community 91 - "toast"
Cohesion: 0.22
Nodes (19): Composer(), NotesPanel(), CopyField(), EmptyState(), FoldRow(), SkLines(), UsageMeter(), toast() (+11 more)

### Community 92 - "CLAUDE.md"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

### Community 93 - "Making it yours"
Cohesion: 0.40
Nodes (5): Appearance, Keyboard, Making it yours, Phone, Projects

### Community 94 - "protectedResource"
Cohesion: 0.67
Nodes (3): origin(), protectedResource(), resourceUrl()

### Community 95 - "slop.ts"
Cohesion: 0.15
Nodes (12): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+4 more)

### Community 97 - "notes.test.ts"
Cohesion: 0.16
Nodes (23): RetryRun(), Leg, RunLegs, STATE, RunPanel(), Run, fmtTime(), useRetryRun() (+15 more)

### Community 98 - "weekly.md"
Cohesion: 0.57
Nodes (6): tzCity(), useSetup(), clock(), WorkspaceForm(), WorkspaceSection(), zoneOptions()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 627 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `slop.ts`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `src/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11594202898550725 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07227891156462585 - nodes in this community are weakly interconnected._
- **Why does `pipelineProblems()` connect `checks.ts` to `PipelineEditor.tsx`, `routes/api.ts`, `Pipelines`, `views.ts`, `src/skills.ts`, `PipelineSwitcher.tsx`, `pipeline.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `src/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11688311688311688 - nodes in this community are weakly interconnected._