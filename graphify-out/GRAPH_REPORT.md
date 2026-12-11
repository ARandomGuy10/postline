# Graph Report - postline  (2026-12-11)

## Corpus Check
- 223 files · ~233,987 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 51 file(s) not represented in the graph (top: .css 46, .example 2, .jsonc 2)

## Summary
- 1683 nodes · 4796 edges · 87 communities (73 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `585bd9e0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- buffer.ts
- Settings.tsx
- db/metrics.ts
- web/package.json
- db/metrics.ts
- outbox.ts
- PipelineEditor.tsx
- react
- 0001_init.sql
- ui/index.ts
- secrets.ts
- pipeline-run.ts
- api/package.json
- setup.ts
- pipeline-run.ts
- Postline features
- package.json
- ref_vitest
- api/src/index.ts
- cron.ts
- db/skills.ts
- lib/media.ts
- RunLog.tsx
- ProjectSettings.tsx
- server.ts
- shared/src/index.ts
- queries.ts
- lib/api.ts
- postline-runner.mjs
- Button
- Keeping hosted SaaS cheap
- pipeline.ts
- pipeline-run.ts
- model.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- Making Claude work your way
- api/test/pipeline.test.ts
- README.md
- Button
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- RunStage.tsx
- StepSkills.tsx
- web/tsconfig.json
- MediaStore
- db/skills.ts
- scheduler/index.ts
- guard.mjs
- api/tsconfig.json
- access.ts
- Studio.tsx
- Postline runner
- rules.ts
- shared/tsconfig.json
- shared/src/index.ts
- Ponytail
- ApiError
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- BufferScheduler
- Driving Postline from your own agent (MCP)
- log
- StepTools.tsx
- Postline
- Credits
- 7. Optional extras
- stepTools
- RoutineClient
- protectedResource
- create
- symbiote.ts
- PipelineSwitcher.tsx

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 84 edges
2. `Button` - 69 edges
3. `ApiError` - 58 edges
4. `react` - 54 edges
5. `toast()` - 37 edges
6. `PipelineEditor()` - 34 edges
7. `call()` - 33 edges
8. `Review()` - 31 edges
9. `useOverlayParam()` - 30 edges
10. `Sk()` - 29 edges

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

### Community 0 - "buffer.ts"
Cohesion: 0.19
Nodes (9): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), RemoteStatus, ScheduleInput (+1 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.06
Nodes (49): AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch, UsageMeter() (+41 more)

### Community 2 - "db/metrics.ts"
Cohesion: 0.15
Nodes (15): call(), MediaJson, PNG, usage(), addNote(), json(), list(), Note (+7 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "db/metrics.ts"
Cohesion: 0.18
Nodes (18): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, MetricsList() (+10 more)

### Community 5 - "outbox.ts"
Cohesion: 0.19
Nodes (15): insertMetrics(), postsDueForMetrics(), postsInScheduler(), scheduledPerChannel(), sendablePosts(), setSendError(), workspacesWith(), queueLimitFor() (+7 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (34): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+26 more)

### Community 7 - "react"
Cohesion: 0.15
Nodes (29): ProgressBar(), LIMITS, PlatformPreview(), postText(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+21 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.10
Nodes (33): FORMAT_ICON, PostCard(), ButtonProps, IconButtonProps, Coverage(), dayNum(), platformName(), PLATFORMS (+25 more)

### Community 10 - "secrets.ts"
Cohesion: 0.13
Nodes (22): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, aiEngineOf(), DEFAULT_QUEUE_LIMIT, envRoutine(), K (+14 more)

### Community 11 - "pipeline-run.ts"
Cohesion: 0.09
Nodes (25): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+17 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (31): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+23 more)

### Community 13 - "setup.ts"
Cohesion: 0.09
Nodes (33): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), accountPlatform(), AccountRow (+25 more)

### Community 14 - "pipeline-run.ts"
Cohesion: 0.21
Nodes (18): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+10 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (38): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+30 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.13
Nodes (14): createScheduledRun(), startRun(), publicSettings(), putSetting(), SettingRow, asRoutine(), NWT, seedPost() (+6 more)

### Community 18 - "api/src/index.ts"
Cohesion: 0.08
Nodes (33): AccessClaims, agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller(), workspaceFor() (+25 more)

### Community 19 - "cron.ts"
Cohesion: 0.20
Nodes (16): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects() (+8 more)

### Community 20 - "db/skills.ts"
Cohesion: 0.10
Nodes (24): approvedNeedingMedia(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow (+16 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.21
Nodes (15): ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), fmtTime() (+7 more)

### Community 23 - "ProjectSettings.tsx"
Cohesion: 0.16
Nodes (20): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+12 more)

### Community 24 - "server.ts"
Cohesion: 0.11
Nodes (21): checksFor(), guardrailCheck(), MEDIA_FORMATS, PLATFORM_NAME, postChecks, RuleCheckResult, currency, defaultProjectRules() (+13 more)

### Community 25 - "shared/src/index.ts"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 26 - "queries.ts"
Cohesion: 0.18
Nodes (23): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), themeItems() (+15 more)

### Community 27 - "lib/api.ts"
Cohesion: 0.08
Nodes (47): AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), ChannelMatcher() (+39 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "Button"
Cohesion: 0.11
Nodes (25): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+17 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (39): BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue(), legacySchema (+31 more)

### Community 32 - "pipeline-run.ts"
Cohesion: 0.23
Nodes (16): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun() (+8 more)

### Community 33 - "model.ts"
Cohesion: 0.25
Nodes (7): runs(), Data, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "Making Claude work your way"
Cohesion: 0.09
Nodes (22): addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns(), MAX_RUN_EVENTS (+14 more)

### Community 38 - "api/test/pipeline.test.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+2 more)

### Community 40 - "Button"
Cohesion: 0.16
Nodes (22): NotesStepBody(), Shared(), RetryRun(), AccountsEditor(), WorkspaceForm(), SetupGate(), Button, BrandMark() (+14 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, MCP server, Pieces, Scheduler adapters, The big picture, The dashboard, The post lifecycle (+2 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (12): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "server.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 46 - "RunStage.tsx"
Cohesion: 0.14
Nodes (18): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+10 more)

### Community 47 - "StepSkills.tsx"
Cohesion: 0.13
Nodes (37): NoteRow(), BriefEditor(), HandoffField(), StepPanel(), factLines(), ProjectSettings(), Section(), SECTIONS (+29 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "MediaStore"
Cohesion: 0.15
Nodes (9): MediaStore, Media storage, AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility (+1 more)

### Community 50 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 51 - "scheduler/index.ts"
Cohesion: 0.23
Nodes (8): getSetting(), getSecret(), routineCredentials(), bare(), matchByHandle(), schedulerFor(), postizBase(), PostizScheduler

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "access.ts"
Cohesion: 0.11
Nodes (15): actorFromClaims(), bufferMetrics(), env, 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API (+7 more)

### Community 55 - "Studio.tsx"
Cohesion: 0.07
Nodes (59): AgentLine(), AgentNode, Composer(), FILTERS, NotesPanel(), ResultRow(), CopyField(), EmptyState() (+51 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "rules.ts"
Cohesion: 0.15
Nodes (7): ownerOnly(), Scheduler, Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "shared/src/index.ts"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.09
Nodes (49): markNotesUsed(), createPost(), editPost(), getPost(), setScore(), transition(), agentContext(), projectBy() (+41 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "BufferScheduler"
Cohesion: 0.11
Nodes (21): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+13 more)

### Community 74 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "StepTools.tsx"
Cohesion: 0.22
Nodes (8): TOOL_ICON, WorkspaceConfig, RunnerInventory, STEP_TOOLS, StepConfig, StepTool, TOOL_NAME, toolRefSchema

### Community 77 - "Postline"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 80 - "stepTools"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 82 - "protectedResource"
Cohesion: 0.11
Nodes (18): fetchSkillText(), Pipeline, STEP_TYPES, StepType, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId() (+10 more)

### Community 83 - "create"
Cohesion: 0.67
Nodes (3): asAgent(), create(), json()

### Community 84 - "symbiote.ts"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 85 - "PipelineSwitcher.tsx"
Cohesion: 0.36
Nodes (7): DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), useCreatePipeline(), schedule()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 559 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06464646464646465 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `db/metrics.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14761904761904762 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `PipelineEditor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10510510510510511 - nodes in this community are weakly interconnected._