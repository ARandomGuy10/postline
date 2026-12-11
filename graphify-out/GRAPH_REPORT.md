# Graph Report - postline  (2026-12-11)

## Corpus Check
- 221 files · ~231,158 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 50 file(s) not represented in the graph (top: .css 45, .example 2, .jsonc 2)

## Summary
- 1662 nodes · 4722 edges · 80 communities (68 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 59 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d6896714`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- call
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
- runs.ts
- stages.ts
- lib/media.ts
- RunLog.tsx
- agent.ts
- server.ts
- PipelineSwitcher.tsx
- src/score.ts
- lib/api.ts
- postline-runner.mjs
- Driving Postline from your own agent (MCP)
- src/pipeline-history.ts
- pipeline.ts
- Studio.tsx
- pipeline-run.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- agent.ts
- shared/src/index.ts
- README.md
- db/pipeline-history.ts
- Architecture
- Pipelines
- runner-offline.test.ts
- Commands
- deploy-live.mjs
- RunStage.tsx
- StepSkills.tsx
- web/tsconfig.json
- Backlog
- routes/oauth.ts
- guard.mjs
- api/tsconfig.json
- shared/test/pipeline.test.ts
- SkLines
- Postline runner
- shared/tsconfig.json
- views.ts
- Ponytail
- src/score.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- Today.tsx
- log
- oauth.test.ts
- Credits
- coverage.ts
- src/skills.ts
- manual-posts.test.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 84 edges
2. `Button` - 71 edges
3. `ApiError` - 58 edges
4. `react` - 52 edges
5. `PipelineEditor()` - 37 edges
6. `toast()` - 37 edges
7. `call()` - 33 edges
8. `Sk()` - 31 edges
9. `Review()` - 31 edges
10. `useOverlayParam()` - 30 edges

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

## Communities (80 total, 12 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.12
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (45): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+37 more)

### Community 2 - "call"
Cohesion: 0.17
Nodes (12): asRoutine(), call(), addNote(), json(), list(), Note, post(), setupState() (+4 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "ApiError"
Cohesion: 0.16
Nodes (31): createPost(), editPost(), getPost(), setScore(), transition(), projectBy(), runWithEngine(), getSetting() (+23 more)

### Community 5 - "ProjectSettings.tsx"
Cohesion: 0.12
Nodes (19): EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostRow, postsInScheduler(), scheduledPerChannel() (+11 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (33): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+25 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.17
Nodes (26): NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, keys, useAccounts(), useEditPost() (+18 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.13
Nodes (26): AccountsEditor(), ButtonProps, IconButton, IconButtonProps, Icon(), IconName, ICONS, IconLink() (+18 more)

### Community 10 - "config.ts"
Cohesion: 0.09
Nodes (34): deleteSetting(), settingsFor(), completeSetup(), getWorkspace(), renameWorkspace(), setupCounts(), WorkspaceRow, AI_ENGINES (+26 more)

### Community 11 - "Setup.tsx"
Cohesion: 0.14
Nodes (23): SetupGate(), BrandMark(), Sk(), StepBars(), api, useProjects(), useSetup(), queryClient (+15 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "projects.ts"
Cohesion: 0.15
Nodes (16): freshNotes(), accountExists(), accountPlatform(), AccountRow, agentContext(), archiveProject(), createAccount(), createProject() (+8 more)

### Community 14 - "server.ts"
Cohesion: 0.21
Nodes (17): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+9 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.10
Nodes (22): createScheduledRun(), getRun(), logSkippedRun(), startRun(), publicSettings(), putSetting(), SettingRow, NWT (+14 more)

### Community 18 - "access.ts"
Cohesion: 0.13
Nodes (21): AccessClaims, Caller, keySet(), resolveActor(), resolveCaller(), AgentCaller, AppEnv, DEFAULT_WORKSPACE (+13 more)

### Community 19 - "runs.ts"
Cohesion: 0.12
Nodes (23): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), approvedNeedingMedia(), daysCovered() (+15 more)

### Community 20 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (57): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+49 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.17
Nodes (20): RetryRun(), ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal() (+12 more)

### Community 23 - "agent.ts"
Cohesion: 0.16
Nodes (13): accountInProject(), listProjects(), parse(), plain(), plainText(), AGENT_POST_FIELDS, hits, newPost (+5 more)

### Community 24 - "server.ts"
Cohesion: 0.06
Nodes (48): requireActor(), workspaceFor(), checksFor(), apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp() (+40 more)

### Community 25 - "PipelineSwitcher.tsx"
Cohesion: 0.23
Nodes (11): DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), DISPLAY_TZ, useCreatePipeline(), nextRun() (+3 more)

### Community 26 - "src/score.ts"
Cohesion: 0.21
Nodes (19): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), Kbd() (+11 more)

### Community 27 - "lib/api.ts"
Cohesion: 0.06
Nodes (57): AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), ChannelMatcher() (+49 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 30 - "src/pipeline-history.ts"
Cohesion: 0.36
Nodes (7): dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), STEP_INFO, WEEKDAYS

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (39): BELOW, BRIEF_FROM_SETTINGS, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue() (+31 more)

### Community 32 - "Studio.tsx"
Cohesion: 0.12
Nodes (23): AgentLine(), AgentNode, HistorySheet(), savedByLabel(), what(), day, fmtAgo(), plural() (+15 more)

### Community 33 - "pipeline-run.ts"
Cohesion: 0.18
Nodes (7): MediaStore, Media storage, Shipped recently, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, What hosted SaaS adds later (not now)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "agent.ts"
Cohesion: 0.12
Nodes (17): addRunEvents(), claimLocalRun(), countRunPosts(), listRunEvents(), listRunPosts(), listRuns(), MAX_RUN_EVENTS, RunEvent (+9 more)

### Community 38 - "shared/src/index.ts"
Cohesion: 0.18
Nodes (10): scaleMix(), withDraftCount(), local, MONDAY_0830_AMS, Need, Out, pipeline, save() (+2 more)

### Community 40 - "db/pipeline-history.ts"
Cohesion: 0.33
Nodes (6): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), PIPELINE_HISTORY_MAX, PipelineVersionAction

### Community 41 - "Architecture"
Cohesion: 0.15
Nodes (12): runs(), A research run, end to end, Architecture, Data, MCP server, Scheduler adapters, The big picture, The dashboard (+4 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (12): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "runner-offline.test.ts"
Cohesion: 0.13
Nodes (11): rules, asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, needs() (+3 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 46 - "RunStage.tsx"
Cohesion: 0.05
Nodes (63): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+55 more)

### Community 47 - "StepSkills.tsx"
Cohesion: 0.13
Nodes (32): BriefEditor(), HandoffField(), StepPanel(), factLines(), ProjectSettings(), Section(), SECTIONS, AddSkillSheet() (+24 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 50 - "routes/oauth.ts"
Cohesion: 0.07
Nodes (32): AGENT_TOKEN_PREFIX, agentFrom(), agentTokenFor(), AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex() (+24 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "shared/test/pipeline.test.ts"
Cohesion: 0.14
Nodes (12): actorFromClaims(), env, 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT (+4 more)

### Community 55 - "SkLines"
Cohesion: 0.16
Nodes (33): Composer(), FILTERS, NoteRow(), NotesPanel(), SendBackSheet(), ProjectForm(), WorkspaceForm(), Button (+25 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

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
Nodes (20): ownerOnly(), scheduled(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it), Pieces (+12 more)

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
Nodes (34): listPostMedia(), addNote(), deleteNote(), getNote(), listNotes(), markNotesUsed(), NoteRow, notesForPost() (+26 more)

### Community 74 - "Today.tsx"
Cohesion: 0.19
Nodes (15): FORMAT_ICON, PostCard(), Coverage(), dayNum(), platformName(), PLATFORMS, accentVar(), ProjectDot() (+7 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 82 - "src/skills.ts"
Cohesion: 0.09
Nodes (28): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), out(), SkillOut, SkillRow (+20 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 549 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12091038406827881 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07020408163265306 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `ProjectSettings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11692307692307692 - nodes in this community are weakly interconnected._