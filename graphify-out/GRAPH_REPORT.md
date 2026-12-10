# Graph Report - postline  (2026-12-10)

## Corpus Check
- 210 files · ~197,857 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1564 nodes · 4393 edges · 83 communities (70 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8924fb10`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- cron.ts
- web/package.json
- shared/src/index.ts
- toast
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
- Shell.tsx
- oauth.test.ts
- RunLog.tsx
- RunStage.tsx
- Studio.tsx
- routes/api.ts
- sphere.ts
- runView.ts
- postline-runner.mjs
- call
- src/skills.ts
- pipeline.ts
- Button
- db/oauth.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- ai-engine.ts
- api/test/skills.test.ts
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- db/skills.ts
- StepTools.tsx
- web/tsconfig.json
- Backlog
- coverage.ts
- slop.ts
- guard.mjs
- api/tsconfig.json
- AgentsSection.tsx
- 2026-12-04
- Postline runner
- How Postline is sold
- shared/tsconfig.json
- ulid
- Ponytail
- posts.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- oauth.test.ts
- Today.tsx
- log
- Scheduler
- api/test/pipeline.test.ts
- Credits
- Engine
- createSymbiote
- Postline
- apply-migrations.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 80 edges
2. `Button` - 69 edges
3. `ApiError` - 55 edges
4. `react` - 51 edges
5. `toast()` - 36 edges
6. `PipelineEditor()` - 33 edges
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
Cohesion: 0.14
Nodes (13): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+5 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (42): themeItems(), AngleDial(), snap(), SettingGroup(), Accent, ACCENTS, angleVars(), Appearance (+34 more)

### Community 2 - "cron.ts"
Cohesion: 0.15
Nodes (18): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns(), Env (+10 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (37): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+29 more)

### Community 4 - "shared/src/index.ts"
Cohesion: 0.12
Nodes (16): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, currency (+8 more)

### Community 5 - "toast"
Cohesion: 0.18
Nodes (25): Composer(), BriefEditor(), HandoffField(), NotesStepBody(), Shared(), StepPanel(), AddSkillSheet(), skillNames() (+17 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.09
Nodes (43): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+35 more)

### Community 7 - "react"
Cohesion: 0.16
Nodes (25): ProjectSwitcher(), Icon(), Menu(), LIMITS, PlatformPreview(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+17 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.10
Nodes (33): FORMAT_ICON, PostCard(), ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch (+25 more)

### Community 10 - "views.ts"
Cohesion: 0.11
Nodes (24): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, aiReady(), envRoutine(), PublicConfig, putSecret() (+16 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.11
Nodes (12): LOOPBACK, oauth, OAUTH_SCOPE, oauthApi, origin(), protectedResource(), registration, resourceUrl() (+4 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (31): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+23 more)

### Community 13 - "setup.ts"
Cohesion: 0.12
Nodes (27): accountExists(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount(), listAccounts() (+19 more)

### Community 14 - "config.ts"
Cohesion: 0.14
Nodes (24): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+16 more)

### Community 15 - "Postline features"
Cohesion: 0.06
Nodes (36): Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day (+28 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.15
Nodes (9): publicSettings(), putSetting(), SettingRow, NWT, seedPost(), WS, at, configured (+1 more)

### Community 18 - "access.ts"
Cohesion: 0.17
Nodes (18): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), ownerOnly(), requireActor() (+10 more)

### Community 19 - "agent.ts"
Cohesion: 0.09
Nodes (29): addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+21 more)

### Community 20 - "Shell.tsx"
Cohesion: 0.21
Nodes (19): NAV, Overlays(), Shell(), FILTERS, NoteRow(), NotesPanel(), Kbd(), SearchBox() (+11 more)

### Community 21 - "oauth.test.ts"
Cohesion: 0.08
Nodes (47): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+39 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.22
Nodes (11): ICON, RunPanel(), fmtTime(), useRun(), ItemKind, RUN_STAGES, RUN_VISUALS, ICON (+3 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.17
Nodes (20): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+12 more)

### Community 24 - "Studio.tsx"
Cohesion: 0.15
Nodes (19): AgentLine(), AgentNode, whenText(), Tab, tabPanelProps(), Tabs(), useStudio(), Actions (+11 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.08
Nodes (32): getMedia(), addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+24 more)

### Community 26 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 27 - "runView.ts"
Cohesion: 0.15
Nodes (17): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+9 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "call"
Cohesion: 0.18
Nodes (12): asRoutine(), call(), MediaJson, PNG, usage(), addNote(), json(), list() (+4 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.12
Nodes (17): Pipeline, STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX (+9 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (44): skillLookup(), runPayload(), withDraftCount(), pipelineOut(), projectOut(), BELOW, compilePlan(), defaultStepBrief() (+36 more)

### Community 32 - "Button"
Cohesion: 0.06
Nodes (86): ProjectSettings(), Section(), SECTIONS, RetryRun(), SendBackSheet(), AccountsEditor(), AiFields(), AiForm() (+78 more)

### Community 33 - "db/oauth.ts"
Cohesion: 0.21
Nodes (12): sha256Hex(), approveRequest(), countClients(), createAppToken(), denyRequest(), getClient(), MAX_CLIENTS, OAuthClientRow (+4 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "ai-engine.ts"
Cohesion: 0.10
Nodes (39): freshNotes(), markNotesUsed(), createPost(), editPost(), getPost(), setScore(), transition(), agentContext() (+31 more)

### Community 38 - "api/test/skills.test.ts"
Cohesion: 0.23
Nodes (8): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, DEFAULT_PIPELINE

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.17
Nodes (12): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+4 more)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, Data, MCP server, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.20
Nodes (10): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+2 more)

### Community 43 - "server.ts"
Cohesion: 0.18
Nodes (16): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+8 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 46 - "db/skills.ts"
Cohesion: 0.22
Nodes (13): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+5 more)

### Community 47 - "StepTools.tsx"
Cohesion: 0.21
Nodes (11): NamePicker(), StepTools(), TOOL_ICON, Chip(), WorkspaceConfig, RunnerInventory, STEP_TOOLS, StepConfig (+3 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 50 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 51 - "slop.ts"
Cohesion: 0.40
Nodes (5): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, SlopFlag

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "AgentsSection.tsx"
Cohesion: 0.33
Nodes (10): IconButton, CopyField(), FoldRow(), AgentToken, AgentsSection(), ConnectSheet(), KEY, NewTokenSheet() (+2 more)

### Community 55 - "2026-12-04"
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "How Postline is sold"
Cohesion: 0.17
Nodes (8): MediaStore, Media storage, Shipped recently, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "ulid"
Cohesion: 0.22
Nodes (8): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), createClient(), createRequest(), ulid(), projectRulesSchema

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "posts.ts"
Cohesion: 0.09
Nodes (31): EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow, postsInScheduler() (+23 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 74 - "Today.tsx"
Cohesion: 0.14
Nodes (21): AgentIsland(), SHORT, WHAT, Coverage(), dayNum(), platformName(), PLATFORMS, SectionLabel() (+13 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "Scheduler"
Cohesion: 0.17
Nodes (7): schedulerFor(), Scheduler, Code graph (graphify) and ponytail, Commands, Hard rules, UI rules (check every screen before showing it), Scheduler adapters

### Community 77 - "api/test/pipeline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, Out, pipeline, save()

### Community 80 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 533 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1431451612903226 - nodes in this community are weakly interconnected._
- **Why does `Architecture` connect `Architecture` to `How Postline is sold`, `Scheduler`, `ai-engine.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0730804810360777 - nodes in this community are weakly interconnected._
- **Why does `Postline features` connect `Postline features` to `README.md`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._