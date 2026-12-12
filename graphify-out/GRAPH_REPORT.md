# Graph Report - postline  (2026-12-11)

## Corpus Check
- 233 files · ~246,160 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 52 file(s) not represented in the graph (top: .css 47, .example 2, .jsonc 2)

## Summary
- 1756 nodes · 5058 edges · 91 communities (76 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 69 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `07c603d6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- lib/api.ts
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
- projects.ts
- server.ts
- Postline features
- package.json
- ApiError
- access.ts
- Results.tsx
- outbox.ts
- lib/media.ts
- RunPanel.tsx
- runView.ts
- server.ts
- RunStage.tsx
- PipelineSwitcher.tsx
- Setup.tsx
- postline-runner.mjs
- ProjectSettings.tsx
- apply-migrations.ts
- pipeline.ts
- Icon
- format.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- sphere.ts
- Field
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
- agent.ts
- routes/oauth.ts
- db/metrics.ts
- api/test/pipeline.test.ts
- api/tsconfig.json
- Segmented
- createSymbiote
- Postline runner
- scoring.ts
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
- scheduler/index.ts
- StepTools.tsx
- Credits
- ref_vitest
- coverage.ts
- src/skills.ts
- manual-posts.test.ts
- src/pipeline-history.ts
- guard.mjs
- log
- MediaSection.tsx
- fmtAgo
- 7. Optional extras

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 86 edges
2. `Button` - 73 edges
3. `ApiError` - 58 edges
4. `react` - 55 edges
5. `toast()` - 39 edges
6. `PipelineEditor()` - 38 edges
7. `call()` - 34 edges
8. `Sk()` - 31 edges
9. `SkLines()` - 31 edges
10. `Review()` - 31 edges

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

## Communities (91 total, 15 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.20
Nodes (9): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), RemoteStatus, ScheduleInput (+1 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (39): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+31 more)

### Community 2 - "lib/api.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "ApiError"
Cohesion: 0.22
Nodes (13): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+5 more)

### Community 5 - "pipeline-run.ts"
Cohesion: 0.26
Nodes (15): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), describe() (+7 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.09
Nodes (41): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+33 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.13
Nodes (31): ProgressBar(), LIMITS, PlatformPreview(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post (+23 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.09
Nodes (40): ButtonProps, IconButtonProps, Kbd(), AccentPicker(), MiniApp(), SceneTiles(), Swatch, Icon() (+32 more)

### Community 10 - "secrets.ts"
Cohesion: 0.13
Nodes (25): deleteSetting(), getSetting(), settingsFor(), AI_ENGINES, AiEngine, aiEngineOf(), DEFAULT_QUEUE_LIMIT, envRoutine() (+17 more)

### Community 11 - "Setup.tsx"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "projects.ts"
Cohesion: 0.10
Nodes (32): accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+24 more)

### Community 14 - "server.ts"
Cohesion: 0.08
Nodes (61): AgentIsland(), SHORT, WHAT, CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime() (+53 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ApiError"
Cohesion: 0.09
Nodes (30): addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+22 more)

### Community 18 - "access.ts"
Cohesion: 0.07
Nodes (37): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+29 more)

### Community 19 - "Results.tsx"
Cohesion: 0.15
Nodes (26): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+18 more)

### Community 20 - "outbox.ts"
Cohesion: 0.07
Nodes (37): ownerOnly(), insertMetrics(), postsDueForMetrics(), createPost(), EDIT_COLUMNS, getPost(), listPosts(), NewPost (+29 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.06
Nodes (59): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+51 more)

### Community 22 - "RunPanel.tsx"
Cohesion: 0.23
Nodes (13): ICON, RunPanel(), Drawer(), fmtTime(), useRun(), ItemKind, RUN_STAGES, Body() (+5 more)

### Community 23 - "runView.ts"
Cohesion: 0.14
Nodes (18): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+10 more)

### Community 24 - "server.ts"
Cohesion: 0.24
Nodes (11): checksFor(), Account, guardrailCheck(), MEDIA_FORMATS, PLATFORM_NAME, postChecks, RuleCheckResult, defaultProjectRules() (+3 more)

### Community 25 - "RunStage.tsx"
Cohesion: 0.17
Nodes (19): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+11 more)

### Community 26 - "PipelineSwitcher.tsx"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 27 - "Setup.tsx"
Cohesion: 0.06
Nodes (76): factLines(), ProjectSettings(), Section(), SECTIONS, AccountsEditor(), AiFields(), AiForm(), KINDS (+68 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "ProjectSettings.tsx"
Cohesion: 0.11
Nodes (50): Composer(), FILTERS, NoteRow(), NotesPanel(), BriefEditor(), HandoffField(), LibrarySheet(), NotesStepBody() (+42 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.07
Nodes (45): TOOL_ICON, WorkspaceConfig, BELOW, BRIEF_FROM_SETTINGS, compilePlan(), defaultStepBrief(), emptySteps(), FRESH (+37 more)

### Community 32 - "Icon"
Cohesion: 0.20
Nodes (8): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, PROJECT_ACCENTS

### Community 33 - "format.ts"
Cohesion: 0.18
Nodes (13): Coverage(), dayNum(), platformName(), PLATFORMS, Channel, compact, day, fmtDay() (+5 more)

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

### Community 38 - "Field"
Cohesion: 0.20
Nodes (8): currency, Format, FORMATS, platformLimitsSchema, PLATFORMS, ProjectAccent, projectRulesSchema, shortText

### Community 40 - "db/pipeline-history.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 41 - "Architecture"
Cohesion: 0.12
Nodes (14): runs(), A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard (+6 more)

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
Cohesion: 0.19
Nodes (10): asRoutine(), call(), addNote(), json(), list(), Note, at, post() (+2 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "agent.ts"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 50 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (28): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken() (+20 more)

### Community 51 - "db/metrics.ts"
Cohesion: 0.17
Nodes (10): bufferMetrics(), 2026-12-04, 2026-12-11, Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform (+2 more)

### Community 52 - "api/test/pipeline.test.ts"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Segmented"
Cohesion: 0.17
Nodes (14): AgentLine(), AgentNode, whenText(), Studio, Actions, AgentView, LiveTab(), pipelineName() (+6 more)

### Community 55 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "scoring.ts"
Cohesion: 0.11
Nodes (18): setScore(), applyScore(), Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it), computeScore(), passesThreshold() (+10 more)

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
Cohesion: 0.09
Nodes (35): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+27 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.14
Nodes (12): publicSettings(), putSetting(), SettingRow, Complete, NWT, seedPost(), WS, local (+4 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.08
Nodes (30): listPostMedia(), addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+22 more)

### Community 74 - "StepTools.tsx"
Cohesion: 0.18
Nodes (19): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, MetricsList() (+11 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "scheduler/index.ts"
Cohesion: 0.24
Nodes (4): bare(), matchByHandle(), postizBase(), PostizScheduler

### Community 77 - "StepTools.tsx"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "ref_vitest"
Cohesion: 0.23
Nodes (8): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, DEFAULT_PIPELINE

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 82 - "src/skills.ts"
Cohesion: 0.13
Nodes (16): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, Skill (+8 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "src/pipeline-history.ts"
Cohesion: 0.36
Nodes (7): dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), STEP_INFO, WEEKDAYS

### Community 85 - "guard.mjs"
Cohesion: 0.40
Nodes (5): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, SlopFlag

### Community 86 - "log"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 88 - "MediaSection.tsx"
Cohesion: 0.48
Nodes (6): SettingGroup(), UsageMeter(), fmtBytes(), fmtCount(), KEY, MediaSection()

### Community 89 - "fmtAgo"
Cohesion: 0.67
Nodes (5): HistorySheet(), savedByLabel(), what(), fmtAgo(), usePipelineVersions()

### Community 90 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 577 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `read()` connect `Pipelines` to `api/test/pipeline.test.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08084163898117387 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `check-css.mjs`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `PipelineEditor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09494949494949495 - nodes in this community are weakly interconnected._
- **Should `PostDrawer.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1349527665317139 - nodes in this community are weakly interconnected._