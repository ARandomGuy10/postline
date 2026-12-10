# Graph Report - postline  (2026-12-10)

## Corpus Check
- 203 files · ~186,059 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1487 nodes · 4152 edges · 76 communities (65 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dad1b140`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- ApiError
- web/package.json
- shared/src/index.ts
- queries.ts
- PipelineEditor.tsx
- react
- 0001_init.sql
- ui/index.ts
- views.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- config.ts
- Postline features
- package.json
- ref_vitest
- access.ts
- agent.ts
- StepTools.tsx
- oauth.test.ts
- RunLog.tsx
- api/test/pipeline.test.ts
- Studio.tsx
- routes/api.ts
- RunStage.tsx
- lib/api.ts
- postline-runner.mjs
- api/test/skills.test.ts
- src/skills.ts
- pipeline.ts
- Button
- Postline
- Setting up Postline
- shared/package.json
- compilerOptions
- ai-engine.ts
- AgentsSection.tsx
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- db/skills.ts
- notes.test.ts
- web/tsconfig.json
- Backlog
- coverage.ts
- slop.ts
- guard.mjs
- api/tsconfig.json
- mcp.test.ts
- 2026-12-04
- Postline runner
- How Postline is sold
- shared/tsconfig.json
- Ponytail
- stages.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- cron.ts
- log
- startRun
- Credits

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 80 edges
2. `Button` - 69 edges
3. `react` - 51 edges
4. `ApiError` - 45 edges
5. `toast()` - 34 edges
6. `PipelineEditor()` - 33 edges
7. `useOverlayParam()` - 30 edges
8. `Sk()` - 29 edges
9. `Review()` - 29 edges
10. `call()` - 27 edges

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

## Communities (76 total, 11 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.12
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (46): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), Swatch, Accent (+38 more)

### Community 2 - "ApiError"
Cohesion: 0.14
Nodes (28): createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail(), PostEdit (+20 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "shared/src/index.ts"
Cohesion: 0.10
Nodes (17): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, currency (+9 more)

### Community 5 - "queries.ts"
Cohesion: 0.12
Nodes (33): Composer(), FILTERS, NoteRow(), NotesPanel(), NewPipelineSheet(), ProjectSettings(), Section(), SECTIONS (+25 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (35): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HandoffField() (+27 more)

### Community 7 - "react"
Cohesion: 0.07
Nodes (69): AgentIsland(), SHORT, WHAT, CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime() (+61 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.08
Nodes (36): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+28 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.15
Nodes (22): ButtonProps, IconButtonProps, Icon(), IconName, ICONS, IconLink(), MenuItem, accentVar() (+14 more)

### Community 10 - "views.ts"
Cohesion: 0.10
Nodes (20): AppEnv, Env, app, aiReady(), schedulerReady(), FireResult, RoutineClient, api (+12 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (28): AGENT_TOKEN_PREFIX, agentTokenFor(), AgentTokenRow, createAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken() (+20 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (30): listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), AccountRow, archiveProject(), createAccount(), createProject() (+22 more)

### Community 14 - "config.ts"
Cohesion: 0.16
Nodes (19): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, envRoutine(), K, PublicConfig, putSecret() (+11 more)

### Community 15 - "Postline features"
Cohesion: 0.06
Nodes (35): Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day (+27 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.12
Nodes (15): publicSettings(), putSetting(), SettingRow, asRoutine(), rules, call(), NWT, seedPost() (+7 more)

### Community 18 - "access.ts"
Cohesion: 0.21
Nodes (14): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+6 more)

### Community 19 - "agent.ts"
Cohesion: 0.11
Nodes (23): addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+15 more)

### Community 20 - "StepTools.tsx"
Cohesion: 0.27
Nodes (9): NamePicker(), StepTools(), TOOL_ICON, Chip(), STEP_TOOLS, StepConfig, StepTool, TOOL_NAME (+1 more)

### Community 21 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 22 - "RunLog.tsx"
Cohesion: 0.20
Nodes (17): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), fmtDayTime() (+9 more)

### Community 23 - "api/test/pipeline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, Out, pipeline, save()

### Community 24 - "Studio.tsx"
Cohesion: 0.09
Nodes (40): AgentLine(), AgentNode, DAY, PipelineSwitcher(), Start, whenText(), Coverage(), dayNum() (+32 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.12
Nodes (20): addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), markNotesUsed(), NoteRow, notesForPost() (+12 more)

### Community 26 - "RunStage.tsx"
Cohesion: 0.05
Nodes (64): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+56 more)

### Community 27 - "lib/api.ts"
Cohesion: 0.08
Nodes (28): lines(), ProjectDraft, Account, Activity, ActivityRun, AgentToken, AiEngine, ConnectRequest (+20 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "api/test/skills.test.ts"
Cohesion: 0.47
Nodes (4): add(), json(), savePipeline(), SkillOut

### Community 30 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (39): BriefEditor(), BELOW, BRIEF_FROM_SETTINGS, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS (+31 more)

### Community 32 - "Button"
Cohesion: 0.12
Nodes (40): AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label(), Row() (+32 more)

### Community 33 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 34 - "Setting up Postline"
Cohesion: 0.13
Nodes (15): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+7 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "ai-engine.ts"
Cohesion: 0.10
Nodes (27): agentContext(), runWithEngine(), anthropicComplete(), cap(), cleanScore(), Complete, completeFor(), DEFAULT_MODEL (+19 more)

### Community 38 - "AgentsSection.tsx"
Cohesion: 0.30
Nodes (13): PasteSheet(), CopyField(), EmptyState(), FoldRow(), Sheet(), AgentsSection(), ConnectSheet(), KEY (+5 more)

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard, The post lifecycle (+2 more)

### Community 42 - "Pipelines"
Cohesion: 0.20
Nodes (10): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+2 more)

### Community 43 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 46 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 47 - "notes.test.ts"
Cohesion: 0.60
Nodes (4): addNote(), json(), list(), Note

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.25
Nodes (7): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility, Shipped recently

### Community 50 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 51 - "slop.ts"
Cohesion: 0.22
Nodes (8): DEFAULT_PIPELINE, escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, slopBrief(), slopCheck(), SlopFlag

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "mcp.test.ts"
Cohesion: 0.83
Nodes (3): asAgent(), rpc(), tool()

### Community 55 - "2026-12-04"
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "How Postline is sold"
Cohesion: 0.33
Nodes (5): How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "cron.ts"
Cohesion: 0.18
Nodes (21): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns(), skillLookup() (+13 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "startRun"
Cohesion: 0.11
Nodes (17): ownerOnly(), startRun(), getSetting(), getSecret(), routineCredentials(), requireScheduler(), schedulerFor(), Changelog (+9 more)

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 518 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12162162162162163 - nodes in this community are weakly interconnected._
- **Why does `Architecture` connect `Architecture` to `startRun`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06901960784313725 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `ApiError` be split into smaller, more focused modules?**
  _Cohesion score 0.14204545454545456 - nodes in this community are weakly interconnected._