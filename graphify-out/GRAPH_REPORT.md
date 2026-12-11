# Graph Report - postline  (2026-12-11)

## Corpus Check
- 210 files · ~210,546 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1579 nodes · 4446 edges · 82 communities (69 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e8385a2c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- theme.ts
- main.tsx
- web/package.json
- server.ts
- Button
- PipelineEditor.tsx
- queries.ts
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- Calendar.tsx
- Postline features
- package.json
- helpers.ts
- access.ts
- ApiError
- outbox.ts
- lib/media.ts
- RunLog.tsx
- stages.ts
- Button
- routes/api.ts
- RunStage.tsx
- queries.ts
- postline-runner.mjs
- call
- src/skills.ts
- pipeline.ts
- Setup.tsx
- lib/api.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- shared/src/index.ts
- db/skills.ts
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- Studio.tsx
- Commands
- deploy-live.mjs
- db/skills.ts
- PipelineSwitcher.tsx
- web/tsconfig.json
- Backlog
- coverage.ts
- slop.ts
- guard.mjs
- api/tsconfig.json
- Calendar.tsx
- 2026-12-04
- Postline runner
- MediaStore
- shared/tsconfig.json
- pipeline-run.ts
- Ponytail
- posts.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- StepTools.tsx
- Today.tsx
- log
- Hard rules
- oauth.test.ts
- Credits
- coverage.ts
- apply-migrations.ts
- Postline

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 81 edges
2. `Button` - 69 edges
3. `ApiError` - 55 edges
4. `react` - 52 edges
5. `toast()` - 37 edges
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

## Communities (82 total, 13 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.12
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 1 - "theme.ts"
Cohesion: 0.06
Nodes (50): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+42 more)

### Community 2 - "main.tsx"
Cohesion: 0.16
Nodes (11): EmptyHero(), Ghost(), queryClient, router, Connect(), BARS, Results(), ResultsGhost() (+3 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "server.ts"
Cohesion: 0.11
Nodes (17): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, currency (+9 more)

### Community 5 - "Button"
Cohesion: 0.14
Nodes (41): Composer(), FILTERS, NoteRow(), NotesPanel(), LibrarySheet(), PasteSheet(), NewPipelineSheet(), AddSkillSheet() (+33 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (37): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HandoffField() (+29 more)

### Community 7 - "queries.ts"
Cohesion: 0.17
Nodes (26): PlatformPreview(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Select(), useOverlayParam(), useProject(), useEditPost() (+18 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.12
Nodes (30): NAV, Overlays(), ProjectSwitcher(), Shell(), ButtonProps, IconButtonProps, Kbd(), TextAreaProps (+22 more)

### Community 10 - "config.ts"
Cohesion: 0.13
Nodes (22): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, DEFAULT_QUEUE_LIMIT, envRoutine(), K, PublicConfig (+14 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.12
Nodes (11): AGENT_TOKEN_PREFIX, getClient(), LOOPBACK, origin(), protectedResource(), registration, resourceUrl(), RFC-9728 (+3 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.12
Nodes (27): accountExists(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount(), listAccounts() (+19 more)

### Community 14 - "Calendar.tsx"
Cohesion: 0.22
Nodes (17): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+9 more)

### Community 15 - "Postline features"
Cohesion: 0.06
Nodes (36): Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day (+28 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "helpers.ts"
Cohesion: 0.14
Nodes (15): createScheduledRun(), startRun(), getSetting(), publicSettings(), putSetting(), SettingRow, getSecret(), NWT (+7 more)

### Community 18 - "access.ts"
Cohesion: 0.08
Nodes (34): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+26 more)

### Community 19 - "ApiError"
Cohesion: 0.09
Nodes (22): addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns(), MAX_RUN_EVENTS (+14 more)

### Community 20 - "outbox.ts"
Cohesion: 0.14
Nodes (21): cron(), startScheduledRuns(), pruneOAuth(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError() (+13 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (48): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+40 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.11
Nodes (23): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+15 more)

### Community 23 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 24 - "Button"
Cohesion: 0.10
Nodes (29): AgentIsland(), SHORT, WHAT, AgentLine(), AgentNode, PipelineSwitcher(), whenText(), Tab (+21 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.07
Nodes (35): getMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+27 more)

### Community 26 - "RunStage.tsx"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 27 - "queries.ts"
Cohesion: 0.10
Nodes (49): ProjectSettings(), Section(), SECTIONS, AccountsEditor(), AiFields(), AiForm(), KINDS, OPTIONS (+41 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "call"
Cohesion: 0.17
Nodes (12): asRoutine(), call(), addNote(), json(), list(), Note, post(), setupState() (+4 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (36): BriefEditor(), BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue() (+28 more)

### Community 32 - "Setup.tsx"
Cohesion: 0.08
Nodes (31): ChannelMatcher(), label(), Row(), lines(), ProjectDraft, ProjectForm(), LIMITS, Account (+23 more)

### Community 33 - "lib/api.ts"
Cohesion: 0.14
Nodes (17): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken() (+9 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "shared/src/index.ts"
Cohesion: 0.11
Nodes (13): asAgent(), rpc(), tool(), MediaJson, PNG, usage(), local, MONDAY_0830_AMS (+5 more)

### Community 38 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard, The post lifecycle (+2 more)

### Community 42 - "Pipelines"
Cohesion: 0.20
Nodes (10): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+2 more)

### Community 43 - "Studio.tsx"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 46 - "db/skills.ts"
Cohesion: 0.21
Nodes (15): ICON, buildRail(), classify(), clip(), COARSE, deriveRun(), host(), ItemKind (+7 more)

### Community 47 - "PipelineSwitcher.tsx"
Cohesion: 0.08
Nodes (23): DAY, Start, DISPLAY_TZ, useCreatePipeline(), Pipeline, PIPELINES_MAX, STEP_TYPES, StepType (+15 more)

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

### Community 54 - "Calendar.tsx"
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

### Community 59 - "pipeline-run.ts"
Cohesion: 0.28
Nodes (14): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun() (+6 more)

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "posts.ts"
Cohesion: 0.10
Nodes (42): markNotesUsed(), createPost(), EDIT_COLUMNS, editPost(), getPost(), NewPost, PostEdit, PostRow (+34 more)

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
Cohesion: 0.25
Nodes (10): NamePicker(), StepTools(), TOOL_ICON, Chip(), TagInput(), STEP_TOOLS, StepConfig, StepTool (+2 more)

### Community 74 - "Today.tsx"
Cohesion: 0.24
Nodes (12): Coverage(), dayNum(), platformName(), PLATFORMS, SectionLabel(), StatTile(), StatTiles(), Channel (+4 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "Hard rules"
Cohesion: 0.22
Nodes (7): ownerOnly(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it), computeScore()

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 535 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12091038406827881 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06363636363636363 - nodes in this community are weakly interconnected._
- **Why does `Step types` connect `Pipelines` to `RunStage.tsx`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._