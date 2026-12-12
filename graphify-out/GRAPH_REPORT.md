# Graph Report - postline  (2026-12-12)

## Corpus Check
- 232 files · ~250,241 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 51 file(s) not represented in the graph (top: .css 46, .example 2, .jsonc 2)

## Summary
- 1781 nodes · 5179 edges · 91 communities (77 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 68 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6efbb48c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- buffer.ts
- Settings.tsx
- server.ts
- web/package.json
- src/skills.ts
- lib/api.ts
- PipelineEditor.tsx
- queries.ts
- 0001_init.sql
- ui/index.ts
- getSetting
- rules.ts
- api/package.json
- setup.ts
- Calendar.tsx
- Postline features
- package.json
- helpers.ts
- views.ts
- cron.ts
- outbox.ts
- lib/media.ts
- RunLog.tsx
- runView.ts
- runs.ts
- PipelineSwitcher.tsx
- shared/src/index.ts
- Button
- postline-runner.mjs
- toast
- ApiError
- pipeline.ts
- tools.ts
- Results.tsx
- Setting up Postline
- shared/package.json
- compilerOptions
- StepSkills.tsx
- sphere.ts
- README.md
- stages.ts
- Architecture
- Pipelines
- runner-offline.test.ts
- Commands
- RunStage.tsx
- guard.mjs
- call
- web/tsconfig.json
- db/oauth.ts
- routes/oauth.ts
- 2026-12-04
- deploy-live.mjs
- api/tsconfig.json
- Studio.tsx
- MediaStore
- Postline runner
- schedulerFor
- shared/tsconfig.json
- Postline
- Ponytail
- agent.ts
- settings.ts
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- db/metrics.ts
- Backlog
- scheduler/index.ts
- oauth.test.ts
- Credits
- api/test/skills.test.ts
- coverage.ts
- legs.test.ts
- Engine
- manual-posts.test.ts
- createSymbiote
- runClaude
- check-css.mjs
- 7. Optional extras
- weekly.md

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 84 edges
2. `Button` - 71 edges
3. `ApiError` - 62 edges
4. `react` - 55 edges
5. `toast()` - 39 edges
6. `call()` - 37 edges
7. `PipelineEditor()` - 35 edges
8. `SkLines()` - 31 edges
9. `Review()` - 31 edges
10. `useOverlayParam()` - 30 edges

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

## Communities (91 total, 14 thin omitted)

### Community 0 - "buffer.ts"
Cohesion: 0.19
Nodes (9): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), RemoteStatus, ScheduleInput (+1 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (40): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+32 more)

### Community 2 - "server.ts"
Cohesion: 0.16
Nodes (18): requireActor(), workspaceFor(), apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS (+10 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (37): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+29 more)

### Community 4 - "src/skills.ts"
Cohesion: 0.08
Nodes (30): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), skillLookup() (+22 more)

### Community 5 - "lib/api.ts"
Cohesion: 0.08
Nodes (38): factLines(), ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft, ProjectForm(), TextField() (+30 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.12
Nodes (31): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+23 more)

### Community 7 - "queries.ts"
Cohesion: 0.13
Nodes (37): SendBackSheet(), ProgressBar(), PlatformPreview(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post (+29 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.09
Nodes (44): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), NoteRow() (+36 more)

### Community 10 - "getSetting"
Cohesion: 0.15
Nodes (12): getSetting(), getSecret(), routineCredentials(), credentials(), FireResult, ROUTINE_FIRES_PER_HOUR, RoutineClient, configured (+4 more)

### Community 11 - "rules.ts"
Cohesion: 0.06
Nodes (39): scheduled(), checksFor(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access) (+31 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.08
Nodes (36): deleteSetting(), settingsFor(), completeSetup(), getWorkspace(), renameWorkspace(), setupCounts(), WorkspaceRow, AI_ENGINES (+28 more)

### Community 14 - "Calendar.tsx"
Cohesion: 0.35
Nodes (11): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+3 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "helpers.ts"
Cohesion: 0.14
Nodes (10): MAX_RUN_EVENTS, asRoutine(), rules, NWT, seedPost(), local, postedWithNumbers(), SAT_9 (+2 more)

### Community 18 - "views.ts"
Cohesion: 0.07
Nodes (37): AccessClaims, agentFrom(), Caller, keySet(), ownerOnly(), resolveActor(), resolveCaller(), agentTokenFor() (+29 more)

### Community 19 - "cron.ts"
Cohesion: 0.12
Nodes (31): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+23 more)

### Community 20 - "outbox.ts"
Cohesion: 0.15
Nodes (14): insertMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), queueLimitFor(), METRICS_PER_HOUR (+6 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.19
Nodes (17): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+9 more)

