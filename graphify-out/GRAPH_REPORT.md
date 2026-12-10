# Graph Report - postline  (2026-12-10)

## Corpus Check
- 209 files · ~196,351 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 48 file(s) not represented in the graph (top: .css 43, .example 2, .jsonc 2)

## Summary
- 1547 nodes · 4306 edges · 77 communities (66 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7e08351e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- theme.ts
- cron.ts
- web/package.json
- tools.ts
- Icon
- PipelineEditor.tsx
- Review.tsx
- 0001_init.sql
- ui/index.ts
- ApiError
- ulid
- api/package.json
- setup.ts
- queries.ts
- Postline features
- package.json
- helpers.ts
- access.ts
- routine-client.ts
- sphere.ts
- posts.ts
- queries.ts
- outbox.ts
- RunStage.tsx
- routes/api.ts
- runView.ts
- routes/oauth.ts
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
- Every day
- 2026-12-04
- Postline runner
- Postline
- shared/tsconfig.json
- Making it yours
- Ponytail
- stages.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- Studio.tsx
- log
- shared/test/pipeline.test.ts
- Credits

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 79 edges
2. `Button` - 67 edges
3. `ApiError` - 55 edges
4. `react` - 50 edges
5. `toast()` - 32 edges
6. `PipelineEditor()` - 30 edges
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
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts
- `Sell-ready checklist (self-hosted)` --references--> `SetupGate()`  [INFERRED]
  docs/PRODUCT.md → apps/web/src/components/SetupGate.tsx

## Import Cycles
- None detected.

## Communities (77 total, 11 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.05
Nodes (36): MediaStore, BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare() (+28 more)

### Community 1 - "theme.ts"
Cohesion: 0.08
Nodes (41): themeItems(), AngleDial(), snap(), tabPanelProps(), Accent, ACCENTS, angleVars(), Appearance (+33 more)

### Community 2 - "cron.ts"
Cohesion: 0.21
Nodes (17): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns(), skillLookup() (+9 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "tools.ts"
Cohesion: 0.17
Nodes (10): currency, defaultProjectRules(), Format, FORMATS, platformLimitsSchema, PLATFORMS, PROJECT_ACCENTS, ProjectAccent (+2 more)

### Community 5 - "Icon"
Cohesion: 0.14
Nodes (31): Composer(), FILTERS, NoteRow(), BriefEditor(), LibrarySheet(), NotesStepBody(), PasteSheet(), Shared() (+23 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (32): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+24 more)

### Community 7 - "Review.tsx"
Cohesion: 0.16
Nodes (24): PlatformPreview(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, useEditPost(), usePost(), useToday() (+16 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.11
Nodes (30): FORMAT_ICON, PostCard(), ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch (+22 more)

### Community 10 - "ApiError"
Cohesion: 0.13
Nodes (25): deleteSetting(), getSetting(), settingsFor(), completeFor(), AI_ENGINES, AiEngine, envRoutine(), getSecret() (+17 more)

### Community 11 - "ulid"
Cohesion: 0.17
Nodes (17): AgentTokenRow, createAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest() (+9 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (29): listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), AccountRow, archiveProject(), createAccount(), createProject() (+21 more)

### Community 14 - "queries.ts"
Cohesion: 0.13
Nodes (35): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), SendBackSheet() (+27 more)

### Community 15 - "Postline features"
Cohesion: 0.15
Nodes (13): Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Images and video, Postline features, Safety built in (+5 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "helpers.ts"
Cohesion: 0.05
Nodes (50): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, redirectMatches(), asRoutine(), rules, call() (+42 more)

### Community 18 - "access.ts"
Cohesion: 0.08
Nodes (35): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+27 more)

### Community 19 - "routine-client.ts"
Cohesion: 0.15
Nodes (11): ownerOnly(), RunRow, RoutineKind, credentials(), FireResult, RoutineClient, Changelog, Milestone 1: scaffold (2026-12-04) (+3 more)

### Community 20 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 21 - "posts.ts"
Cohesion: 0.08
Nodes (50): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+42 more)

### Community 22 - "queries.ts"
Cohesion: 0.20
Nodes (17): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+9 more)

### Community 23 - "outbox.ts"
Cohesion: 0.31
Nodes (7): postsInScheduler(), sendablePosts(), setSendError(), workspacesWith(), OutboxResult, runOutbox(), runOutboxes()

### Community 24 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.08
Nodes (33): addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+25 more)

### Community 26 - "runView.ts"
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 27 - "routes/oauth.ts"
Cohesion: 0.13
Nodes (9): LOOPBACK, origin(), protectedResource(), registration, resourceUrl(), RFC-9728, RFC-7591, RFC-8252 (+1 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "toast"
Cohesion: 0.36
Nodes (10): IconButton, CopyField(), FoldRow(), toast(), AgentsSection(), ConnectSheet(), KEY, NewTokenSheet() (+2 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.13
Nodes (15): Pipeline, STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX (+7 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.11
Nodes (32): BELOW, compilePlan(), defaultStepBrief(), FRESH, HOOKS, isDue(), legacySchema, localSlot() (+24 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.09
Nodes (51): AccountsEditor(), AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label() (+43 more)

### Community 33 - "Calendar.tsx"
Cohesion: 0.38
Nodes (10): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+2 more)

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
Cohesion: 0.07
Nodes (56): markNotesUsed(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail() (+48 more)

### Community 38 - "lib/api.ts"
Cohesion: 0.07
Nodes (38): ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft, ProjectForm(), SettingGroup(), Segmented() (+30 more)

### Community 39 - "README.md"
Cohesion: 0.21
Nodes (5): How Postline is sold, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), Routines, Running them on your own computer instead

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 41 - "Making Claude work your way"
Cohesion: 0.20
Nodes (10): Making Claude work your way, Skills, Slop check, Start a run by hand, Step tools, Studio: Live, Studio: Notes, Studio: Pipeline (+2 more)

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

### Community 47 - "tools.ts"
Cohesion: 0.22
Nodes (7): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 50 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 51 - "slop.ts"
Cohesion: 0.40
Nodes (5): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, SlopFlag

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Every day"
Cohesion: 0.25
Nodes (8): Board, Calendar, Every day, Project switcher, Review, Search, The post drawer, Today

### Community 55 - "2026-12-04"
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Making it yours"
Cohesion: 0.40
Nodes (5): Appearance, Keyboard, Making it yours, Phone, Projects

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

### Community 74 - "Studio.tsx"
Cohesion: 0.09
Nodes (36): AgentLine(), AgentNode, NotesPanel(), Coverage(), dayNum(), platformName(), PLATFORMS, EmptyState() (+28 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "shared/test/pipeline.test.ts"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 530 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05480769230769231 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07575757575757576 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `Icon` be split into smaller, more focused modules?**
  _Cohesion score 0.1365079365079365 - nodes in this community are weakly interconnected._