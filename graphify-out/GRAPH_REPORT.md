# Graph Report - postline  (2026-12-12)

## Corpus Check
- 237 files · ~249,549 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 52 file(s) not represented in the graph (top: .css 47, .example 2, .jsonc 2)

## Summary
- 1777 nodes · 5124 edges · 87 communities (73 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `23ede196`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- server.ts
- web/package.json
- ApiError
- pipeline-run.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- ui/index.ts
- secrets.ts
- Setup.tsx
- api/package.json
- MediaStore
- server.ts
- Postline features
- package.json
- ApiError
- access.ts
- Results.tsx
- outbox.ts
- lib/media.ts
- RunLog.tsx
- runView.ts
- lib/api.ts
- RunStage.tsx
- PipelineSwitcher.tsx
- Setup.tsx
- postline-runner.mjs
- ProjectSettings.tsx
- ref_cloudflare_workers
- pipeline.ts
- helpers.ts
- queries.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- sphere.ts
- PipelineSwitcher.tsx
- README.md
- db/pipeline-history.ts
- Architecture
- Pipelines
- runner-offline.test.ts
- Commands
- Engine
- RunStage.tsx
- checks.ts
- web/tsconfig.json
- runClaude
- routes/oauth.ts
- db/metrics.ts
- api/test/pipeline.test.ts
- api/tsconfig.json
- Studio.tsx
- createSymbiote
- Postline runner
- CLAUDE.md
- shared/tsconfig.json
- views.ts
- Ponytail
- agent.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- StepTools.tsx
- log
- StepTools.tsx
- Credits
- ref_vitest
- coverage.ts
- src/skills.ts
- manual-posts.test.ts
- src/pipeline-history.ts
- log
- 7. Optional extras

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 86 edges
2. `Button` - 73 edges
3. `ApiError` - 59 edges
4. `react` - 55 edges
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

## Communities (87 total, 14 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.14
Nodes (13): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+5 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (40): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+32 more)

### Community 2 - "server.ts"
Cohesion: 0.06
Nodes (47): checksFor(), apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS (+39 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "ApiError"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 5 - "pipeline-run.ts"
Cohesion: 0.17
Nodes (20): skillLookup(), aiEngineOf(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut() (+12 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (34): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+26 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.15
Nodes (31): Icon(), ProgressBar(), StageLabel(), LIMITS, PlatformPreview(), NeedsMedia(), RuleCheck(), ScoreBreakdown() (+23 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.09
Nodes (34): ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch, IconName (+26 more)

### Community 10 - "secrets.ts"
Cohesion: 0.08
Nodes (42): deleteSetting(), getSetting(), settingsFor(), completeSetup(), getWorkspace(), renameWorkspace(), setupCounts(), WorkspaceRow (+34 more)

### Community 11 - "Setup.tsx"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "MediaStore"
Cohesion: 0.15
Nodes (9): MediaStore, runs(), Data, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted) (+1 more)

### Community 14 - "server.ts"
Cohesion: 0.08
Nodes (38): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+30 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ApiError"
Cohesion: 0.08
Nodes (25): addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+17 more)

### Community 18 - "access.ts"
Cohesion: 0.07
Nodes (38): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), ownerOnly(), requireActor(), resolveActor() (+30 more)

### Community 19 - "Results.tsx"
Cohesion: 0.11
Nodes (29): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+21 more)

### Community 20 - "outbox.ts"
Cohesion: 0.13
Nodes (18): insertMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), workspacesWith(), METRICS_PER_HOUR (+10 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.19
Nodes (19): RetryRun(), RunPanel(), Run, fmtDayTime(), fmtTime(), useRetryRun(), Body(), ICON (+11 more)

### Community 23 - "runView.ts"
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 24 - "lib/api.ts"
Cohesion: 0.07
Nodes (33): label(), Row(), lines(), ProjectDraft, Select(), Account, Activity, AgentToken (+25 more)

### Community 25 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 26 - "PipelineSwitcher.tsx"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 27 - "Setup.tsx"
Cohesion: 0.10
Nodes (53): factLines(), ProjectSettings(), Section(), SECTIONS, AccountsEditor(), AiFields(), AiForm(), KINDS (+45 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): BUILTIN, findSkills(), headers, here, installGuard(), log(), mcpList(), okName() (+9 more)

### Community 29 - "ProjectSettings.tsx"
Cohesion: 0.13
Nodes (37): Composer(), BriefEditor(), HandoffField(), NotesStepBody(), PasteSheet(), Shared(), StepPanel(), NewPipelineSheet() (+29 more)

### Community 30 - "ref_cloudflare_workers"
Cohesion: 0.22
Nodes (4): rules, MediaJson, PNG, usage()

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (40): TOOL_ICON, BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, legacySchema (+32 more)

### Community 32 - "helpers.ts"
Cohesion: 0.23
Nodes (5): asRoutine(), NWT, seedPost(), configured, seedOtherWorkspace()

### Community 33 - "queries.ts"
Cohesion: 0.13
Nodes (21): HistorySheet(), savedByLabel(), what(), SetupGate(), compact, day, fmtDay(), makeDay() (+13 more)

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
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 38 - "PipelineSwitcher.tsx"
Cohesion: 0.22
Nodes (8): DAY, Start, PipelineVersion, useCreatePipeline(), Pipeline, PIPELINES_MAX, TEMPLATES, Weekday

### Community 40 - "db/pipeline-history.ts"
Cohesion: 0.09
Nodes (23): approvedNeedingMedia(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow (+15 more)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Pieces, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.13
Nodes (15): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+7 more)

### Community 43 - "runner-offline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 47 - "checks.ts"
Cohesion: 0.24
Nodes (10): MAX_RUN_EVENTS, call(), addNote(), json(), list(), Note, at, post() (+2 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "runClaude"
Cohesion: 0.29
Nodes (8): API, claudeArgs(), clip(), mcpName(), redact(), runClaude(), toEvents(), usageOf()

### Community 50 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (29): AGENT_TOKEN_PREFIX, AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients() (+21 more)

### Community 51 - "db/metrics.ts"
Cohesion: 0.13
Nodes (13): bufferMetrics(), 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+5 more)

### Community 52 - "api/test/pipeline.test.ts"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Studio.tsx"
Cohesion: 0.09
Nodes (52): AgentIsland(), SHORT, WHAT, AgentLine(), AgentNode, NAV, Overlays(), ProjectSwitcher() (+44 more)

### Community 55 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "CLAUDE.md"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "views.ts"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "agent.ts"
Cohesion: 0.08
Nodes (53): addLearnings(), resultsTable(), weekOf(), createPost(), editPost(), getPost(), setScore(), transition() (+45 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.16
Nodes (10): publicSettings(), putSetting(), SettingRow, Complete, WS, local, postedWithNumbers(), SAT_9 (+2 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.06
Nodes (48): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), markNotesUsed(), NoteRow (+40 more)

### Community 74 - "StepTools.tsx"
Cohesion: 0.18
Nodes (19): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+11 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 77 - "StepTools.tsx"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "ref_vitest"
Cohesion: 0.20
Nodes (8): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, DEFAULT_PIPELINE

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 82 - "src/skills.ts"
Cohesion: 0.13
Nodes (15): STEP_TYPES, StepType, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX (+7 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "src/pipeline-history.ts"
Cohesion: 0.36
Nodes (7): dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), STEP_INFO, WEEKDAYS

### Community 86 - "log"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 90 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 580 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Postline features` connect `Postline features` to `README.md`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13636363636363635 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `api/test/pipeline.test.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07822410147991543 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `check-css.mjs`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05513784461152882 - nodes in this community are weakly interconnected._