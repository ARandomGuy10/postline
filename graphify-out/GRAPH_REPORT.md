# Graph Report - postline  (2026-12-14)

## Corpus Check
- 250 files · ~281,884 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 54 file(s) not represented in the graph (top: .css 49, .example 2, .jsonc 2)

## Summary
- 1921 nodes · 5624 edges · 85 communities (70 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 80 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9f4a5dce`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/api.ts
- Settings.tsx
- server.ts
- web/package.json
- toast
- Studio.tsx
- PipelineEditor.tsx
- Icon
- 0001_init.sql
- src/capture.ts
- config.ts
- Driving Postline from your own agent (MCP)
- api/package.json
- ui/index.ts
- agent.ts
- Postline features
- package.json
- setup.ts
- views.ts
- cron.ts
- tools.ts
- lib/media.ts
- main.tsx
- usage.ts
- posts.ts
- topups.test.ts
- shared/src/index.ts
- Button
- postline-runner.mjs
- format.ts
- queries.ts
- pipeline.ts
- outbox.ts
- shared/test/pipeline.test.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- RunStage.tsx
- rules.ts
- README.md
- How Postline is sold
- Architecture
- Pipelines
- legs.test.ts
- Commands
- slop.ts
- apply-migrations.ts
- web/tsconfig.json
- routes/oauth.ts
- call
- api/tsconfig.json
- Postline runner
- CLAUDE.md
- shared/tsconfig.json
- Postline
- Ponytail
- ref_vitest
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- Backlog
- ApiError
- Credits
- runs.ts
- coverage.ts
- checks.ts
- src/skills.ts
- 7. Optional extras
- Pipeline
- scheduler/index.ts
- db/skills.ts
- db/metrics.ts
- StepTools.tsx

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 95 edges
2. `Button` - 77 edges
3. `ApiError` - 63 edges
4. `react` - 58 edges
5. `toast()` - 43 edges
6. `call()` - 42 edges
7. `PipelineEditor()` - 41 edges
8. `Sk()` - 31 edges
9. `SkLines()` - 31 edges
10. `Review()` - 31 edges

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

## Communities (85 total, 15 thin omitted)

### Community 0 - "lib/api.ts"
Cohesion: 0.10
Nodes (21): FORMAT_ICON, PlatformPreviewProps, ScoreBar(), Account, Activity, AgentToken, AiEngine, ConnectRequest (+13 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (39): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+31 more)

### Community 2 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (40): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+32 more)

### Community 4 - "toast"
Cohesion: 0.08
Nodes (52): CaptureForm(), CaptureSheet(), useCapture(), NAV, Overlays(), ProjectSwitcher(), Shell(), Composer() (+44 more)

### Community 5 - "Studio.tsx"
Cohesion: 0.10
Nodes (45): AgentLine(), AgentNode, NotesPanel(), PostCard(), ResultRow(), EmptyHero(), Ghost(), SearchBox() (+37 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (39): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HandoffField() (+31 more)

### Community 7 - "Icon"
Cohesion: 0.12
Nodes (40): RequestChangesSheet(), Icon(), ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText() (+32 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (43): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+35 more)

### Community 9 - "src/capture.ts"
Cohesion: 0.08
Nodes (28): NewNote, NoteRow, CAPTURE_HOME, CaptureRedirect(), fmtCount(), LinkFacts(), CaptureInput, Note (+20 more)

### Community 10 - "config.ts"
Cohesion: 0.12
Nodes (23): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, aiEngineOf(), DEFAULT_QUEUE_LIMIT, envRoutine(), K (+15 more)

### Community 11 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.17
Nodes (12): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+4 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "ui/index.ts"
Cohesion: 0.10
Nodes (34): ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch, Segmented() (+26 more)

### Community 14 - "agent.ts"
Cohesion: 0.17
Nodes (13): addUsage(), parse(), plain(), plainText(), AGENT_POST_FIELDS, enrichReport, hits, learningsBody (+5 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (40): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+32 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "setup.ts"
Cohesion: 0.09
Nodes (34): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), accountPlatform(), AccountRow (+26 more)

### Community 18 - "views.ts"
Cohesion: 0.08
Nodes (35): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+27 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (32): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+24 more)

### Community 20 - "tools.ts"
Cohesion: 0.22
Nodes (7): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (57): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+49 more)

### Community 22 - "main.tsx"
Cohesion: 0.16
Nodes (15): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+7 more)

### Community 23 - "usage.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 24 - "posts.ts"
Cohesion: 0.11
Nodes (22): EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow, STATUS (+14 more)

### Community 25 - "topups.test.ts"
Cohesion: 0.18
Nodes (11): daysCovered(), covered(), local, NOW, off, reels, text, Shipped recently (+3 more)

### Community 26 - "shared/src/index.ts"
Cohesion: 0.13
Nodes (12): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+4 more)

### Community 27 - "Button"
Cohesion: 0.07
Nodes (72): factLines(), ProjectSettings(), Section(), SECTIONS, NamePicker(), AccountsEditor(), AiFields(), AiForm() (+64 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.06
Nodes (38): norm(), verdict(), API, BUILTIN, claudeArgs(), cleanEnrichment(), clip(), enrich() (+30 more)

### Community 29 - "format.ts"
Cohesion: 0.10
Nodes (32): AgentIsland(), SHORT, WHAT, HistorySheet(), savedByLabel(), what(), ICON, RunPanel() (+24 more)

### Community 30 - "queries.ts"
Cohesion: 0.16
Nodes (19): RetryRun(), Leg, RunLegs, STATE, Drawer(), Frame(), FullView(), OverlayProps (+11 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (34): BriefEditor(), BELOW, BRIEF_FROM_SETTINGS, CODE_MODE_TYPES, defaultStepBrief(), emptySteps(), FRESH, HOOKS (+26 more)

### Community 32 - "outbox.ts"
Cohesion: 0.16
Nodes (16): insertMetrics(), postsDueForMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), workspacesWith() (+8 more)

### Community 33 - "shared/test/pipeline.test.ts"
Cohesion: 0.15
Nodes (26): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), compileLegs() (+18 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "RunStage.tsx"
Cohesion: 0.05
Nodes (64): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+56 more)

### Community 38 - "rules.ts"
Cohesion: 0.22
Nodes (8): currency, defaultProjectRules(), Format, FORMATS, platformLimitsSchema, PROJECT_ACCENTS, ProjectAccent, shortText

### Community 40 - "How Postline is sold"
Cohesion: 0.33
Nodes (5): runs(), Data, How Postline is sold, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Pieces, Scheduler adapters, The big picture, The dashboard, The post lifecycle (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "legs.test.ts"
Cohesion: 0.10
Nodes (20): startRun(), getSetting(), getSecret(), routineCredentials(), credentials(), FireResult, ROUTINE_FIRES_PER_HOUR, RoutineClient (+12 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "slop.ts"
Cohesion: 0.40
Nodes (5): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, SlopFlag

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 50 - "routes/oauth.ts"
Cohesion: 0.08
Nodes (32): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+24 more)

### Community 51 - "call"
Cohesion: 0.12
Nodes (21): capture(), claim(), json(), Note, call(), asAgent(), create(), json() (+13 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 56 - "Postline runner"
Cohesion: 0.25
Nodes (7): Keep it running (optional, macOS), One-time setup, Postline runner, Reading captured links, Run it, The run log, What Claude can do

### Community 57 - "CLAUDE.md"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 62 - "ref_vitest"
Cohesion: 0.09
Nodes (21): createScheduledRun(), logSkippedRun(), publicSettings(), putSetting(), SettingRow, Complete, asRoutine(), NWT (+13 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.08
Nodes (30): addNote(), claimEnrichment(), deleteNote(), freshNotes(), getNote(), listNotes(), markNotesUsed(), notePhoto() (+22 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "ApiError"
Cohesion: 0.08
Nodes (48): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+40 more)

### Community 79 - "runs.ts"
Cohesion: 0.10
Nodes (43): activeRunOf(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+35 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "checks.ts"
Cohesion: 0.20
Nodes (14): checksFor(), Tools, currenciesIn(), guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME, postChecks (+6 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "7. Optional extras"
Cohesion: 0.33
Nodes (6): 7. Optional extras, Capture from your phone, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 84 - "Pipeline"
Cohesion: 0.16
Nodes (15): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), PipelineVersion, dayList(), PIPELINE_HISTORY_MAX, PIPELINE_VERSION_ACTIONS (+7 more)

### Community 85 - "scheduler/index.ts"
Cohesion: 0.11
Nodes (18): ownerOnly(), bufferMetrics(), BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform() (+10 more)

### Community 89 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.08
Nodes (34): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, MetricsList() (+26 more)

### Community 94 - "StepTools.tsx"
Cohesion: 0.20
Nodes (9): StepTools(), TOOL_ICON, WorkspaceConfig, RunnerInventory, STEP_TOOLS, StepConfig, StepTool, TOOL_NAME (+1 more)

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 617 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `shared/src/index.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09782608695652174 - nodes in this community are weakly interconnected._
- **Why does `pipelineProblems()` connect `shared/test/pipeline.test.ts` to `toast`, `PipelineEditor.tsx`, `routes/api.ts`, `Pipelines`, `views.ts`, `src/skills.ts`, `pipeline.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07641196013289037 - nodes in this community are weakly interconnected._
- **Why does `Sessions and checks in Postline ("Make and judge")` connect `Pipelines` to `shared/test/pipeline.test.ts`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.04756871035940803 - nodes in this community are weakly interconnected._