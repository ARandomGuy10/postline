# Graph Report - postline  (2026-12-12)

## Corpus Check
- 230 files · ~243,694 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 51 file(s) not represented in the graph (top: .css 46, .example 2, .jsonc 2)

## Summary
- 1746 nodes · 5030 edges · 87 communities (74 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `692544df`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- lib/api.ts
- main.tsx
- db/skills.ts
- pipeline-run.ts
- PipelineEditor.tsx
- queries.ts
- 0001_init.sql
- ui/index.ts
- config.ts
- Driving Postline from your own agent (MCP)
- api/package.json
- setup.ts
- SkLines
- Postline features
- package.json
- helpers.ts
- views.ts
- cron.ts
- posts.ts
- lib/media.ts
- RunLog.tsx
- runView.ts
- PlatformPreview.tsx
- sphere.ts
- RunStage.tsx
- Button
- postline-runner.mjs
- StepSkills.tsx
- ref_vitest
- pipeline.ts
- dependencies
- format.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- Architecture
- MetricsList.tsx
- README.md
- stages.ts
- MediaStore
- Pipelines
- shared/src/index.ts
- Commands
- Engine
- guard.mjs
- call
- web/tsconfig.json
- log
- routes/oauth.ts
- 2026-12-04
- deploy-live.mjs
- api/tsconfig.json
- Studio.tsx
- media.test.ts
- Postline runner
- RoutineClient
- shared/tsconfig.json
- Postline
- Ponytail
- agent.ts
- learnings.test.ts
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- db/metrics.ts
- Backlog
- createSymbiote
- oauth.test.ts
- Credits
- devDependencies
- coverage.ts
- scripts
- src/skills.ts
- manual-posts.test.ts
- 7. Optional extras
- check-css.mjs

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 89 edges
2. `Button` - 71 edges
3. `ApiError` - 58 edges
4. `react` - 56 edges
5. `toast()` - 39 edges
6. `PipelineEditor()` - 35 edges
7. `call()` - 34 edges
8. `SkLines()` - 31 edges
9. `Review()` - 31 edges
10. `useOverlayParam()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `Milestone 1: scaffold (2026-12-04)` --references--> `transition()`  [INFERRED]
  CHANGELOG.md → apps/api/src/db/posts.ts
- `The post lifecycle` --references--> `transition()`  [INFERRED]
  docs/ARCHITECTURE.md → apps/api/src/db/posts.ts
- `Next up` --references--> `Scheduler`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/scheduler/types.ts
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts
- `UI rules (check every screen before showing it)` --references--> `FoldRow()`  [INFERRED]
  CLAUDE.md → apps/web/src/components/ui/Misc.tsx

## Import Cycles
- None detected.

## Communities (87 total, 13 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.13
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (37): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+29 more)

### Community 2 - "lib/api.ts"
Cohesion: 0.08
Nodes (27): ProjectDraft, Activity, AgentToken, AiEngine, ApiError, ConnectRequest, Learning, MetricsReport (+19 more)

### Community 3 - "main.tsx"
Cohesion: 0.09
Nodes (17): @postline/shared, vitest, name, private, type, version, Toaster(), queryClient (+9 more)

### Community 4 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 5 - "pipeline-run.ts"
Cohesion: 0.14
Nodes (22): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), local (+14 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (38): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+30 more)

### Community 7 - "queries.ts"
Cohesion: 0.15
Nodes (27): RequestChangesSheet(), ProgressBar(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), keys, useEditPost() (+19 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.07
Nodes (61): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), LibrarySheet() (+53 more)

### Community 10 - "config.ts"
Cohesion: 0.13
Nodes (25): RunRow, getSetting(), settingsFor(), AiEngine, aiEngineOf(), DEFAULT_QUEUE_LIMIT, envRoutine(), getSecret() (+17 more)

### Community 11 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.07
Nodes (39): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), accountPlatform(), AccountRow (+31 more)

### Community 14 - "SkLines"
Cohesion: 0.18
Nodes (25): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+17 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "helpers.ts"
Cohesion: 0.16
Nodes (7): MAX_RUN_EVENTS, asRoutine(), rules, NWT, at, post(), configured

### Community 18 - "views.ts"
Cohesion: 0.08
Nodes (34): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+26 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (38): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+30 more)

### Community 20 - "posts.ts"
Cohesion: 0.11
Nodes (25): insertMetrics(), approvedNeedingMedia(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostRow (+17 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.28
Nodes (12): RunPanel(), fmtTime(), useRun(), get(), setAppearance(), useAppearance(), Body(), ICON (+4 more)

### Community 23 - "runView.ts"
Cohesion: 0.13
Nodes (20): ICON, Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE (+12 more)

### Community 24 - "PlatformPreview.tsx"
Cohesion: 0.06
Nodes (45): checksFor(), ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram() (+37 more)

### Community 25 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 26 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 27 - "Button"
Cohesion: 0.09
Nodes (61): AccountsEditor(), AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines() (+53 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "StepSkills.tsx"
Cohesion: 0.12
Nodes (36): BriefEditor(), HandoffField(), NotesStepBody(), PasteSheet(), Shared(), StepPanel(), DAY, NewPipelineSheet() (+28 more)

### Community 30 - "ref_vitest"
Cohesion: 0.18
Nodes (3): seedPost(), postedWithNumbers(), seedOtherWorkspace()

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (42): BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue(), isTimeZone() (+34 more)

### Community 32 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+3 more)

### Community 33 - "format.ts"
Cohesion: 0.18
Nodes (13): SetupGate(), Coverage(), dayNum(), platformName(), PLATFORMS, Channel, compact, day (+5 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, MCP server, Pieces, Scheduler adapters, The big picture, The dashboard, The post lifecycle (+2 more)

### Community 38 - "MetricsList.tsx"
Cohesion: 0.56
Nodes (7): metricsReport(), MetricsList(), fmtCount(), METRIC_LABELS, metricsLine(), engagementRate(), engagements()

### Community 40 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 41 - "MediaStore"
Cohesion: 0.15
Nodes (9): MediaStore, runs(), Data, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted) (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.13
Nodes (15): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+7 more)

### Community 43 - "shared/src/index.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, needs(), pipeline (+2 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 47 - "call"
Cohesion: 0.23
Nodes (11): call(), addNote(), json(), list(), Note, post(), setupState(), add() (+3 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 50 - "routes/oauth.ts"
Cohesion: 0.05
Nodes (49): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+41 more)

### Community 51 - "2026-12-04"
Cohesion: 0.17
Nodes (10): bufferMetrics(), 2026-12-04, 2026-12-11, Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform (+2 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Studio.tsx"
Cohesion: 0.09
Nodes (41): AgentLine(), AgentNode, Composer(), FILTERS, NoteRow(), NotesPanel(), whenText(), RetryRun() (+33 more)

### Community 55 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "RoutineClient"
Cohesion: 0.13
Nodes (11): ownerOnly(), RoutineClient, Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard, Milestone 3: routine API (2026-12-04), Code graph (graphify) and ponytail, Commands (+3 more)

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
Cohesion: 0.07
Nodes (60): addLearnings(), resultsTable(), weekOf(), markNotesUsed(), createPost(), editPost(), getPost(), setScore() (+52 more)

### Community 62 - "learnings.test.ts"
Cohesion: 0.20
Nodes (7): publicSettings(), putSetting(), SettingRow, Complete, WS, local, SAT_9

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.08
Nodes (28): LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, listPostMedia(), addNote(), deleteNote() (+20 more)

### Community 74 - "db/metrics.ts"
Cohesion: 0.18
Nodes (13): COLS, latestMetrics(), metricsForPost(), MetricsQuery, MetricsReportRow, MetricsRow, postsDueForMetrics(), MetricsCapture (+5 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @types/react, @types/react-dom, vite, @vitejs/plugin-react, vitest

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, preview, test, typecheck

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 86 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 579 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12834224598930483 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `learnings.test.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07439024390243902 - nodes in this community are weakly interconnected._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08172043010752689 - nodes in this community are weakly interconnected._
- **Should `main.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09333333333333334 - nodes in this community are weakly interconnected._