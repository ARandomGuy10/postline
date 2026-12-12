# Graph Report - postline  (2026-12-12)

## Corpus Check
- 242 files · ~261,167 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 52 file(s) not represented in the graph (top: .css 47, .example 2, .jsonc 2)

## Summary
- 1854 nodes · 5423 edges · 89 communities (73 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 78 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c7728a7e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/api.ts
- Settings.tsx
- server.ts
- web/package.json
- StepSkills.tsx
- queries.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- shared/src/index.ts
- Studio.tsx
- rules.ts
- api/package.json
- ui/index.ts
- Icon
- Postline features
- package.json
- setup.ts
- access.ts
- cron.ts
- runView.ts
- lib/media.ts
- RunLog.tsx
- outbox.ts
- db/skills.ts
- PipelineSwitcher.tsx
- shared/src/index.ts
- Button
- postline-runner.mjs
- format.ts
- apply-migrations.ts
- pipeline.ts
- outbox.ts
- checks.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- RunStage.tsx
- sphere.ts
- README.md
- learnings.test.ts
- Architecture
- Pipelines
- legs.test.ts
- Commands
- rules.ts
- guard.mjs
- Engine
- web/tsconfig.json
- log
- routes/oauth.ts
- call
- deploy-live.mjs
- api/tsconfig.json
- createSymbiote
- Postline runner
- CLAUDE.md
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
- runs.ts
- coverage.ts
- ref_vitest
- src/skills.ts
- 7. Optional extras
- Pipeline
- slop.ts
- check-css.mjs

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 91 edges
2. `Button` - 73 edges
3. `ApiError` - 63 edges
4. `react` - 56 edges
5. `call()` - 39 edges
6. `toast()` - 39 edges
7. `PipelineEditor()` - 38 edges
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

## Communities (89 total, 16 thin omitted)

### Community 0 - "lib/api.ts"
Cohesion: 0.10
Nodes (20): Activity, AgentToken, AiEngine, Channel, ConnectRequest, Learning, MetricsReport, Need (+12 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.10
Nodes (27): Accent, ACCENTS, angleVars(), Appearance, applyAppearance(), darkQuery(), DEFAULT_APPEARANCE, get() (+19 more)

### Community 2 - "server.ts"
Cohesion: 0.11
Nodes (24): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+16 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "StepSkills.tsx"
Cohesion: 0.09
Nodes (44): HandoffField(), NotesStepBody(), Shared(), StepPanel(), factLines(), ProjectSettings(), Section(), SECTIONS (+36 more)

### Community 5 - "queries.ts"
Cohesion: 0.10
Nodes (30): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+22 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (34): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+26 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.18
Nodes (25): RequestChangesSheet(), ProgressBar(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, useAccounts() (+17 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "shared/src/index.ts"
Cohesion: 0.13
Nodes (11): asAgent(), rpc(), tool(), MediaJson, PNG, usage(), add(), json() (+3 more)

### Community 10 - "Studio.tsx"
Cohesion: 0.12
Nodes (25): AgentLine(), AgentNode, DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), tabPanelProps() (+17 more)

### Community 11 - "rules.ts"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "ui/index.ts"
Cohesion: 0.10
Nodes (36): FORMAT_ICON, PostCard(), AngleDial(), snap(), ButtonProps, IconButtonProps, Coverage(), dayNum() (+28 more)

### Community 14 - "Icon"
Cohesion: 0.09
Nodes (48): Composer(), FILTERS, NoteRow(), NotesPanel(), LibrarySheet(), IconButton, AccentPicker(), MiniApp() (+40 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "setup.ts"
Cohesion: 0.06
Nodes (48): AGENT_TOKEN_PREFIX, accountExists(), createAccount(), getAccount(), listAccounts(), ProjectRow, removeAccount(), updateAccount() (+40 more)

### Community 18 - "access.ts"
Cohesion: 0.09
Nodes (30): AccessClaims, Caller, keySet(), requireActor(), resolveActor(), resolveCaller(), workspaceFor(), approvedNeedingMedia() (+22 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (32): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+24 more)

### Community 20 - "runView.ts"
Cohesion: 0.15
Nodes (17): RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun(), host() (+9 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (53): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+45 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.12
Nodes (34): NAV, Overlays(), ProjectSwitcher(), Shell(), themeItems(), RetryRun(), Kbd(), IconLink() (+26 more)

### Community 23 - "outbox.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 24 - "db/skills.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 25 - "PipelineSwitcher.tsx"
Cohesion: 0.21
Nodes (10): daysCovered(), covered(), local, NOW, off, reels, text, Shipped recently (+2 more)

### Community 26 - "shared/src/index.ts"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 27 - "Button"
Cohesion: 0.10
Nodes (49): AccountsEditor(), AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines() (+41 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+9 more)

### Community 29 - "format.ts"
Cohesion: 0.14
Nodes (20): AgentIsland(), SHORT, WHAT, HistorySheet(), savedByLabel(), what(), ICON, RunPanel() (+12 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.07
Nodes (63): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), BriefEditor() (+55 more)

### Community 32 - "outbox.ts"
Cohesion: 0.07
Nodes (37): ownerOnly(), insertMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), getSetting() (+29 more)

### Community 33 - "checks.ts"
Cohesion: 0.19
Nodes (16): checksFor(), codeCheckFailures(), currenciesIn(), guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME, postChecks (+8 more)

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
Cohesion: 0.16
Nodes (22): Frame, Geo, Pointer, stageGeo(), Pal, readPalette(), RGB, toRgb() (+14 more)

### Community 38 - "sphere.ts"
Cohesion: 0.18
Nodes (17): clamp(), hex(), mix(), createReactor(), SPIN, createSphere(), dot3(), DOTS (+9 more)

### Community 40 - "learnings.test.ts"
Cohesion: 0.20
Nodes (6): MediaStore, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, What hosted SaaS adds later (not now)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): runs(), A research run, end to end, Architecture, Data, MCP server, The big picture, The dashboard, The post lifecycle (+2 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "legs.test.ts"
Cohesion: 0.15
Nodes (11): startRun(), agent(), Json, judge, savePipeline(), writeDraft(), Changelog, Milestone 1: scaffold (2026-12-04) (+3 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "rules.ts"
Cohesion: 0.22
Nodes (7): currency, Format, platformLimitsSchema, PROJECT_ACCENTS, ProjectAccent, projectRulesSchema, shortText

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 50 - "routes/oauth.ts"
Cohesion: 0.08
Nodes (31): agentFrom(), agentTokenFor(), AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), touchAgentToken() (+23 more)

### Community 51 - "call"
Cohesion: 0.15
Nodes (13): asRoutine(), call(), asAgent(), create(), json(), Out, addNote(), json() (+5 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "createSymbiote"
Cohesion: 0.43
Nodes (4): createSymbiote(), followPointer(), grab(), snap()

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "CLAUDE.md"
Cohesion: 0.40
Nodes (3): Code graph (graphify) and ponytail, Commands, UI rules (check every screen before showing it)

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
Cohesion: 0.17
Nodes (23): createPost(), EDIT_COLUMNS, editPost(), getPost(), NewPost, PostEdit, PostRow, setScore() (+15 more)

### Community 62 - "ref_vitest"
Cohesion: 0.12
Nodes (16): createScheduledRun(), publicSettings(), putSetting(), SettingRow, Complete, NWT, seedPost(), WS (+8 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.05
Nodes (58): getMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), markNotesUsed(), NoteRow (+50 more)

### Community 74 - "db/metrics.ts"
Cohesion: 0.07
Nodes (38): actorFromClaims(), COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow (+30 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "0017_run_legs.sql"
Cohesion: 0.07
Nodes (34): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+26 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "runs.ts"
Cohesion: 0.10
Nodes (41): activeRunOf(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+33 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "ref_vitest"
Cohesion: 0.19
Nodes (19): ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram(), LIMITS (+11 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.09
Nodes (29): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+21 more)

### Community 83 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 84 - "Pipeline"
Cohesion: 0.43
Nodes (6): dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), WEEKDAYS

### Community 85 - "slop.ts"
Cohesion: 0.50
Nodes (4): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES

### Community 86 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 601 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `shared/src/index.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `Postline features` connect `Postline features` to `README.md`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09852216748768473 - nodes in this community are weakly interconnected._
- **Why does `hono` connect `access.ts` to `server.ts`, `routes/api.ts`, `api/package.json`, `setup.ts`, `routes/oauth.ts`, `ai-engine.ts`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._