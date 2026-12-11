# Graph Report - postline  (2026-12-11)

## Corpus Check
- 210 files · ~205,472 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1577 nodes · 4438 edges · 83 communities (70 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `491d8c5b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- ApiError
- web/package.json
- tools.ts
- Icon
- PipelineEditor.tsx
- shared/src/index.ts
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- react
- Postline features
- package.json
- ref_vitest
- api/src/index.ts
- runs.ts
- cron.ts
- lib/media.ts
- RunLog.tsx
- stages.ts
- Studio.tsx
- routes/api.ts
- sphere.ts
- queries.ts
- postline-runner.mjs
- ProjectSettings.tsx
- RunStage.tsx
- pipeline.ts
- lib/api.ts
- access.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- call
- src/skills.ts
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- runView.ts
- db/skills.ts
- web/tsconfig.json
- Backlog
- Engine
- slop.ts
- guard.mjs
- api/tsconfig.json
- createSymbiote
- 2026-12-04
- Postline runner
- MediaStore
- shared/tsconfig.json
- api/test/pipeline.test.ts
- Ponytail
- agent.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- StepTools.tsx
- Today.tsx
- log
- oauth.test.ts
- coverage.ts
- Credits
- schedulerFor
- CLAUDE.md
- Postline
- apply-migrations.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 81 edges
2. `Button` - 69 edges
3. `ApiError` - 55 edges
4. `react` - 51 edges
5. `toast()` - 36 edges
6. `PipelineEditor()` - 34 edges
7. `useOverlayParam()` - 30 edges
8. `call()` - 29 edges
9. `Sk()` - 29 edges
10. `Review()` - 29 edges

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

## Communities (83 total, 13 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.12
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (37): AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance(), darkQuery() (+29 more)

### Community 2 - "ApiError"
Cohesion: 0.18
Nodes (25): EDIT_COLUMNS, editPost(), getPost(), NewPost, PostEdit, postsInScheduler(), Sendable, sendablePosts() (+17 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "tools.ts"
Cohesion: 0.10
Nodes (17): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, currency (+9 more)

### Community 5 - "Icon"
Cohesion: 0.12
Nodes (44): Composer(), FILTERS, NoteRow(), NotesPanel(), LibrarySheet(), PasteSheet(), AddSkillSheet(), SkillRow() (+36 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (37): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HandoffField() (+29 more)

### Community 7 - "shared/src/index.ts"
Cohesion: 0.17
Nodes (22): PlatformPreview(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, useEditPost(), usePost(), useTransition() (+14 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.12
Nodes (25): ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch, IconName, ICONS (+17 more)

### Community 10 - "config.ts"
Cohesion: 0.13
Nodes (25): deleteSetting(), getSetting(), settingsFor(), anthropicComplete(), completeFor(), AI_ENGINES, AiEngine, aiEngineOf() (+17 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.10
Nodes (25): createAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+17 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.11
Nodes (29): listAgentTokens(), revokeAgentToken(), accountExists(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+21 more)

### Community 14 - "react"
Cohesion: 0.10
Nodes (45): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+37 more)

### Community 15 - "Postline features"
Cohesion: 0.06
Nodes (36): Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day (+28 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.13
Nodes (12): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, asRoutine(), NWT, seedPost(), WS (+4 more)

### Community 18 - "api/src/index.ts"
Cohesion: 0.12
Nodes (18): AppEnv, Env, app, aiReady(), agent, api, oauth, oauthApi (+10 more)

### Community 19 - "runs.ts"
Cohesion: 0.10
Nodes (24): addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+16 more)

### Community 20 - "cron.ts"
Cohesion: 0.15
Nodes (24): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns(), skillLookup() (+16 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (48): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+40 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.21
Nodes (15): ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), fmtTime() (+7 more)

### Community 23 - "stages.ts"
Cohesion: 0.15
Nodes (17): PostListQuery, PostRow, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS (+9 more)

### Community 24 - "Studio.tsx"
Cohesion: 0.11
Nodes (27): AgentLine(), AgentNode, DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), SectionLabel() (+19 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.10
Nodes (23): getMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+15 more)

### Community 26 - "sphere.ts"
Cohesion: 0.16
Nodes (20): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+12 more)

### Community 27 - "queries.ts"
Cohesion: 0.10
Nodes (46): AccountsEditor(), AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines() (+38 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "ProjectSettings.tsx"
Cohesion: 0.17
Nodes (21): ProjectSettings(), Section(), SECTIONS, NamePicker(), RetryRun(), lines(), ProjectDraft, ProjectForm() (+13 more)

### Community 30 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (38): BriefEditor(), BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue() (+30 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.10
Nodes (19): LIMITS, Account, Activity, AgentToken, AiEngine, Channel, ConnectRequest, Media (+11 more)

### Community 33 - "access.ts"
Cohesion: 0.17
Nodes (17): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+9 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "call"
Cohesion: 0.16
Nodes (14): call(), MediaJson, PNG, usage(), addNote(), json(), list(), Note (+6 more)

### Community 38 - "src/skills.ts"
Cohesion: 0.13
Nodes (16): Pipeline, STEP_TYPES, StepType, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd() (+8 more)

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard, The post lifecycle (+2 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (12): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 46 - "runView.ts"
Cohesion: 0.14
Nodes (18): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+10 more)

### Community 47 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 51 - "slop.ts"
Cohesion: 0.33
Nodes (6): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, slopBrief(), SlopFlag

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 55 - "2026-12-04"
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "MediaStore"
Cohesion: 0.17
Nodes (8): MediaStore, Media storage, Shipped recently, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "api/test/pipeline.test.ts"
Cohesion: 0.18
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+2 more)

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "agent.ts"
Cohesion: 0.08
Nodes (32): markNotesUsed(), createPost(), accountInProject(), agentContext(), cap(), cleanScore(), DEFAULT_MODEL, draftOut (+24 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "StepTools.tsx"
Cohesion: 0.20
Nodes (9): StepTools(), TOOL_ICON, WorkspaceConfig, RunnerInventory, STEP_TOOLS, StepConfig, StepTool, TOOL_NAME (+1 more)

### Community 74 - "Today.tsx"
Cohesion: 0.16
Nodes (21): AgentIsland(), SHORT, WHAT, Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot() (+13 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 77 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 79 - "schedulerFor"
Cohesion: 0.29
Nodes (7): ownerOnly(), scheduled(), requireScheduler(), schedulerFor(), Hard rules, Scheduler adapters, What an agent can and can't do

### Community 80 - "CLAUDE.md"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 534 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Settings.tsx`, `web/package.json`, `Icon`, `PipelineEditor.tsx`, `shared/src/index.ts`, `StepTools.tsx`, `Today.tsx`, `ui/index.ts`, `RunLog.tsx`, `Studio.tsx`, `queries.ts`, `ProjectSettings.tsx`, `RunStage.tsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12162162162162163 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07926829268292683 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `tools.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1038961038961039 - nodes in this community are weakly interconnected._