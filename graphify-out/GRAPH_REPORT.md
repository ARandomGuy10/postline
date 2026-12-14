# Graph Report - postline  (2026-12-14)

## Corpus Check
- 250 files · ~272,982 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 57 file(s) not represented in the graph (top: .css 52, .example 2, .jsonc 2)

## Summary
- 1882 nodes · 5544 edges · 94 communities (78 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 79 edges (avg confidence: 0.91)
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
- Button
- main.tsx
- PipelineEditor.tsx
- queries.ts
- 0001_init.sql
- shared/src/index.ts
- setup.ts
- Driving Postline from your own agent (MCP)
- api/package.json
- ui/index.ts
- Make.tsx
- Postline features
- package.json
- agent.ts
- access.ts
- cron.ts
- runView.ts
- lib/media.ts
- react
- RunStage.tsx
- stages.ts
- ApiError
- Calendar.tsx
- Setup.tsx
- postline-runner.mjs
- format.ts
- RunLog.tsx
- pipeline.ts
- posts.ts
- shared/test/pipeline.test.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- sphere.ts
- Making Claude work your way
- README.md
- MediaStore
- Architecture
- Pipelines
- legs.test.ts
- Commands
- Every day
- guard.mjs
- Engine
- web/tsconfig.json
- log
- routes/oauth.ts
- manual-posts.test.ts
- deploy-live.mjs
- api/tsconfig.json
- createSymbiote
- Postline runner
- src/score.ts
- shared/tsconfig.json
- Postline
- Ponytail
- secrets.ts
- call
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- 2026-12-04
- Backlog
- ai-engine.ts
- oauth.test.ts
- Credits
- runs.ts
- coverage.ts
- PlatformPreview.tsx
- src/skills.ts
- Where posts go
- Pipeline
- scheduler/index.ts
- check-css.mjs
- db/skills.ts
- db/metrics.ts
- views.ts
- apply-migrations.ts
- Overlay.tsx

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 95 edges
2. `Button` - 77 edges
3. `ApiError` - 63 edges
4. `react` - 56 edges
5. `PipelineEditor()` - 41 edges
6. `toast()` - 41 edges
7. `call()` - 39 edges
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
- `Next up` --references--> `Scheduler`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/scheduler/types.ts
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts

## Import Cycles
- None detected.

## Communities (94 total, 16 thin omitted)

### Community 0 - "lib/api.ts"
Cohesion: 0.07
Nodes (29): RetryRun(), Leg, STATE, SettingGroup(), UsageMeter(), Activity, AgentToken, AiEngine (+21 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (40): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+32 more)

### Community 2 - "server.ts"
Cohesion: 0.11
Nodes (25): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+17 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "Button"
Cohesion: 0.11
Nodes (46): Composer(), BriefEditor(), HandoffField(), NotesStepBody(), PasteSheet(), Shared(), StepPanel(), NewPipelineSheet() (+38 more)

### Community 5 - "main.tsx"
Cohesion: 0.13
Nodes (14): SetupGate(), MOVED, NAV, NavItem, newPath(), Part, go(), queryClient (+6 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.09
Nodes (42): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+34 more)

### Community 7 - "queries.ts"
Cohesion: 0.17
Nodes (25): ProgressBar(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, keys, useEditPost() (+17 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "shared/src/index.ts"
Cohesion: 0.08
Nodes (23): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+15 more)

### Community 10 - "setup.ts"
Cohesion: 0.09
Nodes (32): deleteSetting(), settingsFor(), completeSetup(), getWorkspace(), renameWorkspace(), setupCounts(), WorkspaceRow, AI_ENGINES (+24 more)

### Community 11 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "ui/index.ts"
Cohesion: 0.11
Nodes (32): CaptureButton(), Overlays(), ProjectSwitcher(), Shell(), NoteRow(), ButtonProps, IconButton, IconButtonProps (+24 more)

### Community 14 - "Make.tsx"
Cohesion: 0.15
Nodes (20): AgentLine(), AgentNode, whenText(), SectionLabel(), Tab, tabPanelProps(), Tabs(), useStudio() (+12 more)

### Community 15 - "Postline features"
Cohesion: 0.14
Nodes (14): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+6 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "agent.ts"
Cohesion: 0.16
Nodes (13): accountInProject(), addUsage(), parse(), plain(), plainText(), AGENT_POST_FIELDS, hits, learningsBody (+5 more)

### Community 18 - "access.ts"
Cohesion: 0.13
Nodes (22): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), ownerOnly(), requireActor(), resolveActor() (+14 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (33): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+25 more)

### Community 20 - "runView.ts"
Cohesion: 0.12
Nodes (21): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+13 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (52): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+44 more)

### Community 22 - "react"
Cohesion: 0.11
Nodes (45): FILTERS, NotesPanel(), FORMAT_ICON, PostCard(), ResultRow(), Coverage(), dayNum(), platformName() (+37 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.17
Nodes (19): Frame, Geo, Pointer, stageGeo(), Pal, RGB, CREATE, KIND_ICON (+11 more)

### Community 24 - "stages.ts"
Cohesion: 0.15
Nodes (16): PostListQuery, PostRow, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS (+8 more)

### Community 25 - "ApiError"
Cohesion: 0.37
Nodes (12): editPost(), getPost(), setScore(), transition(), rescoreWithEngine(), ApiError, notFound(), unschedule() (+4 more)

### Community 26 - "Calendar.tsx"
Cohesion: 0.35
Nodes (11): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+3 more)

