# Graph Report - postline  (2026-12-11)

## Corpus Check
- 228 files · ~238,878 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 52 file(s) not represented in the graph (top: .css 47, .example 2, .jsonc 2)

## Summary
- 1721 nodes · 4947 edges · 89 communities (75 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ff307774`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- lib/api.ts
- web/package.json
- ApiError
- ProjectSettings.tsx
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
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
- RunLog.tsx
- agent.ts
- server.ts
- access.ts
- format.ts
- lib/api.ts
- postline-runner.mjs
- src/pipeline-history.ts
- apply-migrations.ts
- pipeline.ts
- Button
- shared/src/index.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- runs.ts
- api/test/pipeline.test.ts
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
- guard.mjs
- api/tsconfig.json
- Segmented
- Making Claude work your way
- Postline runner
- CLAUDE.md
- shared/tsconfig.json
- views.ts
- Ponytail
- src/score.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- tools.ts
- log
- Every day
- StepTools.tsx
- Credits
- Backlog
- coverage.ts
- Engine
- src/skills.ts
- manual-posts.test.ts
- createSymbiote
- api/test/skills.test.ts
- slop.ts
- Where posts go

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 86 edges
2. `Button` - 73 edges
3. `ApiError` - 58 edges
4. `react` - 55 edges
5. `toast()` - 39 edges
6. `PipelineEditor()` - 38 edges
7. `call()` - 33 edges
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

## Communities (89 total, 14 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.13
Nodes (15): bufferMetrics(), BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare() (+7 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (36): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+28 more)

### Community 2 - "lib/api.ts"
Cohesion: 0.08
Nodes (26): HistorySheet(), savedByLabel(), what(), RetryRun(), Activity, ActivityRun, AgentToken, ConnectRequest (+18 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (37): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+29 more)

### Community 4 - "ApiError"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 5 - "ProjectSettings.tsx"
Cohesion: 0.19
Nodes (18): ProjectRow, skillLookup(), aiEngineOf(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut() (+10 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (33): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+25 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.15
Nodes (28): ProgressBar(), LIMITS, PlatformPreview(), postText(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+20 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.10
Nodes (35): ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch, Icon(), IconName (+27 more)

### Community 10 - "config.ts"
Cohesion: 0.09
Nodes (32): deleteSetting(), settingsFor(), completeSetup(), getWorkspace(), renameWorkspace(), setupCounts(), WorkspaceRow, AI_ENGINES (+24 more)

### Community 11 - "Setup.tsx"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "projects.ts"
Cohesion: 0.15
Nodes (18): freshNotes(), accountExists(), accountInProject(), accountPlatform(), AccountRow, agentContext(), archiveProject(), createAccount() (+10 more)

### Community 14 - "server.ts"
Cohesion: 0.12
Nodes (37): AgentIsland(), SHORT, WHAT, CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime() (+29 more)

### Community 15 - "Postline features"
Cohesion: 0.14
Nodes (14): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+6 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.12
Nodes (21): publicSettings(), putSetting(), SettingRow, asRoutine(), call(), NWT, seedPost(), WS (+13 more)

### Community 18 - "access.ts"
Cohesion: 0.10
Nodes (20): AppEnv, DEFAULT_WORKSPACE, Env, app, aiReady(), schedulerReady(), FireResult, api (+12 more)

### Community 19 - "Results.tsx"
Cohesion: 0.16
Nodes (23): ResultRow(), Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot(), SectionLabel(), Sk() (+15 more)

### Community 20 - "outbox.ts"
Cohesion: 0.10
Nodes (26): insertMetrics(), postsDueForMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), getSetting() (+18 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (57): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+49 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.17
Nodes (18): ICON, RunPanel(), Rail(), reducedMotion(), RunStage(), SymbioteDom(), symLayout(), fmtTime() (+10 more)

### Community 23 - "agent.ts"
Cohesion: 0.12
Nodes (32): clamp(), Frame, Geo, Pointer, stageGeo(), hex(), mix(), Pal (+24 more)

### Community 24 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 25 - "access.ts"
Cohesion: 0.15
Nodes (19): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), ownerOnly(), requireActor(), resolveActor() (+11 more)

### Community 26 - "format.ts"
Cohesion: 0.12
Nodes (21): DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), PipelineVersion, Project, compact (+13 more)

### Community 27 - "lib/api.ts"
Cohesion: 0.07
Nodes (61): AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), ChannelMatcher() (+53 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "src/pipeline-history.ts"
Cohesion: 0.36
Nodes (7): dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), STEP_INFO, WEEKDAYS

### Community 31 - "pipeline.ts"
Cohesion: 0.10
Nodes (38): BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue(), isTimeZone() (+30 more)

### Community 32 - "Button"
Cohesion: 0.09
Nodes (67): AgentLine(), AgentNode, Composer(), FILTERS, NoteRow(), NotesPanel(), BriefEditor(), HandoffField() (+59 more)

### Community 33 - "shared/src/index.ts"
Cohesion: 0.15
Nodes (10): ProjectDraft, currency, Format, FORMATS, platformLimitsSchema, PROJECT_ACCENTS, ProjectAccent, ProjectRules (+2 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "runs.ts"
Cohesion: 0.07
Nodes (41): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects() (+33 more)

### Community 38 - "api/test/pipeline.test.ts"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 40 - "db/pipeline-history.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 41 - "Architecture"
Cohesion: 0.12
Nodes (14): runs(), A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard (+6 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (12): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "runner-offline.test.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, needs(), pipeline (+2 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 46 - "RunStage.tsx"
Cohesion: 0.15
Nodes (17): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+9 more)

### Community 47 - "checks.ts"
Cohesion: 0.24
Nodes (11): checksFor(), Account, guardrailCheck(), MEDIA_FORMATS, PLATFORM_NAME, postChecks, RuleCheckResult, defaultProjectRules() (+3 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "agent.ts"
Cohesion: 0.18
Nodes (12): parse(), plain(), plainText(), agent, AGENT_POST_FIELDS, hits, newPost, postPatch (+4 more)

### Community 50 - "routes/oauth.ts"
Cohesion: 0.08
Nodes (32): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+24 more)

### Community 51 - "db/metrics.ts"
Cohesion: 0.09
Nodes (29): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, MetricsList() (+21 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Segmented"
Cohesion: 0.31
Nodes (10): SettingGroup(), Segmented(), UsageMeter(), AppearanceTab(), LookPreview(), fmtBytes(), fmtCount(), KEY (+2 more)

### Community 55 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Making Claude work your way, Skills, Slop check, Start a run by hand, Step tools, Studio: Live, Studio: Notes (+3 more)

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

### Community 61 - "src/score.ts"
Cohesion: 0.08
Nodes (48): markNotesUsed(), approvedNeedingMedia(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost (+40 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.09
Nodes (31): listPostMedia(), addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+23 more)

### Community 74 - "tools.ts"
Cohesion: 0.20
Nodes (8): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, PLATFORMS

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "Every day"
Cohesion: 0.25
Nodes (8): Board, Calendar, Every day, Project switcher, Review, Search, The post drawer, Today

### Community 77 - "StepTools.tsx"
Cohesion: 0.29
Nodes (6): TOOL_ICON, STEP_TOOLS, StepConfig, StepTool, TOOL_NAME, toolRefSchema

### Community 79 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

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

### Community 85 - "api/test/skills.test.ts"
Cohesion: 0.47
Nodes (4): add(), json(), savePipeline(), SkillOut

### Community 86 - "slop.ts"
Cohesion: 0.40
Nodes (5): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, SlopFlag

### Community 88 - "Where posts go"
Cohesion: 0.40
Nodes (5): Images and video, Results, Scheduler outbox, Unschedule, Where posts go

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 561 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12698412698412698 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08205128205128205 - nodes in this community are weakly interconnected._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08064516129032258 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._