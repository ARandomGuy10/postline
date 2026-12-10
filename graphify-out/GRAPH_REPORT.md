# Graph Report - postline  (2026-12-10)

## Corpus Check
- 202 files · ~180,334 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 48 file(s) not represented in the graph (top: .css 43, .example 2, .jsonc 2)

## Summary
- 1476 nodes · 4085 edges · 81 communities (70 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f786e343`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- buffer.ts
- Settings.tsx
- ApiError
- web/package.json
- shared/src/index.ts
- StepSkills.tsx
- PipelineEditor.tsx
- Review.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- Calendar.tsx
- Postline features
- package.json
- ref_vitest
- access.ts
- runs.ts
- Shell.tsx
- RunStage.tsx
- RunLog.tsx
- runView.ts
- Studio.tsx
- routes/api.ts
- sphere.ts
- lib/api.ts
- postline-runner.mjs
- cron.ts
- src/skills.ts
- pipeline.ts
- Button
- ProjectSettings.tsx
- Setting up Postline
- shared/package.json
- compilerOptions
- agent.ts
- NotesPanel.tsx
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- db/skills.ts
- Engine
- web/tsconfig.json
- Backlog
- coverage.ts
- slop.ts
- guard.mjs
- api/tsconfig.json
- createSymbiote
- 2026-12-04
- Postline runner
- Scheduler
- shared/tsconfig.json
- queries.ts
- Ponytail
- stages.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- pipeline-run.ts
- format.ts
- log
- CLAUDE.md
- main.tsx
- Credits
- stepTools
- RoutineClient

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 78 edges
2. `Button` - 67 edges
3. `react` - 50 edges
4. `ApiError` - 45 edges
5. `PipelineEditor()` - 30 edges
6. `toast()` - 30 edges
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

## Communities (81 total, 11 thin omitted)

### Community 0 - "buffer.ts"
Cohesion: 0.15
Nodes (11): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), postizBase(), PostizScheduler (+3 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (44): themeItems(), AngleDial(), snap(), tabPanelProps(), Tabs(), Accent, ACCENTS, angleVars() (+36 more)

### Community 2 - "ApiError"
Cohesion: 0.13
Nodes (32): ownerOnly(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail() (+24 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "shared/src/index.ts"
Cohesion: 0.10
Nodes (18): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, APP_NAME (+10 more)

### Community 5 - "StepSkills.tsx"
Cohesion: 0.17
Nodes (22): BriefEditor(), NotesStepBody(), Shared(), StepPanel(), AddSkillSheet(), skillNames(), SkillRow(), SkillSheet() (+14 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.14
Nodes (27): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+19 more)

### Community 7 - "Review.tsx"
Cohesion: 0.18
Nodes (21): SendBackSheet(), ProgressBar(), PlatformPreview(), RuleCheck(), ScoreBreakdown(), SlopFlags(), useEditPost(), usePost() (+13 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.08
Nodes (36): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+28 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.12
Nodes (31): AccountsEditor(), ButtonProps, IconButton, IconButtonProps, Kbd(), AccentPicker(), MiniApp(), SceneTiles() (+23 more)

### Community 10 - "config.ts"
Cohesion: 0.09
Nodes (33): getSetting(), settingsFor(), AppEnv, Env, AiEngine, aiReady(), envRoutine(), getSecret() (+25 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (28): AGENT_TOKEN_PREFIX, agentTokenFor(), AgentTokenRow, createAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken() (+20 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.09
Nodes (32): listAgentTokens(), revokeAgentToken(), accountExists(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+24 more)

### Community 14 - "Calendar.tsx"
Cohesion: 0.24
Nodes (15): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+7 more)

### Community 15 - "Postline features"
Cohesion: 0.06
Nodes (35): Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day (+27 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.06
Nodes (43): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, redirectMatches(), asRoutine(), rules, call() (+35 more)

### Community 18 - "access.ts"
Cohesion: 0.21
Nodes (14): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+6 more)

### Community 19 - "runs.ts"
Cohesion: 0.15
Nodes (16): addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+8 more)

### Community 20 - "Shell.tsx"
Cohesion: 0.22
Nodes (17): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), plural() (+9 more)

### Community 21 - "RunStage.tsx"
Cohesion: 0.26
Nodes (12): Pointer, stageGeo(), readPalette(), toRgb(), CREATE, KIND_ICON, Rail(), reducedMotion() (+4 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.20
Nodes (17): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+9 more)

### Community 23 - "runView.ts"
Cohesion: 0.20
Nodes (16): ICON, buildRail(), classify(), clip(), COARSE, deriveRun(), host(), ItemKind (+8 more)

### Community 24 - "Studio.tsx"
Cohesion: 0.12
Nodes (27): AgentLine(), AgentNode, EmptyState(), SectionLabel(), Sk(), SkLines(), StatTile(), StatTiles() (+19 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.11
Nodes (21): addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus, updateNote() (+13 more)

### Community 26 - "sphere.ts"
Cohesion: 0.15
Nodes (24): clamp(), Frame, Geo, hex(), mix(), Pal, RGB, WHITE (+16 more)

### Community 27 - "lib/api.ts"
Cohesion: 0.07
Nodes (25): LIMITS, Account, Activity, ActivityRun, AgentToken, ConnectRequest, Media, Need (+17 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "cron.ts"
Cohesion: 0.15
Nodes (18): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), createRunSince(), startRun(), timeOutStaleRuns() (+10 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (33): BELOW, BRIEF_FROM_SETTINGS, compilePlan(), defaultStepBrief(), FRESH, HOOKS, legacySchema, localSlot() (+25 more)

### Community 32 - "Button"
Cohesion: 0.13
Nodes (36): AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label(), Row() (+28 more)

### Community 33 - "ProjectSettings.tsx"
Cohesion: 0.22
Nodes (15): ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft, ProjectForm(), Segmented(), NumberStepper() (+7 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.13
Nodes (15): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+7 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "agent.ts"
Cohesion: 0.08
Nodes (33): freshNotes(), markNotesUsed(), agentContext(), cap(), cleanScore(), Complete, DEFAULT_MODEL, draftOut (+25 more)

### Community 38 - "NotesPanel.tsx"
Cohesion: 0.21
Nodes (21): Composer(), FILTERS, NoteRow(), NotesPanel(), LibrarySheet(), CopyField(), SearchBox(), FoldRow() (+13 more)

### Community 39 - "README.md"
Cohesion: 0.18
Nodes (8): Contributing, Documentation, Get started, Postline, Stack, What it does, Routines, Running them on your own computer instead

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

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
Cohesion: 0.40
Nodes (5): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, SlopFlag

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

### Community 57 - "Scheduler"
Cohesion: 0.17
Nodes (7): Scheduler, Scheduler adapters, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "queries.ts"
Cohesion: 0.24
Nodes (13): EmptyHero(), Ghost(), Post, keys, useAccounts(), usePosts(), useTransition(), Board() (+5 more)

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

### Community 73 - "pipeline-run.ts"
Cohesion: 0.27
Nodes (14): skillLookup(), runPayload(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun(), firstOn(), parsePipeline() (+6 more)

### Community 74 - "format.ts"
Cohesion: 0.24
Nodes (9): Coverage(), dayNum(), platformName(), PLATFORMS, Channel, day, DISPLAY_TZ, fmtDay() (+1 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "CLAUDE.md"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

### Community 77 - "main.tsx"
Cohesion: 0.19
Nodes (7): SetupGate(), useSetup(), queryClient, router, firstOpen(), Setup(), SetupSkeleton()

### Community 79 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 80 - "RoutineClient"
Cohesion: 0.29
Nodes (5): RoutineClient, Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard, Milestone 3: routine API (2026-12-04)

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 517 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07358156028368794 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `ApiError` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `shared/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09666666666666666 - nodes in this community are weakly interconnected._