### Community 27 - "Setup.tsx"
Cohesion: 0.09
Nodes (56): factLines(), ProjectSettings(), Section(), SECTIONS, AccountsEditor(), AiFields(), AiForm(), KINDS (+48 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+9 more)

### Community 29 - "format.ts"
Cohesion: 0.13
Nodes (23): AgentIsland(), SHORT, WHAT, HistorySheet(), savedByLabel(), what(), Select(), ActivityRun (+15 more)

### Community 30 - "RunLog.tsx"
Cohesion: 0.20
Nodes (18): RunLegs, RunPanel(), fmtTime(), useRun(), Body(), ICON, KIND, RunCost() (+10 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (41): TOOL_ICON, WorkspaceConfig, BELOW, BRIEF_FROM_SETTINGS, CODE_MODE_TYPES, compilePlan(), defaultStepBrief(), emptySteps() (+33 more)

### Community 32 - "posts.ts"
Cohesion: 0.13
Nodes (22): insertMetrics(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, postsInScheduler(), scheduledPerChannel() (+14 more)

### Community 33 - "shared/test/pipeline.test.ts"
Cohesion: 0.15
Nodes (25): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), compileLegs() (+17 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "sphere.ts"
Cohesion: 0.18
Nodes (18): clamp(), hex(), mix(), readPalette(), toRgb(), WHITE, createReactor(), SPIN (+10 more)

### Community 38 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Ideas, Make: Live, Make: Recipes, Making Claude work your way, Settings: Project, Skills, Slop check (+3 more)

### Community 40 - "MediaStore"
Cohesion: 0.22
Nodes (5): ByteRange, MediaStore, r2Store(), StoredFile, Media storage

### Community 41 - "Architecture"
Cohesion: 0.13
Nodes (13): runs(), A research run, end to end, Architecture, Data, MCP server, The big picture, The dashboard, The post lifecycle (+5 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "legs.test.ts"
Cohesion: 0.10
Nodes (22): startRun(), getSetting(), getSecret(), routineCredentials(), credentials(), FireResult, ROUTINE_FIRES_PER_HOUR, RoutineClient (+14 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "Every day"
Cohesion: 0.20
Nodes (10): Every day, Home, Library, Plan: Board, Plan: Calendar, Project switcher, Review, Search (+2 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 50 - "routes/oauth.ts"
Cohesion: 0.07
Nodes (32): AGENT_TOKEN_PREFIX, AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients() (+24 more)

### Community 51 - "manual-posts.test.ts"
Cohesion: 0.24
Nodes (8): asAgent(), create(), json(), Out, addNote(), json(), list(), Note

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
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "src/score.ts"
Cohesion: 0.11
Nodes (16): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it), Pieces, computeScore(), RULE_FAIL_CAP, ruleCheckSchema (+8 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "secrets.ts"
Cohesion: 0.62
Nodes (6): aad(), aesKey(), b64decode(), b64encode(), decryptSetting(), encryptSetting()

### Community 62 - "call"
Cohesion: 0.10
Nodes (23): createScheduledRun(), publicSettings(), putSetting(), SettingRow, Complete, asRoutine(), call(), NWT (+15 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.07
Nodes (41): listLearnings(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), markNotesUsed(), NoteRow (+33 more)

### Community 74 - "2026-12-04"
Cohesion: 0.40
Nodes (5): 2026-12-04, Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare platform, Scheduler is pluggable (differs from the spec)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "ai-engine.ts"
Cohesion: 0.12
Nodes (26): addLearnings(), LEARNING_MIN_POSTS, LearningRow, NewLearning, ResultLine, resultsTable(), weekOf(), createPost() (+18 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "runs.ts"
Cohesion: 0.10
Nodes (43): activeRunOf(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+35 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "PlatformPreview.tsx"
Cohesion: 0.07
Nodes (47): checksFor(), ProjectDraft, ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText() (+39 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.13
Nodes (16): fetchSkillText(), STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), rawSkillUrl() (+8 more)

### Community 83 - "Where posts go"
Cohesion: 0.33
Nodes (6): Images and video, Learn, Scheduler outbox, Unschedule, Weekly learnings, Where posts go

### Community 84 - "Pipeline"
Cohesion: 0.17
Nodes (14): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), PipelineVersion, dayList(), PIPELINE_HISTORY_MAX, PIPELINE_VERSION_ACTIONS (+6 more)

### Community 85 - "scheduler/index.ts"
Cohesion: 0.10
Nodes (17): K, bufferMetrics(), BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform() (+9 more)

### Community 86 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 89 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.10
Nodes (26): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+18 more)

### Community 91 - "views.ts"
Cohesion: 0.14
Nodes (14): approvedNeedingMedia(), runnerQueue, app, runnerProblem, agent, api, setup, Acc (+6 more)

### Community 97 - "Overlay.tsx"
Cohesion: 0.53
Nodes (5): Drawer(), Frame(), FullView(), OverlayProps, useModal()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 605 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `shared/src/index.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07308377896613191 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07822410147991543 - nodes in this community are weakly interconnected._
- **Why does `pipelineProblems()` connect `shared/test/pipeline.test.ts` to `PipelineEditor.tsx`, `routes/api.ts`, `Pipelines`, `src/skills.ts`, `views.ts`, `pipeline.ts`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10582010582010581 - nodes in this community are weakly interconnected._