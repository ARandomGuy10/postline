# Graph Report - postline  (2026-12-16)

## Corpus Check
- 307 files · ~400,947 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 67 file(s) not represented in the graph (top: .css 62, .example 2, .jsonc 2)

## Summary
- 2328 nodes · 7185 edges · 119 communities (99 shown, 20 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 99 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `36e9c2b0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- runs.ts
- Settings.tsx
- src/capture.ts
- web/package.json
- lib/api.ts
- routes/api.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- Make.tsx
- setup.ts
- server.ts
- api/package.json
- ClaudeChat.tsx
- Shell.tsx
- Postline features
- package.json
- routes/library.ts
- access.ts
- cron.ts
- RunStage.tsx
- ApiError
- FoldRow
- Home.tsx
- outbox.ts
- routes/chat.ts
- pipeline-run.ts
- runView.ts
- postline-runner.mjs
- usage.ts
- pipeline.ts
- Button
- setup.mjs
- legs.test.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- db/skills.ts
- Driving Postline from your own agent (MCP)
- README.md
- library.mjs
- MediaStore
- Pipelines
- useProject
- Commands
- manual-posts.test.ts
- main.tsx
- sphere.ts
- web/tsconfig.json
- 7. Optional extras
- routes/oauth.ts
- call
- deploy-live.mjs
- api/tsconfig.json
- ui/index.ts
- Postline runner
- NotesPanel.tsx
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
- ai-engine.ts
- oauth.test.ts
- Credits
- run-legs.ts
- coverage.ts
- 2026-12-04
- src/skills.ts
- agent.ts
- src/pipeline-history.ts
- scheduler/index.ts
- Sheet
- db/metrics.ts
- toast
- chat.test.ts
- checks.ts
- format.ts
- views.ts
- RunLog.tsx
- createSymbiote
- Making Claude work your way
- Engine
- reportInventory
- weekly.md
- projects.ts
- posts.ts
- Every day
- isClaudeStep
- 0023_chat.sql
- 0022_wallpaper.sql
- shared/test/pipeline.test.ts
- PhoneHome.tsx
- rules.ts
- Where posts go
- stages.ts
- Architecture
- OUTPUT_INFO
- postText

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 130 edges
2. `Button` - 107 edges
3. `react` - 73 edges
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

## Communities (119 total, 20 thin omitted)

### Community 0 - "runs.ts"
Cohesion: 0.07
Nodes (27): activeRunOf(), claimLocalRun(), countRunPosts(), createScheduledRun(), listRunEvents(), listRunPosts(), listRuns(), MAX_RUN_EVENTS (+19 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.05
Nodes (63): AngleDial(), snap(), Slider(), StyleCards(), WallpaperPicker(), Accent, ACCENTS, angleVars() (+55 more)

### Community 2 - "src/capture.ts"
Cohesion: 0.12
Nodes (20): NewNote, NoteRow, CaptureInput, Note, Ctor(), Recognition, RecognitionCtor, SpeechResultList (+12 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (40): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+32 more)

### Community 4 - "lib/api.ts"
Cohesion: 0.07
Nodes (28): ChannelMatcher(), label(), Row(), Activity, ActivityRun, AiEngine, ApiError, ChatRunner (+20 more)

### Community 5 - "routes/api.ts"
Cohesion: 0.07
Nodes (38): addNote(), claimEnrichment(), getNote(), listNotes(), markNotesUsed(), notePhoto(), notesForPost(), NoteStatus (+30 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.07
Nodes (66): RecipeCard(), HistorySheet(), savedByLabel(), what(), fixed(), stepName(), DAY, NewPipelineSheet() (+58 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.18
Nodes (26): QuickChange, QuickChangeSheet(), RequestChangesSheet(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), useAccounts() (+18 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (49): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+41 more)

### Community 9 - "Make.tsx"
Cohesion: 0.10
Nodes (26): AgentLine(), AgentNode, PhoneRecipes(), runPipeline(), Tab, tabPanelProps(), Tabs(), emptyDays() (+18 more)

### Community 10 - "setup.ts"
Cohesion: 0.08
Nodes (42): listAgentTokens(), revokeAgentToken(), deleteSetting(), getSetting(), settingsFor(), completeSetup(), getWorkspace(), renameWorkspace() (+34 more)

### Community 11 - "server.ts"
Cohesion: 0.09
Nodes (28): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+20 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (31): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+23 more)

### Community 13 - "ClaudeChat.tsx"
Cohesion: 0.23
Nodes (14): AskBar(), ChatComposer(), ChatPanel(), EXAMPLES, Offline(), statusOf(), ChatJob, ChatState (+6 more)

### Community 14 - "Shell.tsx"
Cohesion: 0.20
Nodes (21): AgentIsland(), CaptureSheet(), useCapture(), CaptureButton(), ClaudeChat(), BLURB, PhoneTabs(), Overlays() (+13 more)

### Community 15 - "Postline features"
Cohesion: 0.14
Nodes (14): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+6 more)

### Community 16 - "package.json"
Cohesion: 0.06
Nodes (32): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+24 more)

### Community 17 - "routes/library.ts"
Cohesion: 0.07
Nodes (54): addRoot(), claimScan(), countRoots(), deleteItem(), getItem(), getRoot(), itemsForPost(), knownKeys() (+46 more)

### Community 18 - "access.ts"
Cohesion: 0.14
Nodes (21): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+13 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (33): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+25 more)

### Community 20 - "RunStage.tsx"
Cohesion: 0.18
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 21 - "ApiError"
Cohesion: 0.08
Nodes (53): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+45 more)

### Community 22 - "FoldRow"
Cohesion: 0.12
Nodes (30): ClipGridSkeleton(), ClipTile(), EditForm(), LibraryDrawer(), Patch, resolution(), STATUS_ICON, AddFolderSheet() (+22 more)

### Community 23 - "Home.tsx"
Cohesion: 0.11
Nodes (30): DoingWell(), reachOf(), Standout, standouts(), FORMAT_LABEL, kindLabel(), ReadyCards(), WeekDay (+22 more)

### Community 24 - "outbox.ts"
Cohesion: 0.16
Nodes (15): insertMetrics(), postsInScheduler(), scheduledPerChannel(), sendablePosts(), setSendError(), workspacesWith(), queueLimitFor(), METRICS_PER_HOUR (+7 more)

### Community 25 - "routes/chat.ts"
Cohesion: 0.11
Nodes (32): newAgentSecret(), CHAT_SHOW_MS, CHAT_WAIT_MS, ChatActionKind, ChatActionRow, ChatJobRow, ChatStatus, claimChatJob() (+24 more)

### Community 26 - "pipeline-run.ts"
Cohesion: 0.19
Nodes (19): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), compileLegs() (+11 more)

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
Nodes (32): Need, NEED_TEXT, OutputInfo, outputSchema, BELOW, BRIEF_FROM_SETTINGS, CODE_MODE_TYPES, defaultStepBrief() (+24 more)

### Community 31 - "Button"
Cohesion: 0.11
Nodes (47): AccountsEditor(), AiFields(), AiForm(), ENGINE_NAME, KINDS, listText(), OPTIONS, Props (+39 more)

### Community 32 - "setup.mjs"
Cohesion: 0.23
Nodes (10): API, ask(), here, installCommand(), main(), packageManager(), run(), SKIP_WHISPER (+2 more)

### Community 33 - "legs.test.ts"
Cohesion: 0.09
Nodes (20): ownerOnly(), scheduled(), agent(), Json, judge, savePipeline(), writeDraft(), body() (+12 more)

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

### Community 41 - "MediaStore"
Cohesion: 0.15
Nodes (9): MediaStore, runs(), Data, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted) (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (11): Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates, Tools (+3 more)

### Community 43 - "useProject"
Cohesion: 0.13
Nodes (28): SHORT, WHAT, CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay() (+20 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 46 - "main.tsx"
Cohesion: 0.11
Nodes (15): CAPTURE_HOME, CaptureRedirect(), Wallpaper(), MOVED, NAV, NavItem, newPath(), Part (+7 more)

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
Nodes (29): AGENT_TOKEN_PREFIX, AgentTokenRow, createAgentToken(), createChatToken(), sha256Hex(), upsertItems(), approveRequest(), countClients() (+21 more)

### Community 51 - "call"
Cohesion: 0.15
Nodes (17): capture(), claim(), json(), Note, call(), addNote(), json(), list() (+9 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.13
Nodes (9): norm(), verdict(), ALLOWED, bad, walk(), approvedFile, blocked, listing (+1 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "ui/index.ts"
Cohesion: 0.09
Nodes (39): ASKS, INFO, PartsPicker(), ButtonProps, IconButtonProps, Kbd(), AccentPicker(), MiniApp() (+31 more)

### Community 56 - "Postline runner"
Cohesion: 0.20
Nodes (9): Cataloguing your footage (Library), Keep it running (optional, macOS), One-time setup, Postline runner, Reading captured links, Run it, The Claude chat, The run log (+1 more)

### Community 57 - "NotesPanel.tsx"
Cohesion: 0.14
Nodes (23): CaptureForm(), Turn(), Composer(), enrichmentOf(), FILTERS, fmtCount(), LinkFacts(), linkTitle() (+15 more)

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
Cohesion: 0.19
Nodes (19): ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram(), LIMITS (+11 more)

### Community 62 - "shared/src/index.ts"
Cohesion: 0.08
Nodes (22): publicSettings(), putSetting(), SettingRow, Complete, asRoutine(), rules, NWT, seedPost() (+14 more)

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
Cohesion: 0.17
Nodes (9): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History (+1 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "ai-engine.ts"
Cohesion: 0.09
Nodes (45): addChatAction(), deleteNote(), editPost(), getPost(), setScore(), transition(), projectBy(), updateProject() (+37 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "run-legs.ts"
Cohesion: 0.15
Nodes (29): addRunEvents(), getRun(), runPostsToCheck(), runWithEngine(), setRunLeg(), setRunUsage(), usageJson(), anthropicComplete() (+21 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "2026-12-04"
Cohesion: 0.17
Nodes (10): bufferMetrics(), 2026-12-04, 2026-12-11, Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint, Cloudflare platform, Quick capture (redesign phase 1) (+2 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.15
Nodes (13): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX, SKILL_DESC_MAX (+5 more)

### Community 83 - "agent.ts"
Cohesion: 0.09
Nodes (26): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+18 more)

### Community 84 - "src/pipeline-history.ts"
Cohesion: 0.22
Nodes (13): insertStep(), moveStep(), newId(), orderOk(), defaultConfig(), dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges() (+5 more)

### Community 85 - "scheduler/index.ts"
Cohesion: 0.14
Nodes (13): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+5 more)

### Community 86 - "Sheet"
Cohesion: 0.16
Nodes (20): AddSkillSheet(), SkillRow(), SkillSheet(), StepSkills(), SettingGroup(), Pager(), PageSize, SkLines() (+12 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.18
Nodes (19): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+11 more)

### Community 91 - "toast"
Cohesion: 0.14
Nodes (30): TriggerPanel(), factLines(), ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft, ProjectForm() (+22 more)

### Community 92 - "chat.test.ts"
Cohesion: 0.39
Nodes (8): ask(), asRunner(), asToken(), chat(), claim(), Job, json(), tool()

### Community 93 - "checks.ts"
Cohesion: 0.17
Nodes (17): checksFor(), Account, currenciesIn(), guardrailCheck(), MEDIA_FORMATS, PLATFORM_NAME, postChecks, RuleCheckResult (+9 more)

### Community 94 - "format.ts"
Cohesion: 0.16
Nodes (16): ActionCard(), Actions(), Meta(), RULE_KEY, RunCard(), ProgressBar(), ChatAction, useUndoChat() (+8 more)

### Community 95 - "views.ts"
Cohesion: 0.11
Nodes (16): approvedNeedingMedia(), app, aiReady(), schedulerReady(), agent, api, chatApi, libraryApi (+8 more)

### Community 97 - "RunLog.tsx"
Cohesion: 0.19
Nodes (17): RetryRun(), Leg, RunLegs, STATE, ICON, RunPanel(), Run, fmtTime() (+9 more)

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

### Community 104 - "projects.ts"
Cohesion: 0.14
Nodes (17): freshNotes(), accountExists(), accountInProject(), accountPlatform(), AccountRow, agentContext(), archiveProject(), createAccount() (+9 more)

### Community 105 - "posts.ts"
Cohesion: 0.18
Nodes (16): EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow, Sendable (+8 more)

### Community 106 - "Every day"
Cohesion: 0.17
Nodes (12): Claude chat, Every day, Home, Library, Plan: Board, Plan: Calendar, Project switcher, Quick capture (+4 more)

### Community 107 - "isClaudeStep"
Cohesion: 0.36
Nodes (8): hasLegs(), isClaudeStep(), isCodeCheck(), legProblems(), LegStep, pipelineSegments(), runSteps(), stepWho()

### Community 108 - "0023_chat.sql"
Cohesion: 0.60
Nodes (4): chat_actions, chat_jobs, idx_chat_actions_job, idx_chat_jobs_ws

### Community 110 - "shared/test/pipeline.test.ts"
Cohesion: 0.24
Nodes (12): emptySteps(), NEEDS_WEB, newPipelineId(), pipelineSetSchema, pipelineWarnings(), runToolset, stepConnectors(), stepSkills() (+4 more)

### Community 112 - "PhoneHome.tsx"
Cohesion: 0.36
Nodes (10): NEED_ICON, PhoneHome(), weekday(), Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot() (+2 more)

### Community 113 - "rules.ts"
Cohesion: 0.18
Nodes (9): currency, defaultProjectRules(), Format, FORMATS, platformLimitsSchema, PROJECT_ACCENTS, ProjectAccent, projectRulesSchema (+1 more)

### Community 114 - "Where posts go"
Cohesion: 0.33
Nodes (6): Images and video, Learn, Scheduler outbox, Unschedule, Weekly learnings, Where posts go

### Community 115 - "stages.ts"
Cohesion: 0.21
Nodes (10): ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages(), PRE_SCHEDULER, ROUTINE_STAGES, STAGES, Transition (+2 more)

### Community 116 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Scheduler adapters, The big picture, The Claude chat, The dashboard, The post lifecycle (+1 more)

### Community 117 - "OUTPUT_INFO"
Cohesion: 0.67
Nodes (3): ScriptPreview(), spokenSeconds(), OUTPUT_INFO

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 694 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `setup.mjs`, `legs.test.ts`, `api/test/pipeline.test.ts`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `runs.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._
- **Why does `main()` connect `setup.mjs` to `Pipelines`, `reportInventory`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.053208137715179966 - nodes in this community are weakly interconnected._
- **Why does `pipelineProblems()` connect `pipeline-run.ts` to `routes/api.ts`, `PipelineEditor.tsx`, `Pipelines`, `isClaudeStep`, `shared/test/pipeline.test.ts`, `pipeline.ts`, `views.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `src/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11666666666666667 - nodes in this community are weakly interconnected._