### Community 23 - "runView.ts"
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 24 - "runs.ts"
Cohesion: 0.13
Nodes (33): activeRunOf(), addRunEvents(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns(), RunEvent (+25 more)

### Community 25 - "PipelineSwitcher.tsx"
Cohesion: 0.22
Nodes (13): PanelHead(), TriggerPanel(), DAY, NewPipelineSheet(), PipelineSwitcher(), Start, Select(), displayTz() (+5 more)

### Community 26 - "shared/src/index.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+2 more)

### Community 27 - "Button"
Cohesion: 0.10
Nodes (50): AccountsEditor(), AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines() (+42 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): BUILTIN, findSkills(), headers, here, installGuard(), log(), mcpList(), okName() (+9 more)

### Community 29 - "toast"
Cohesion: 0.13
Nodes (32): Composer(), FILTERS, NotesPanel(), IconButton, SettingGroup(), CopyField(), SearchBox(), Segmented() (+24 more)

### Community 30 - "ApiError"
Cohesion: 0.16
Nodes (25): approvedNeedingMedia(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail() (+17 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.07
Nodes (66): Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), TOOL_ICON, BELOW (+58 more)

### Community 32 - "tools.ts"
Cohesion: 0.17
Nodes (10): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, FORMATS (+2 more)

### Community 33 - "Results.tsx"
Cohesion: 0.10
Nodes (38): metricsReport(), MetricsList(), ResultRow(), SetupGate(), Coverage(), dayNum(), platformName(), PLATFORMS (+30 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "StepSkills.tsx"
Cohesion: 0.19
Nodes (21): BriefEditor(), HandoffField(), NotesStepBody(), Shared(), StepPanel(), AddSkillSheet(), skillNames(), SkillRow() (+13 more)

### Community 38 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 40 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 41 - "Architecture"
Cohesion: 0.17
Nodes (11): runs(), A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard (+3 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "runner-offline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 47 - "call"
Cohesion: 0.22
Nodes (10): call(), MediaJson, PNG, usage(), addNote(), json(), list(), Note (+2 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "db/oauth.ts"
Cohesion: 0.17
Nodes (14): sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest(), getClient() (+6 more)

### Community 50 - "routes/oauth.ts"
Cohesion: 0.12
Nodes (11): AGENT_TOKEN_PREFIX, LOOPBACK, OAUTH_SCOPE, origin(), protectedResource(), registration, resourceUrl(), RFC-9728 (+3 more)

### Community 51 - "2026-12-04"
Cohesion: 0.11
Nodes (15): actorFromClaims(), bufferMetrics(), env, 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API (+7 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Studio.tsx"
Cohesion: 0.09
Nodes (24): AgentLine(), AgentNode, whenText(), tabPanelProps(), Tabs(), Toaster(), Studio, useStudio() (+16 more)

### Community 55 - "MediaStore"
Cohesion: 0.18
Nodes (7): MediaStore, Media storage, Shipped recently, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, What hosted SaaS adds later (not now)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "schedulerFor"
Cohesion: 0.22
Nodes (7): schedulerFor(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it), Scheduler adapters

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "agent.ts"
Cohesion: 0.06
Nodes (47): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+39 more)

### Community 62 - "settings.ts"
Cohesion: 0.26
Nodes (5): publicSettings(), putSetting(), SettingRow, WS, seedOtherWorkspace()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.06
Nodes (40): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+32 more)

### Community 74 - "db/metrics.ts"
Cohesion: 0.20
Nodes (11): COLS, latestMetrics(), metricsForPost(), MetricsQuery, MetricsReportRow, MetricsRow, postsDueForMetrics(), METRIC_CHECKPOINTS_H (+3 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "scheduler/index.ts"
Cohesion: 0.31
Nodes (4): bare(), matchByHandle(), postizBase(), PostizScheduler

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "api/test/skills.test.ts"
Cohesion: 0.47
Nodes (4): add(), json(), savePipeline(), SkillOut

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "legs.test.ts"
Cohesion: 0.22
Nodes (8): Complete, LegDeps, agent(), Json, judge, savePipeline(), writeDraft(), Who can call what

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 85 - "runClaude"
Cohesion: 0.33
Nodes (7): API, claudeArgs(), clip(), mcpName(), redact(), runClaude(), toEvents()

### Community 86 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 88 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 89 - "weekly.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 588 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `pipelineProblems()` connect `pipeline.ts` to `PipelineEditor.tsx`, `routes/api.ts`, `Pipelines`, `views.ts`, `PipelineSwitcher.tsx`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07822410147991543 - nodes in this community are weakly interconnected._
- **Why does `Sessions and checks in Postline ("Make and judge")` connect `Pipelines` to `pipeline.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._
- **Should `src/skills.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08403361344537816 - nodes in this community are weakly interconnected._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07729468599033816 - nodes in this community are weakly interconnected._