# Graph Report - postline  (2026-12-12)

## Corpus Check
- 239 files · ~252,207 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 52 file(s) not represented in the graph (top: .css 47, .example 2, .jsonc 2)

## Summary
- 1802 nodes · 5209 edges · 88 communities (73 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 77 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dd36b2e0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Setup.tsx
- Settings.tsx
- server.ts
- web/package.json
- toast
- Shell.tsx
- PipelineEditor.tsx
- ui/index.ts
- 0001_init.sql
- call
- react
- Setup.tsx
- api/package.json
- PipelineSwitcher.tsx
- Making Claude work your way
- Postline features
- package.json
- config.ts
- views.ts
- Results.tsx
- Scheduler
- lib/media.ts
- RunLog.tsx
- usage.ts
- config.ts
- runView.ts
- shared/src/index.ts
- lib/api.ts
- postline-runner.mjs
- format.ts
- helpers.ts
- pipeline.ts
- access.ts
- MetricsList.tsx
- Setting up Postline
- shared/package.json
- compilerOptions
- RunStage.tsx
- Every day
- README.md
- db/pipeline-history.ts
- Architecture
- Pipelines
- shared/src/index.ts
- Commands
- stages.ts
- RunStage.tsx
- usage.ts
- web/tsconfig.json
- runClaude
- routes/oauth.ts
- manual-posts.test.ts
- api/test/pipeline.test.ts
- api/tsconfig.json
- Where posts go
- Postline runner
- routine-client.ts
- shared/tsconfig.json
- views.ts
- Ponytail
- ApiError
- ref_vitest
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- scheduler/index.ts
- log
- ai-engine.ts
- StepTools.tsx
- Credits
- agent.ts
- coverage.ts
- Verified against current docs
- src/skills.ts
- PostizScheduler
- src/pipeline-history.ts
- MediaStore
- log

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 91 edges
2. `Button` - 73 edges
3. `ApiError` - 59 edges
4. `react` - 56 edges
5. `toast()` - 39 edges
6. `PipelineEditor()` - 38 edges
7. `call()` - 36 edges
8. `Sk()` - 31 edges
9. `SkLines()` - 31 edges
10. `Review()` - 31 edges

## Surprising Connections (you probably didn't know these)
- `Milestone 1: scaffold (2026-12-04)` --references--> `transition()`  [INFERRED]
  CHANGELOG.md → apps/api/src/db/posts.ts
- `The post lifecycle` --references--> `transition()`  [INFERRED]
  docs/ARCHITECTURE.md → apps/api/src/db/posts.ts
- `Scheduler adapters (`apps/api/src/scheduler/`)` --references--> `createPost()`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/db/posts.ts
- `Next up` --references--> `Scheduler`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/scheduler/types.ts
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts

## Import Cycles
- None detected.

## Communities (88 total, 15 thin omitted)

### Community 0 - "Setup.tsx"
Cohesion: 0.08
Nodes (29): ChannelMatcher(), label(), Row(), lines(), Account, Activity, AgentToken, AiEngine (+21 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.06
Nodes (50): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+42 more)

### Community 2 - "server.ts"
Cohesion: 0.05
Nodes (50): checksFor(), apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS (+42 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "toast"
Cohesion: 0.11
Nodes (42): Composer(), FILTERS, NoteRow(), NotesPanel(), PasteSheet(), factLines(), ProjectSettings(), Section() (+34 more)

### Community 5 - "Shell.tsx"
Cohesion: 0.12
Nodes (38): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+30 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (39): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HandoffField() (+31 more)

### Community 7 - "ui/index.ts"
Cohesion: 0.10
Nodes (46): RequestChangesSheet(), ButtonProps, IconButtonProps, Icon(), IconName, ICONS, IconLink(), clearAnchor() (+38 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "call"
Cohesion: 0.16
Nodes (14): call(), MediaJson, PNG, usage(), addNote(), json(), list(), Note (+6 more)

### Community 10 - "react"
Cohesion: 0.07
Nodes (47): AgentLine(), AgentNode, ResultRow(), Coverage(), dayNum(), platformName(), PLATFORMS, EmptyState() (+39 more)

### Community 11 - "Setup.tsx"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "PipelineSwitcher.tsx"
Cohesion: 0.25
Nodes (10): DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), fmtDayTime(), useCreatePipeline(), PIPELINES_MAX (+2 more)

### Community 14 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Making Claude work your way, Skills, Slop check, Start a run by hand, Step tools, Studio: Live, Studio: Notes (+3 more)

### Community 15 - "Postline features"
Cohesion: 0.14
Nodes (14): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+6 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "config.ts"
Cohesion: 0.11
Nodes (30): deleteSetting(), getSetting(), settingsFor(), completeFor(), AI_ENGINES, AiEngine, aiEngineOf(), DEFAULT_QUEUE_LIMIT (+22 more)

### Community 18 - "views.ts"
Cohesion: 0.08
Nodes (36): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+28 more)

### Community 19 - "Results.tsx"
Cohesion: 0.11
Nodes (34): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+26 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.21
Nodes (15): RetryRun(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run, useRetryRun() (+7 more)

### Community 23 - "usage.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 24 - "config.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 25 - "runView.ts"
Cohesion: 0.25
Nodes (6): local, NOW, off, reels, text, writePipelines()

### Community 26 - "shared/src/index.ts"
Cohesion: 0.17
Nodes (10): savedBy(), viaOf(), local, MONDAY_0830_AMS, Need, Out, pipeline, save() (+2 more)

### Community 27 - "lib/api.ts"
Cohesion: 0.11
Nodes (46): AccountsEditor(), AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines() (+38 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): BUILTIN, findSkills(), headers, here, installGuard(), log(), mcpList(), okName() (+9 more)

### Community 29 - "format.ts"
Cohesion: 0.15
Nodes (19): AgentIsland(), SHORT, WHAT, HistorySheet(), savedByLabel(), what(), SetupGate(), ActivityRun (+11 more)

### Community 30 - "helpers.ts"
Cohesion: 0.11
Nodes (9): MAX_RUN_EVENTS, SENDS_PER_RUN, asRoutine(), rules, NWT, WS, at, post() (+1 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (40): BriefEditor(), StepTools(), TOOL_ICON, WorkspaceConfig, BELOW, compilePlan(), defaultStepBrief(), emptySteps() (+32 more)

### Community 32 - "access.ts"
Cohesion: 0.20
Nodes (9): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), RemoteStatus, ScheduleInput (+1 more)

### Community 33 - "MetricsList.tsx"
Cohesion: 0.56
Nodes (7): metricsReport(), MetricsList(), fmtCount(), METRIC_LABELS, metricsLine(), engagementRate(), engagements()

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "RunStage.tsx"
Cohesion: 0.05
Nodes (64): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+56 more)

### Community 38 - "Every day"
Cohesion: 0.25
Nodes (8): Board, Calendar, Every day, Project switcher, Review, Search, The post drawer, Today

### Community 40 - "db/pipeline-history.ts"
Cohesion: 0.15
Nodes (9): MediaStore, runs(), Data, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted) (+1 more)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Pieces, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.13
Nodes (15): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+7 more)

