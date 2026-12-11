# Graph Report - postline  (2026-12-11)

## Corpus Check
- 231 files · ~245,723 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 52 file(s) not represented in the graph (top: .css 47, .example 2, .jsonc 2)

## Summary
- 1754 nodes · 5047 edges · 95 communities (81 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 68 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0d6fe93c`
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
- ref_vitest
- access.ts
- Results.tsx
- outbox.ts
- lib/media.ts
- RunPanel.tsx
- agent.ts
- server.ts
- access.ts
- PipelineSwitcher.tsx
- Setup.tsx
- postline-runner.mjs
- ProjectSettings.tsx
- ref_cloudflare_workers
- pipeline.ts
- Icon
- queries.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- runs.ts
- Field
- README.md
- db/pipeline-history.ts
- Architecture
- Pipelines
- runner-offline.test.ts
- Commands
- deploy-live.mjs
- RunStage.tsx
- checks.ts
- web/tsconfig.json
- agent.ts
- routes/oauth.ts
- db/metrics.ts
- api/test/pipeline.test.ts
- api/tsconfig.json
- Segmented
- media.test.ts
- Postline runner
- src/score.ts
- shared/tsconfig.json
- views.ts
- Ponytail
- src/score.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- StepTools.tsx
- log
- src/pipeline-history.ts
- StepTools.tsx
- Credits
- Backlog
- coverage.ts
- Engine
- src/skills.ts
- manual-posts.test.ts
- createSymbiote
- guard.mjs
- log
- deploy-live.mjs
- How Postline is sold
- api/test/skills.test.ts
- stepTools
- check-css.mjs
- Changelog
- compilePlan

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
- `Scheduler adapters (`apps/api/src/scheduler/`)` --references--> `createPost()`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/db/posts.ts
- `Next up` --references--> `Scheduler`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/scheduler/types.ts
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts

## Import Cycles
- None detected.

## Communities (95 total, 14 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.11
Nodes (18): MetricsReportRow, bufferMetrics(), BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform() (+10 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.06
Nodes (50): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+42 more)

### Community 2 - "lib/api.ts"
Cohesion: 0.08
Nodes (27): ChannelMatcher(), label(), Row(), Activity, ActivityRun, AgentToken, ApiError, ConnectRequest (+19 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "ApiError"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 5 - "pipeline-run.ts"
Cohesion: 0.27
Nodes (13): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), parsePipeline() (+5 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (41): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), BriefEditor(), DAY (+33 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.16
Nodes (26): LIMITS, PlatformPreview(), postText(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Media (+18 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.11
Nodes (28): ButtonProps, IconButtonProps, Coverage(), dayNum(), platformName(), PLATFORMS, TextAreaProps, TextInputProps (+20 more)

### Community 10 - "secrets.ts"
Cohesion: 0.50
Nodes (7): putSecret(), aad(), aesKey(), b64decode(), b64encode(), decryptSetting(), encryptSetting()

### Community 11 - "Setup.tsx"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "projects.ts"
Cohesion: 0.09
Nodes (32): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), accountPlatform(), AccountRow (+24 more)

### Community 14 - "server.ts"
Cohesion: 0.16
Nodes (24): PostListQuery, CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt (+16 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.21
Nodes (5): asRoutine(), NWT, seedPost(), postedWithNumbers(), seedOtherWorkspace()

### Community 18 - "access.ts"
Cohesion: 0.08
Nodes (35): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+27 more)

### Community 19 - "Results.tsx"
Cohesion: 0.11
Nodes (31): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+23 more)

### Community 20 - "outbox.ts"
Cohesion: 0.08
Nodes (29): COLS, insertMetrics(), latestMetrics(), metricsForPost(), MetricsQuery, MetricsRow, postsDueForMetrics(), postsInScheduler() (+21 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (57): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+49 more)

### Community 22 - "RunPanel.tsx"
Cohesion: 0.40
Nodes (5): ICON, RunPanel(), fmtTime(), ItemKind, RUN_STAGES

### Community 23 - "agent.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 24 - "server.ts"
Cohesion: 0.06
Nodes (49): checksFor(), apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS (+41 more)

### Community 25 - "access.ts"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 26 - "PipelineSwitcher.tsx"
Cohesion: 0.23
Nodes (10): DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), Opt, OptionCards(), useCreatePipeline() (+2 more)

### Community 27 - "Setup.tsx"
Cohesion: 0.25
Nodes (14): WorkspaceForm(), BrandMark(), StepBars(), useProjects(), Done(), firstOpen(), Head(), HOW (+6 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "ProjectSettings.tsx"
Cohesion: 0.24
Nodes (15): factLines(), ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft, ProjectForm(), Segmented() (+7 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.10
Nodes (27): BELOW, BRIEF_FROM_SETTINGS, defaultStepBrief(), emptySteps(), FRESH, HOOKS, isTimeZone(), legacySchema (+19 more)

### Community 32 - "Icon"
Cohesion: 0.14
Nodes (41): Composer(), FILTERS, NoteRow(), NotesPanel(), HistorySheet(), savedByLabel(), what(), LibrarySheet() (+33 more)

### Community 33 - "queries.ts"
Cohesion: 0.08
Nodes (40): metricsReport(), MetricsList(), ResultRow(), SetupGate(), EmptyState(), SectionLabel(), Sk(), StatTile() (+32 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "runs.ts"
Cohesion: 0.09
Nodes (39): addRunEvents(), claimLocalRun(), createScheduledRun(), getRun(), logSkippedRun(), logSkippedWeekly(), MAX_RUN_EVENTS, RunEvent (+31 more)

### Community 38 - "Field"
Cohesion: 0.47
Nodes (8): Field(), TextField(), tzCity(), useSetup(), clock(), WorkspaceForm(), WorkspaceSection(), zoneOptions()

### Community 40 - "db/pipeline-history.ts"
Cohesion: 0.19
Nodes (12): TransitionInput, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages(), PRE_SCHEDULER, ROUTINE_STAGES (+4 more)

### Community 41 - "Architecture"
Cohesion: 0.22
Nodes (8): A research run, end to end, Architecture, MCP server, The big picture, The dashboard, The post lifecycle, Who can call what, Why these choices

### Community 42 - "Pipelines"
Cohesion: 0.13
Nodes (15): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+7 more)

### Community 43 - "runner-offline.test.ts"
Cohesion: 0.17
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, needs(), pipeline (+2 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.18
Nodes (22): AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), KEY_HELP (+14 more)

### Community 46 - "RunStage.tsx"
Cohesion: 0.11
Nodes (26): RetryRun(), Run, RunEvent, RunPost, useRetryRun(), useRun(), buildRail(), classify() (+18 more)

### Community 47 - "checks.ts"
Cohesion: 0.27
Nodes (9): call(), addNote(), json(), list(), Note, at, post(), post() (+1 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "agent.ts"
Cohesion: 0.19
Nodes (20): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), Kbd() (+12 more)

### Community 50 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (24): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+16 more)

### Community 51 - "db/metrics.ts"
Cohesion: 0.15
Nodes (12): 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint, Cloudflare Access JWT (+4 more)

### Community 52 - "api/test/pipeline.test.ts"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Segmented"
Cohesion: 0.15
Nodes (21): AgentLine(), AgentNode, tabPanelProps(), Tabs(), useStudio(), Settings(), Actions, AgentView (+13 more)

### Community 55 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "src/score.ts"
Cohesion: 0.09
Nodes (21): ownerOnly(), scheduled(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it), Pieces (+13 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "views.ts"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "src/score.ts"
Cohesion: 0.09
Nodes (50): addLearnings(), resultsTable(), weekOf(), markNotesUsed(), createPost(), EDIT_COLUMNS, editPost(), getPost() (+42 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.20
Nodes (7): publicSettings(), putSetting(), SettingRow, Complete, WS, local, SAT_9

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.07
Nodes (36): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+28 more)

### Community 74 - "StepTools.tsx"
Cohesion: 0.27
Nodes (9): NamePicker(), StepTools(), TOOL_ICON, Chip(), STEP_TOOLS, StepConfig, StepTool, TOOL_NAME (+1 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "src/pipeline-history.ts"
Cohesion: 0.36
Nodes (7): dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), STEP_INFO, WEEKDAYS

### Community 77 - "StepTools.tsx"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "Backlog"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 86 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 88 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 89 - "How Postline is sold"
Cohesion: 0.33
Nodes (5): runs(), Data, How Postline is sold, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted)

### Community 90 - "api/test/skills.test.ts"
Cohesion: 0.47
Nodes (4): add(), json(), savePipeline(), SkillOut

### Community 91 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 92 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 93 - "Changelog"
Cohesion: 0.50
Nodes (3): Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard

### Community 94 - "compilePlan"
Cohesion: 0.67
Nodes (4): compilePlan(), runSkillIds(), skillLine(), stepSkillIds()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 577 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11201079622132254 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `check-css.mjs`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06363636363636363 - nodes in this community are weakly interconnected._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07956989247311828 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._