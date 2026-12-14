# Graph Report - postline  (2026-12-14)

## Corpus Check
- 257 files · ~284,506 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 58 file(s) not represented in the graph (top: .css 53, .example 2, .jsonc 2)

## Summary
- 1945 nodes · 5710 edges · 100 communities (83 shown, 17 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 80 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4e593ae5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- src/capture.ts
- Settings.tsx
- server.ts
- web/package.json
- Icon
- Studio.tsx
- PipelineEditor.tsx
- Icon
- 0001_init.sql
- api/test/pipeline.test.ts
- config.ts
- Driving Postline from your own agent (MCP)
- api/package.json
- ui/index.ts
- runs.ts
- Postline features
- package.json
- setup.ts
- views.ts
- cron.ts
- tools.ts
- lib/media.ts
- RunLog.tsx
- usage.ts
- posts.ts
- scheduler/index.ts
- Board.tsx
- Button
- postline-runner.mjs
- format.ts
- usage.ts
- pipeline.ts
- outbox.ts
- checks.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- RunStage.tsx
- PipelineSwitcher.tsx
- README.md
- MediaStore
- Architecture
- Pipelines
- config.ts
- Commands
- StepTools.tsx
- apply-migrations.ts
- enrich-link.md
- web/tsconfig.json
- topups.test.ts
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
- Env
- ref_vitest
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- 2026-12-04
- Backlog
- ApiError
- oauth.test.ts
- Credits
- runs.ts
- coverage.ts
- PlatformPreview.tsx
- src/skills.ts
- runClaude
- shared/test/pipeline.test.ts
- scheduler/index.ts
- check-css.mjs
- Hard rules
- db/metrics.ts
- tools.ts
- apply-migrations.ts
- rules.ts
- 7. Optional extras
- slop.ts
- capture.test.ts
- notes.test.ts
- weekly.md

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 97 edges
2. `Button` - 79 edges
3. `ApiError` - 63 edges
4. `react` - 58 edges
5. `toast()` - 43 edges
6. `call()` - 42 edges
7. `PipelineEditor()` - 41 edges
8. `Sk()` - 35 edges
9. `useProject()` - 35 edges
10. `SkLines()` - 31 edges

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

## Communities (100 total, 17 thin omitted)

### Community 0 - "src/capture.ts"
Cohesion: 0.09
Nodes (27): NewNote, NoteRow, CAPTURE_HOME, CaptureRedirect(), fmtCount(), LinkFacts(), CaptureInput, Note (+19 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.09
Nodes (31): themeItems(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance(), darkQuery(), DEFAULT_APPEARANCE (+23 more)

### Community 2 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (40): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+32 more)

### Community 4 - "Icon"
Cohesion: 0.11
Nodes (45): CaptureForm(), CaptureSheet(), useCapture(), CaptureButton(), Overlays(), ProjectSwitcher(), Shell(), Composer() (+37 more)

### Community 5 - "Studio.tsx"
Cohesion: 0.16
Nodes (11): Toaster(), MOVED, NAV, NavItem, newPath(), Part, go(), visibleNav() (+3 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (38): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HandoffField() (+30 more)

### Community 7 - "Icon"
Cohesion: 0.19
Nodes (23): RequestChangesSheet(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, useEditPost(), usePost() (+15 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (43): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+35 more)

### Community 9 - "api/test/pipeline.test.ts"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 10 - "config.ts"
Cohesion: 0.09
Nodes (32): accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+24 more)

### Community 11 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 12 - "api/package.json"
Cohesion: 0.07
Nodes (29): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+21 more)

### Community 13 - "ui/index.ts"
Cohesion: 0.07
Nodes (49): AngleDial(), snap(), ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), SettingGroup() (+41 more)

### Community 14 - "runs.ts"
Cohesion: 0.15
Nodes (17): activeRunOf(), createScheduledRun(), getRun(), logSkippedRun(), MAX_RUN_EVENTS, RunEvent, RunEventType, RunPost (+9 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (42): Add a post you wrote, Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day, Getting started (+34 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "setup.ts"
Cohesion: 0.15
Nodes (15): claimLocalRun(), updateRun(), addUsage(), parse(), plain(), plainText(), AGENT_POST_FIELDS, enrichReport (+7 more)

### Community 18 - "views.ts"
Cohesion: 0.08
Nodes (35): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+27 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (34): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+26 more)

### Community 20 - "tools.ts"
Cohesion: 0.12
Nodes (23): ICON, RunPanel(), RunEvent, RunPost, buildRail(), classify(), clip(), COARSE (+15 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.08
Nodes (53): AgentLine(), AgentNode, whenText(), ResultRow(), RetryRun(), Leg, RunLegs, STATE (+45 more)

### Community 23 - "usage.ts"
Cohesion: 0.18
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, RGB, CREATE, KIND_ICON (+10 more)

### Community 24 - "posts.ts"
Cohesion: 0.11
Nodes (22): EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow, STATUS (+14 more)

### Community 25 - "scheduler/index.ts"
Cohesion: 0.14
Nodes (8): requireScheduler(), bare(), matchByHandle(), schedulerFor(), postizBase(), PostizScheduler, Scheduler, Scheduler adapters

### Community 26 - "Board.tsx"
Cohesion: 0.13
Nodes (27): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+19 more)

### Community 27 - "Button"
Cohesion: 0.06
Nodes (89): factLines(), ProjectSettings(), Section(), SECTIONS, AccountsEditor(), AiFields(), AiForm(), KINDS (+81 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.15
Nodes (18): BUILTIN, ENRICH_TOOLSET, findSkills(), headers, here, installGuard(), log(), mcpList() (+10 more)

### Community 29 - "format.ts"
Cohesion: 0.12
Nodes (25): AgentIsland(), SHORT, WHAT, HistorySheet(), savedByLabel(), what(), SetupGate(), Coverage() (+17 more)

### Community 30 - "usage.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (51): Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), BELOW, compileLegs() (+43 more)

### Community 32 - "outbox.ts"
Cohesion: 0.16
Nodes (16): insertMetrics(), postsDueForMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), workspacesWith() (+8 more)

### Community 33 - "checks.ts"
Cohesion: 0.21
Nodes (14): checksFor(), currenciesIn(), guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME, postChecks, RuleCheckResult (+6 more)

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
Cohesion: 0.18
Nodes (18): clamp(), hex(), mix(), readPalette(), toRgb(), WHITE, createReactor(), SPIN (+10 more)

### Community 38 - "PipelineSwitcher.tsx"
Cohesion: 0.20
Nodes (13): DAY, NewPipelineSheet(), PipelineSwitcher(), Start, PipelineVersion, Project, displayTz(), useCreatePipeline() (+5 more)

### Community 40 - "MediaStore"
Cohesion: 0.20
Nodes (6): MediaStore, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, What hosted SaaS adds later (not now)

### Community 41 - "Architecture"
Cohesion: 0.17
Nodes (11): runs(), A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard (+3 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "config.ts"
Cohesion: 0.13
Nodes (24): RunRow, deleteSetting(), getSetting(), publicSettings(), SettingRow, settingsFor(), completeFor(), AiEngine (+16 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "StepTools.tsx"
Cohesion: 0.21
Nodes (11): NamePicker(), StepTools(), TOOL_ICON, Chip(), WorkspaceConfig, RunnerInventory, STEP_TOOLS, StepConfig (+3 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "topups.test.ts"
Cohesion: 0.24
Nodes (9): daysCovered(), covered(), local, NOW, off, reels, text, Shipped recently (+1 more)

### Community 50 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (24): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+16 more)

### Community 51 - "call"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 52 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 56 - "Postline runner"
Cohesion: 0.25
Nodes (7): Keep it running (optional, macOS), One-time setup, Postline runner, Reading captured links, Run it, The run log, What Claude can do

### Community 57 - "CLAUDE.md"
Cohesion: 0.16
Nodes (10): RULE_FAIL_CAP, ruleCheckSchema, SCORE_KEYS, SCORE_WEIGHTS, ScoreInput, scoreInputSchema, ScoreKey, scorePartSchema (+2 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "Env"
Cohesion: 0.21
Nodes (11): Env, aad(), aesKey(), b64decode(), b64encode(), decryptSetting(), encryptSetting(), Cloudflare (+3 more)

### Community 62 - "ref_vitest"
Cohesion: 0.07
Nodes (35): putSetting(), Complete, asRoutine(), call(), NWT, seedPost(), WS, local (+27 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.06
Nodes (39): addNote(), claimEnrichment(), deleteNote(), getNote(), listNotes(), markNotesUsed(), notePhoto(), notesForPost() (+31 more)

### Community 74 - "2026-12-04"
Cohesion: 0.12
Nodes (14): bufferMetrics(), 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+6 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "ApiError"
Cohesion: 0.11
Nodes (40): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+32 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "runs.ts"
Cohesion: 0.18
Nodes (25): addRunEvents(), runPostsToCheck(), setRunLeg(), setRunUsage(), UsageMeter, continueRun(), failLeg(), forClaude() (+17 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "PlatformPreview.tsx"
Cohesion: 0.21
Nodes (18): ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram(), LinkedIn() (+10 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.09
Nodes (29): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), skillLookup() (+21 more)

### Community 83 - "runClaude"
Cohesion: 0.25
Nodes (11): API, claudeArgs(), cleanEnrichment(), clip(), enrich(), mcpName(), parseEnrichment(), redact() (+3 more)

### Community 84 - "shared/test/pipeline.test.ts"
Cohesion: 0.15
Nodes (16): BriefEditor(), defaultStepBrief(), dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), NEEDS_WEB (+8 more)

### Community 85 - "scheduler/index.ts"
Cohesion: 0.19
Nodes (9): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), RemoteStatus, ScheduleInput (+1 more)

### Community 86 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 89 - "Hard rules"
Cohesion: 0.20
Nodes (8): ownerOnly(), scheduled(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it), What an agent can and can't do

### Community 90 - "db/metrics.ts"
Cohesion: 0.18
Nodes (19): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, MetricsList() (+11 more)

### Community 91 - "tools.ts"
Cohesion: 0.22
Nodes (7): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version

### Community 93 - "rules.ts"
Cohesion: 0.22
Nodes (8): currency, defaultProjectRules(), Format, FORMATS, platformLimitsSchema, PROJECT_ACCENTS, ProjectAccent, shortText

### Community 94 - "7. Optional extras"
Cohesion: 0.33
Nodes (6): 7. Optional extras, Capture from your phone, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 95 - "slop.ts"
Cohesion: 0.40
Nodes (5): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, slopBrief()

### Community 96 - "capture.test.ts"
Cohesion: 0.60
Nodes (4): capture(), claim(), json(), Note

### Community 97 - "notes.test.ts"
Cohesion: 0.60
Nodes (4): addNote(), json(), list(), Note

### Community 98 - "weekly.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 622 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `api/test/pipeline.test.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `src/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08522727272727272 - nodes in this community are weakly interconnected._
- **Why does `pipelineProblems()` connect `pipeline.ts` to `PipelineSwitcher.tsx`, `PipelineEditor.tsx`, `routes/api.ts`, `Pipelines`, `views.ts`, `shared/test/pipeline.test.ts`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08901515151515152 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.04756871035940803 - nodes in this community are weakly interconnected._