### Community 43 - "shared/src/index.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, needs(), pipeline (+2 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "stages.ts"
Cohesion: 0.10
Nodes (28): accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+20 more)

### Community 47 - "usage.ts"
Cohesion: 0.21
Nodes (17): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun() (+9 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "runClaude"
Cohesion: 0.29
Nodes (8): API, claudeArgs(), clip(), mcpName(), redact(), runClaude(), toEvents(), usageOf()

### Community 50 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (29): AGENT_TOKEN_PREFIX, AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients() (+21 more)

### Community 51 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 52 - "api/test/pipeline.test.ts"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Where posts go"
Cohesion: 0.33
Nodes (6): Images and video, Results, Scheduler outbox, Unschedule, Weekly learnings, Where posts go

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "routine-client.ts"
Cohesion: 0.12
Nodes (13): ownerOnly(), RunRow, scheduled(), RoutineKind, credentials(), FireResult, RoutineClient, Code graph (graphify) and ponytail (+5 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "views.ts"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.14
Nodes (34): createPost(), EDIT_COLUMNS, editPost(), getPost(), NewPost, PostEdit, PostRow, postsInScheduler() (+26 more)

### Community 62 - "ref_vitest"
Cohesion: 0.15
Nodes (11): publicSettings(), putSetting(), SettingRow, Complete, seedPost(), local, postedWithNumbers(), SAT_9 (+3 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.08
Nodes (32): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), markNotesUsed(), NoteRow (+24 more)

### Community 74 - "scheduler/index.ts"
Cohesion: 0.16
Nodes (15): COLS, insertMetrics(), latestMetrics(), metricsForPost(), MetricsQuery, MetricsReportRow, MetricsRow, postsDueForMetrics() (+7 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "ai-engine.ts"
Cohesion: 0.09
Nodes (22): anthropicComplete(), DEFAULT_MODEL, draftOut, DraftResult, FALLBACK_MODELS, scoreOut, UsageMeter, WEEKLY_SYSTEM (+14 more)

### Community 77 - "StepTools.tsx"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "agent.ts"
Cohesion: 0.07
Nodes (39): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+31 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "Verified against current docs"
Cohesion: 0.17
Nodes (19): ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram(), LinkedIn() (+11 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.08
Nodes (30): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+22 more)

### Community 84 - "src/pipeline-history.ts"
Cohesion: 0.36
Nodes (7): dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), STEP_INFO, WEEKDAYS

### Community 85 - "MediaStore"
Cohesion: 0.13
Nodes (13): bufferMetrics(), 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+5 more)

### Community 86 - "log"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 589 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `read()` connect `Pipelines` to `api/test/pipeline.test.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Setup.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08408408408408409 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06363636363636363 - nodes in this community are weakly interconnected._
- **Should `server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0519774011299435 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._