# Graph Report - postline  (2026-12-12)

## Corpus Check
- 238 files · ~257,434 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 52 file(s) not represented in the graph (top: .css 47, .example 2, .jsonc 2)

## Summary
- 1832 nodes · 5347 edges · 98 communities (84 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 76 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a760e242`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- server.ts
- Settings.tsx
- rules.ts
- web/package.json
- toast
- ai-engine.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- ui/index.ts
- shared/test/pipeline.test.ts
- rules.ts
- api/package.json
- setup.ts
- run-legs.ts
- Postline features
- package.json
- config.ts
- access.ts
- cron.ts
- outbox.ts
- lib/media.ts
- posts.ts
- outbox.ts
- db/skills.ts
- PipelineSwitcher.tsx
- shared/src/index.ts
- Button
- postline-runner.mjs
- format.ts
- helpers.ts
- pipeline.ts
- agent.ts
- api/src/index.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- StepSkills.tsx
- isClaudeStep
- README.md
- learnings.test.ts
- Architecture
- Pipelines
- runClaude
- Commands
- ApiError
- guard.mjs
- call
- web/tsconfig.json
- agent.ts
- routes/oauth.ts
- stepTools
- deploy-live.mjs
- api/tsconfig.json
- format.ts
- shared/src/index.ts
- Postline runner
- schedulerFor
- shared/tsconfig.json
- Postline
- Ponytail
- ai-engine.ts
- ref_vitest
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- db/metrics.ts
- Backlog
- 0017_run_legs.sql
- oauth.test.ts
- Credits
- rules.ts
- coverage.ts
- ref_vitest
- src/skills.ts
- legs.test.ts
- Pipeline
- 2026-12-04
- check-css.mjs
- pipeline-run.ts
- runClaude
- views.ts
- Engine
- createSymbiote
- runs.ts
- 7. Optional extras
- api/test/skills.test.ts
- weekly.md

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 91 edges
2. `Button` - 73 edges
3. `ApiError` - 62 edges
4. `react` - 56 edges
5. `toast()` - 39 edges
6. `PipelineEditor()` - 38 edges
7. `call()` - 37 edges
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
- `Step types` --references--> `mix()`  [INFERRED]
  docs/PIPELINE.md → apps/web/src/components/run/palette.ts

## Import Cycles
- None detected.

## Communities (98 total, 14 thin omitted)

### Community 0 - "server.ts"
Cohesion: 0.11
Nodes (17): Activity, AgentToken, ApiError, ConnectRequest, Learning, MetricsReport, Need, Note (+9 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.06
Nodes (52): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+44 more)

### Community 2 - "rules.ts"
Cohesion: 0.17
Nodes (16): checksFor(), currenciesIn(), guardrailCheck(), MEDIA_FORMATS, PLATFORM_NAME, postChecks, RuleCheckResult, SYMBOLS (+8 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "toast"
Cohesion: 0.09
Nodes (54): Composer(), FILTERS, NoteRow(), NotesPanel(), BriefEditor(), HandoffField(), NotesStepBody(), PasteSheet() (+46 more)

### Community 5 - "ai-engine.ts"
Cohesion: 0.15
Nodes (18): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+10 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (34): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+26 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.19
Nodes (23): RequestChangesSheet(), ProgressBar(), LIMITS, NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post (+15 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.12
Nodes (30): FORMAT_ICON, PostCard(), ResultRow(), ButtonProps, IconButtonProps, TextAreaProps, TextInputProps, Icon() (+22 more)

### Community 10 - "shared/test/pipeline.test.ts"
Cohesion: 0.16
Nodes (25): Coverage(), dayNum(), platformName(), PLATFORMS, EmptyState(), ProjectDot(), SectionLabel(), SkLines() (+17 more)

### Community 11 - "rules.ts"
Cohesion: 0.14
Nodes (14): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+6 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.12
Nodes (20): AGENT_TOKEN_PREFIX, AgentTokenRow, listAgentTokens(), revokeAgentToken(), createAccount(), getAccount(), removeAccount(), updateAccount() (+12 more)

### Community 14 - "run-legs.ts"
Cohesion: 0.24
Nodes (21): addRunEvents(), runPostsToCheck(), setRunLeg(), continueRun(), failLeg(), forClaude(), inputOf(), legFields() (+13 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "config.ts"
Cohesion: 0.14
Nodes (24): deleteSetting(), getSetting(), settingsFor(), AI_ENGINES, AiEngine, aiEngineOf(), DEFAULT_QUEUE_LIMIT, envRoutine() (+16 more)

### Community 18 - "access.ts"
Cohesion: 0.11
Nodes (26): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+18 more)

### Community 19 - "cron.ts"
Cohesion: 0.12
Nodes (31): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+23 more)

### Community 20 - "outbox.ts"
Cohesion: 0.12
Nodes (20): ownerOnly(), insertMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), workspacesWith() (+12 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (56): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+48 more)

### Community 22 - "posts.ts"
Cohesion: 0.16
Nodes (19): RetryRun(), ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal() (+11 more)

### Community 23 - "outbox.ts"
Cohesion: 0.11
Nodes (24): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+16 more)

### Community 24 - "db/skills.ts"
Cohesion: 0.10
Nodes (27): createPost(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow (+19 more)

### Community 25 - "PipelineSwitcher.tsx"
Cohesion: 0.25
Nodes (6): local, NOW, off, reels, text, writePipelines()

### Community 26 - "shared/src/index.ts"
Cohesion: 0.17
Nodes (10): savedBy(), viaOf(), local, MONDAY_0830_AMS, Need, Out, pipeline, save() (+2 more)

### Community 27 - "Button"
Cohesion: 0.10
Nodes (52): AccountsEditor(), AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines() (+44 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): BUILTIN, findSkills(), headers, here, installGuard(), log(), mcpList(), okName() (+9 more)

### Community 29 - "format.ts"
Cohesion: 0.18
Nodes (15): HistorySheet(), savedByLabel(), what(), compact, day, fmtAgo(), makeDay(), makeTime() (+7 more)

### Community 30 - "helpers.ts"
Cohesion: 0.15
Nodes (7): startRun(), rules, NWT, WS, at, post(), configured

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (36): TOOL_ICON, WorkspaceConfig, BELOW, CODE_MODE_TYPES, defaultStepBrief(), FRESH, HOOKS, JUDGE_TYPES (+28 more)

### Community 32 - "agent.ts"
Cohesion: 0.14
Nodes (13): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+5 more)

### Community 33 - "api/src/index.ts"
Cohesion: 0.27
Nodes (13): Frame, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail(), reducedMotion() (+5 more)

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
Cohesion: 0.15
Nodes (17): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+9 more)

### Community 38 - "isClaudeStep"
Cohesion: 0.12
Nodes (25): clamp(), Geo, hex(), mix(), readPalette(), RGB, toRgb(), WHITE (+17 more)

### Community 40 - "learnings.test.ts"
Cohesion: 0.18
Nodes (9): publicSettings(), putSetting(), SettingRow, Complete, seedPost(), local, postedWithNumbers(), SAT_9 (+1 more)

### Community 41 - "Architecture"
Cohesion: 0.11
Nodes (16): runs(), A research run, end to end, Architecture, Data, MCP server, Pieces, Scheduler adapters, The big picture (+8 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "runClaude"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "ApiError"
Cohesion: 0.34
Nodes (15): editPost(), getPost(), setScore(), transition(), projectBy(), judgeWithEngine(), rescoreWithEngine(), ApiError (+7 more)

### Community 47 - "call"
Cohesion: 0.14
Nodes (26): Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), compileLegs(), compilePlan() (+18 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "agent.ts"
Cohesion: 0.17
Nodes (12): parse(), plain(), plainText(), AGENT_POST_FIELDS, hits, learningsBody, newPost, postPatch (+4 more)

### Community 50 - "routes/oauth.ts"
Cohesion: 0.10
Nodes (25): createAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+17 more)

### Community 51 - "stepTools"
Cohesion: 0.18
Nodes (16): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), skillLookup() (+8 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "format.ts"
Cohesion: 0.13
Nodes (23): AgentLine(), AgentNode, DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), TextInput() (+15 more)

### Community 55 - "shared/src/index.ts"
Cohesion: 0.19
Nodes (7): asAgent(), rpc(), tool(), MediaJson, PNG, usage(), DEFAULT_PIPELINE

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "schedulerFor"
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

### Community 61 - "ai-engine.ts"
Cohesion: 0.12
Nodes (25): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+17 more)

### Community 62 - "ref_vitest"
Cohesion: 0.16
Nodes (12): asRoutine(), call(), asAgent(), create(), json(), Out, addNote(), json() (+4 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.07
Nodes (35): addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus, updateNote() (+27 more)

### Community 74 - "db/metrics.ts"
Cohesion: 0.17
Nodes (20): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+12 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "0017_run_legs.sql"
Cohesion: 0.18
Nodes (10): RULE_FAIL_CAP, ruleCheckSchema, SCORE_KEYS, SCORE_WEIGHTS, ScoreInput, scoreInputSchema, ScoreKey, scorePartSchema (+2 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "rules.ts"
Cohesion: 0.18
Nodes (9): currency, Format, FORMATS, platformLimitsSchema, PLATFORMS, PROJECT_ACCENTS, ProjectAccent, projectRulesSchema (+1 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "ref_vitest"
Cohesion: 0.16
Nodes (21): ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram(), LinkedIn() (+13 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.15
Nodes (13): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX, SKILL_DESC_MAX (+5 more)

### Community 83 - "legs.test.ts"
Cohesion: 0.29
Nodes (6): agent(), Json, judge, savePipeline(), writeDraft(), Who can call what

### Community 84 - "Pipeline"
Cohesion: 0.11
Nodes (21): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), PipelineVersion, dayList(), PIPELINE_HISTORY_MAX, PIPELINE_VERSION_ACTIONS (+13 more)

### Community 85 - "2026-12-04"
Cohesion: 0.17
Nodes (10): bufferMetrics(), 2026-12-04, 2026-12-11, Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform (+2 more)

### Community 86 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 88 - "pipeline-run.ts"
Cohesion: 0.19
Nodes (21): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), Kbd() (+13 more)

### Community 89 - "runClaude"
Cohesion: 0.33
Nodes (7): API, claudeArgs(), clip(), mcpName(), redact(), runClaude(), toEvents()

### Community 90 - "views.ts"
Cohesion: 0.17
Nodes (10): approvedNeedingMedia(), runnerQueue, aiReady(), schedulerReady(), Acc, HORIZON_DAYS, ProjectRow, projectsFor() (+2 more)

### Community 92 - "createSymbiote"
Cohesion: 0.43
Nodes (4): createSymbiote(), followPointer(), grab(), snap()

### Community 93 - "runs.ts"
Cohesion: 0.08
Nodes (27): activeRunOf(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+19 more)

### Community 94 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 95 - "api/test/skills.test.ts"
Cohesion: 0.47
Nodes (4): add(), json(), savePipeline(), SkillOut

### Community 96 - "weekly.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 598 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `shared/src/index.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ui/index.ts` to `api/src/index.ts`, `Settings.tsx`, `web/package.json`, `toast`, `ai-engine.ts`, `PipelineEditor.tsx`, `PostDrawer.tsx`, `shared/test/pipeline.test.ts`, `ref_vitest`, `format.ts`, `posts.ts`, `pipeline-run.ts`, `Button`, `format.ts`, `pipeline.ts`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06291591046581972 - nodes in this community are weakly interconnected._
- **Why does `pipelineProblems()` connect `call` to `PipelineEditor.tsx`, `routes/api.ts`, `Pipelines`, `Pipeline`, `format.ts`, `views.ts`, `pipeline.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._