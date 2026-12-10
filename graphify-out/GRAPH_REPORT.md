# Graph Report - postline  (2026-12-10)

## Corpus Check
- 210 files · ~203,731 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1568 nodes · 4403 edges · 80 communities (68 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `385958df`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- theme.ts
- Board.tsx
- web/package.json
- tools.ts
- queries.ts
- PipelineEditor.tsx
- Review.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- ulid
- api/package.json
- setup.ts
- queries.ts
- Postline features
- package.json
- helpers.ts
- access.ts
- runs.ts
- Shell.tsx
- posts.ts
- RunLog.tsx
- stages.ts
- Button
- routes/api.ts
- RunStage.tsx
- pipeline-run.ts
- postline-runner.mjs
- toast
- src/skills.ts
- pipeline.ts
- lib/api.ts
- Calendar.tsx
- Setting up Postline
- shared/package.json
- compilerOptions
- ai-engine.ts
- lib/api.ts
- README.md
- Driving Postline from your own agent (MCP)
- Making Claude work your way
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- db/skills.ts
- tools.ts
- web/tsconfig.json
- Engine
- createSymbiote
- slop.ts
- guard.mjs
- api/tsconfig.json
- 2026-12-04
- Postline runner
- Postline
- shared/tsconfig.json
- Making it yours
- Ponytail
- ApiError
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- oauth.test.ts
- Studio.tsx
- log
- shared/test/pipeline.test.ts
- api/test/pipeline.test.ts
- Credits
- Postline
- apply-migrations.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 81 edges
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

## Communities (80 total, 12 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.14
Nodes (13): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+5 more)

### Community 1 - "theme.ts"
Cohesion: 0.06
Nodes (45): AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch, UsageMeter() (+37 more)

### Community 2 - "Board.tsx"
Cohesion: 0.26
Nodes (16): FORMAT_ICON, PostCard(), SearchBox(), Pager(), PageSize, SkLines(), ScoreBar(), Project (+8 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "tools.ts"
Cohesion: 0.12
Nodes (16): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, currency (+8 more)

### Community 5 - "queries.ts"
Cohesion: 0.16
Nodes (23): PasteSheet(), DAY, NewPipelineSheet(), Start, AddSkillSheet(), SkillRow(), SkillSheet(), StepSkills() (+15 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.09
Nodes (42): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HandoffField() (+34 more)

### Community 7 - "Review.tsx"
Cohesion: 0.16
Nodes (23): ProgressBar(), LIMITS, PlatformPreview(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, useEditPost() (+15 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.14
Nodes (24): ButtonProps, IconButton, IconButtonProps, TextAreaProps, TextInputProps, Icon(), IconName, ICONS (+16 more)

### Community 10 - "config.ts"
Cohesion: 0.12
Nodes (24): getSetting(), settingsFor(), AiEngine, envRoutine(), getSecret(), PublicConfig, putSecret(), readInventory() (+16 more)

### Community 11 - "ulid"
Cohesion: 0.11
Nodes (12): LOOPBACK, oauth, OAUTH_SCOPE, oauthApi, origin(), protectedResource(), registration, resourceUrl() (+4 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (31): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+23 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (30): accountExists(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount(), listAccounts() (+22 more)

### Community 14 - "queries.ts"
Cohesion: 0.13
Nodes (21): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+13 more)

### Community 15 - "Postline features"
Cohesion: 0.06
Nodes (36): Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day (+28 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "helpers.ts"
Cohesion: 0.15
Nodes (9): publicSettings(), putSetting(), SettingRow, NWT, seedPost(), WS, at, configured (+1 more)

### Community 18 - "access.ts"
Cohesion: 0.08
Nodes (33): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), ownerOnly(), requireActor() (+25 more)

### Community 19 - "runs.ts"
Cohesion: 0.12
Nodes (26): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), addRunEvents(), claimLocalRun(), countRunPosts() (+18 more)

### Community 20 - "Shell.tsx"
Cohesion: 0.21
Nodes (17): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), themeItems() (+9 more)

### Community 21 - "posts.ts"
Cohesion: 0.08
Nodes (49): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+41 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.18
Nodes (18): RetryRun(), ICON, RunPanel(), day, fmtDayTime(), fmtTime(), time, useRetryRun() (+10 more)

### Community 23 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 24 - "Button"
Cohesion: 0.13
Nodes (35): AgentLine(), AgentNode, Composer(), FILTERS, NoteRow(), NotesPanel(), PipelineSwitcher(), whenText() (+27 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.08
Nodes (30): addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus, updateNote() (+22 more)

### Community 26 - "RunStage.tsx"
Cohesion: 0.05
Nodes (63): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+55 more)

### Community 27 - "pipeline-run.ts"
Cohesion: 0.27
Nodes (14): skillLookup(), runPayload(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun(), firstOn(), parsePipeline() (+6 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "toast"
Cohesion: 0.18
Nodes (12): asRoutine(), call(), MediaJson, PNG, usage(), addNote(), json(), list() (+4 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.13
Nodes (16): Pipeline, STEP_TYPES, StepType, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd() (+8 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.10
Nodes (35): BriefEditor(), BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue() (+27 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.05
Nodes (73): ProjectSettings(), Section(), SECTIONS, AccountsEditor(), AiFields(), AiForm(), KINDS, OPTIONS (+65 more)

### Community 33 - "Calendar.tsx"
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
Cohesion: 0.09
Nodes (26): freshNotes(), markNotesUsed(), agentContext(), anthropicComplete(), cap(), cleanScore(), completeFor(), DEFAULT_MODEL (+18 more)

### Community 38 - "lib/api.ts"
Cohesion: 0.23
Nodes (8): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, DEFAULT_PIPELINE

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.17
Nodes (12): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+4 more)

### Community 41 - "Making Claude work your way"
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
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 47 - "tools.ts"
Cohesion: 0.25
Nodes (10): NamePicker(), StepTools(), TOOL_ICON, Chip(), TagInput(), STEP_TOOLS, StepConfig, StepTool (+2 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Engine"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 50 - "createSymbiote"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 51 - "slop.ts"
Cohesion: 0.29
Nodes (7): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, slopBrief(), slopCheck(), SlopFlag

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 55 - "2026-12-04"
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Postline"
Cohesion: 0.17
Nodes (8): MediaStore, Media storage, Shipped recently, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Making it yours"
Cohesion: 0.22
Nodes (8): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), createClient(), createRequest(), ulid(), projectRulesSchema

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.13
Nodes (32): createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail(), PostEdit (+24 more)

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

### Community 74 - "Studio.tsx"
Cohesion: 0.17
Nodes (17): Coverage(), dayNum(), platformName(), PLATFORMS, accentVar(), PAGE_SIZES, ProjectDot(), SectionLabel() (+9 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "shared/test/pipeline.test.ts"
Cohesion: 0.17
Nodes (7): schedulerFor(), Scheduler, Code graph (graphify) and ponytail, Commands, Hard rules, UI rules (check every screen before showing it), Scheduler adapters

### Community 77 - "api/test/pipeline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, Out, pipeline, save()

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 533 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1431451612903226 - nodes in this community are weakly interconnected._
- **Why does `Step types` connect `Pipelines` to `RunStage.tsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06352941176470588 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._