# Graph Report - postline  (2026-12-12)

## Corpus Check
- 238 files · ~250,262 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 52 file(s) not represented in the graph (top: .css 47, .example 2, .jsonc 2)

## Summary
- 1786 nodes · 5154 edges · 92 communities (76 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 73 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b43277ec`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Setup.tsx
- Settings.tsx
- rules.ts
- web/package.json
- ApiError
- server.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- ui/index.ts
- Studio.tsx
- Setup.tsx
- api/package.json
- projects.ts
- Board.tsx
- Postline features
- package.json
- ApiError
- api/src/index.ts
- Results.tsx
- posts.ts
- lib/media.ts
- RunLog.tsx
- ai-engine.ts
- config.ts
- runView.ts
- shared/src/index.ts
- lib/api.ts
- postline-runner.mjs
- Button
- ref_cloudflare_workers
- pipeline.ts
- access.ts
- setup.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- RunStage.tsx
- pipeline-run.ts
- README.md
- db/pipeline-history.ts
- Architecture
- Pipelines
- src/score.ts
- Commands
- stages.ts
- RunStage.tsx
- usage.ts
- web/tsconfig.json
- secrets.ts
- routes/oauth.ts
- Engine
- api/test/pipeline.test.ts
- api/tsconfig.json
- Results.tsx
- createSymbiote
- Postline runner
- CLAUDE.md
- shared/tsconfig.json
- views.ts
- Ponytail
- agent.ts
- ref_vitest
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- scheduler/index.ts
- log
- runClaude
- StepTools.tsx
- Credits
- RunPanel.tsx
- coverage.ts
- Verified against current docs
- src/skills.ts
- 2026-12-04
- src/pipeline-history.ts
- MediaStore
- log
- Settings.tsx
- 7. Optional extras
- Changelog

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

## Communities (92 total, 16 thin omitted)

### Community 0 - "Setup.tsx"
Cohesion: 0.09
Nodes (48): AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), ChannelMatcher() (+40 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.11
Nodes (21): Accent, angleVars(), applyAppearance(), darkQuery(), DEFAULT_APPEARANCE, Gradient, GRADIENTS, initAppearance() (+13 more)

### Community 2 - "rules.ts"
Cohesion: 0.10
Nodes (26): checksFor(), ProjectDraft, Account, guardrailCheck(), MEDIA_FORMATS, PLATFORM_NAME, postChecks, RuleCheckResult (+18 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (37): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+29 more)

### Community 4 - "ApiError"
Cohesion: 0.15
Nodes (21): factLines(), ProjectSettings(), Section(), SECTIONS, AddSkillSheet(), SkillRow(), AccountsEditor(), lines() (+13 more)

### Community 5 - "server.ts"
Cohesion: 0.11
Nodes (25): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+17 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.09
Nodes (41): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HandoffField() (+33 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.09
Nodes (53): AgentIsland(), SHORT, WHAT, NAV, Overlays(), BriefEditor(), NewPipelineSheet(), Kbd() (+45 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.12
Nodes (38): ProjectSwitcher(), Shell(), FILTERS, NoteRow(), NotesPanel(), StepSkills(), NamePicker(), StepTools() (+30 more)

### Community 10 - "Studio.tsx"
Cohesion: 0.10
Nodes (28): AgentLine(), AgentNode, HistorySheet(), savedByLabel(), what(), DAY, PipelineSwitcher(), Start (+20 more)

### Community 11 - "Setup.tsx"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "projects.ts"
Cohesion: 0.16
Nodes (17): accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+9 more)

### Community 14 - "Board.tsx"
Cohesion: 0.15
Nodes (24): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+16 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ApiError"
Cohesion: 0.12
Nodes (27): addRunEvents(), createScheduledRun(), getRun(), logSkippedRun(), logSkippedWeekly(), RunEvent, RunEventType, RunPost (+19 more)

### Community 18 - "api/src/index.ts"
Cohesion: 0.15
Nodes (13): AppEnv, DEFAULT_WORKSPACE, Env, app, agent, api, oauth, oauthApi (+5 more)

### Community 19 - "Results.tsx"
Cohesion: 0.08
Nodes (41): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+33 more)

### Community 20 - "posts.ts"
Cohesion: 0.11
Nodes (25): EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow, postsInScheduler() (+17 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (53): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+45 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.19
Nodes (18): RetryRun(), RunPanel(), RunStage(), Drawer(), Frame(), FullView(), OverlayProps, useModal() (+10 more)

### Community 23 - "ai-engine.ts"
Cohesion: 0.11
Nodes (21): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+13 more)

### Community 24 - "config.ts"
Cohesion: 0.10
Nodes (21): approvedNeedingMedia(), deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, aiEngineOf(), aiReady(), DEFAULT_QUEUE_LIMIT (+13 more)

### Community 25 - "runView.ts"
Cohesion: 0.16
Nodes (16): RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun(), host() (+8 more)

### Community 26 - "shared/src/index.ts"
Cohesion: 0.10
Nodes (16): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+8 more)

### Community 27 - "lib/api.ts"
Cohesion: 0.09
Nodes (20): LIMITS, Activity, AgentToken, AiEngine, ConnectRequest, Learning, Media, MetricsReport (+12 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): BUILTIN, findSkills(), headers, here, installGuard(), log(), mcpList(), okName() (+9 more)

### Community 29 - "Button"
Cohesion: 0.12
Nodes (33): Composer(), SkillSheet(), Button, SettingGroup(), CopyField(), EmptyState(), FoldRow(), PageSize (+25 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (39): BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isTimeZone(), legacySchema (+31 more)

### Community 32 - "access.ts"
Cohesion: 0.17
Nodes (17): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+9 more)

### Community 33 - "setup.ts"
Cohesion: 0.14
Nodes (16): AGENT_TOKEN_PREFIX, ownerOnly(), completeSetup(), getWorkspace(), renameWorkspace(), setupCounts(), WorkspaceRow, channelId (+8 more)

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
Cohesion: 0.12
Nodes (33): clamp(), Frame, Geo, Pointer, stageGeo(), hex(), mix(), Pal (+25 more)

### Community 38 - "pipeline-run.ts"
Cohesion: 0.26
Nodes (15): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), describe() (+7 more)

### Community 40 - "db/pipeline-history.ts"
Cohesion: 0.33
Nodes (5): runs(), Data, How Postline is sold, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted)

### Community 41 - "Architecture"
Cohesion: 0.22
Nodes (8): A research run, end to end, Architecture, MCP server, The big picture, The dashboard, The post lifecycle, Who can call what, Why these choices

### Community 42 - "Pipelines"
Cohesion: 0.13
Nodes (15): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+7 more)

### Community 43 - "src/score.ts"
Cohesion: 0.18
Nodes (10): RULE_FAIL_CAP, ruleCheckSchema, SCORE_KEYS, SCORE_WEIGHTS, ScoreInput, scoreInputSchema, ScoreKey, scorePartSchema (+2 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "stages.ts"
Cohesion: 0.21
Nodes (10): ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages(), PRE_SCHEDULER, ROUTINE_STAGES, STAGES, Transition (+2 more)

### Community 47 - "usage.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "secrets.ts"
Cohesion: 0.50
Nodes (7): putSecret(), aad(), aesKey(), b64decode(), b64encode(), decryptSetting(), encryptSetting()

### Community 50 - "routes/oauth.ts"
Cohesion: 0.10
Nodes (25): createAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+17 more)

### Community 52 - "api/test/pipeline.test.ts"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Results.tsx"
Cohesion: 0.07
Nodes (52): COLS, insertMetrics(), latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow (+44 more)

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
Cohesion: 0.11
Nodes (35): getMedia(), markNotesUsed(), createPost(), editPost(), getPost(), setScore(), transition(), claimLocalRun() (+27 more)

### Community 62 - "ref_vitest"
Cohesion: 0.08
Nodes (32): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, Complete, asRoutine(), call(), NWT (+24 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.08
Nodes (32): addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+24 more)

### Community 74 - "scheduler/index.ts"
Cohesion: 0.11
Nodes (15): bufferMetrics(), BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare() (+7 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "runClaude"
Cohesion: 0.29
Nodes (8): API, claudeArgs(), clip(), mcpName(), redact(), runClaude(), toEvents(), usageOf()

### Community 77 - "StepTools.tsx"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "RunPanel.tsx"
Cohesion: 0.29
Nodes (6): ICON, Rail(), SymbioteDom(), symLayout(), fmtClock(), ItemKind

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "Verified against current docs"
Cohesion: 0.29
Nodes (6): 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer post metrics (`BufferScheduler.metrics`), Scheduler adapters (`apps/api/src/scheduler/`), Verified against current docs

### Community 82 - "src/skills.ts"
Cohesion: 0.08
Nodes (31): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+23 more)

### Community 83 - "2026-12-04"
Cohesion: 0.33
Nodes (6): 2026-12-04, Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler is pluggable (differs from the spec)

### Community 84 - "src/pipeline-history.ts"
Cohesion: 0.36
Nodes (7): dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), STEP_INFO, WEEKDAYS

### Community 86 - "log"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 88 - "Settings.tsx"
Cohesion: 0.14
Nodes (18): themeItems(), AngleDial(), snap(), ACCENTS, Appearance, get(), loadAppearance(), PALETTES (+10 more)

### Community 89 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 90 - "Changelog"
Cohesion: 0.50
Nodes (3): Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 586 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `read()` connect `Pipelines` to `api/test/pipeline.test.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Setup.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09095716552088842 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11067193675889328 - nodes in this community are weakly interconnected._
- **Should `rules.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09848484848484848 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._