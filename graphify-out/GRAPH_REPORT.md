# Graph Report - postline  (2026-12-11)

## Corpus Check
- 210 files · ~209,622 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1575 nodes · 4433 edges · 84 communities (71 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `73548b45`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- theme.ts
- Board.tsx
- web/package.json
- server.ts
- ProjectSettings.tsx
- PipelineEditor.tsx
- queries.ts
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- main.tsx
- Postline features
- package.json
- ref_vitest
- access.ts
- ApiError
- Shell.tsx
- lib/media.ts
- RunLog.tsx
- stages.ts
- Button
- routes/api.ts
- RunStage.tsx
- pipeline-run.ts
- postline-runner.mjs
- call
- src/skills.ts
- pipeline.ts
- Setup.tsx
- lib/api.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- scoring.ts
- Settings.tsx
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- Studio.tsx
- Commands
- deploy-live.mjs
- db/skills.ts
- runView.ts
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
- cron.ts
- Ponytail
- posts.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- oauth.test.ts
- Today.tsx
- log
- sphere.ts
- shared/src/index.ts
- Credits
- Engine
- createSymbiote
- Postline
- apply-migrations.ts
- Overlay.tsx

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 81 edges
2. `Button` - 69 edges
3. `ApiError` - 55 edges
4. `react` - 52 edges
5. `toast()` - 37 edges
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

## Communities (84 total, 13 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.12
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 1 - "theme.ts"
Cohesion: 0.09
Nodes (28): themeItems(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance(), darkQuery(), DEFAULT_APPEARANCE (+20 more)

### Community 2 - "Board.tsx"
Cohesion: 0.31
Nodes (13): FORMAT_ICON, PostCard(), SendBackSheet(), SkLines(), ScoreBar(), Post, useProject(), useAccounts() (+5 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "server.ts"
Cohesion: 0.07
Nodes (34): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+26 more)

### Community 5 - "ProjectSettings.tsx"
Cohesion: 0.12
Nodes (24): NewPipelineSheet(), ProjectSettings(), Section(), SECTIONS, AccountsEditor(), ChannelMatcher(), label(), Row() (+16 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.08
Nodes (42): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+34 more)

### Community 7 - "queries.ts"
Cohesion: 0.16
Nodes (22): RuleCheck(), ScoreBreakdown(), SlopFlags(), keys, useEditPost(), usePost(), useStartRun(), useTransition() (+14 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.11
Nodes (35): LibrarySheet(), NamePicker(), StepTools(), TOOL_ICON, ButtonProps, IconButtonProps, Kbd(), SearchBox() (+27 more)

### Community 10 - "config.ts"
Cohesion: 0.17
Nodes (20): deleteSetting(), getSetting(), settingsFor(), AiEngine, DEFAULT_QUEUE_LIMIT, envRoutine(), getSecret(), PublicConfig (+12 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (28): AGENT_TOKEN_PREFIX, agentTokenFor(), AgentTokenRow, createAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken() (+20 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.09
Nodes (34): listAgentTokens(), revokeAgentToken(), accountExists(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+26 more)

### Community 14 - "main.tsx"
Cohesion: 0.18
Nodes (9): SetupGate(), EmptyHero(), Ghost(), Sk(), queryClient, router, BARS, Results() (+1 more)

### Community 15 - "Postline features"
Cohesion: 0.06
Nodes (36): Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day (+28 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.13
Nodes (14): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, asRoutine(), NWT, seedPost(), WS (+6 more)

### Community 18 - "access.ts"
Cohesion: 0.07
Nodes (35): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), ownerOnly(), requireActor(), resolveActor() (+27 more)

### Community 19 - "ApiError"
Cohesion: 0.08
Nodes (43): freshNotes(), markNotesUsed(), editPost(), agentContext(), addRunEvents(), countRunPosts(), createScheduledRun(), getRun() (+35 more)

### Community 20 - "Shell.tsx"
Cohesion: 0.22
Nodes (14): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), ActivityRun (+6 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (48): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+40 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.24
Nodes (15): RetryRun(), RunPanel(), RunStage(), fmtTime(), useRetryRun(), useRun(), get(), setAppearance() (+7 more)

### Community 23 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 24 - "Button"
Cohesion: 0.13
Nodes (41): Composer(), FILTERS, NoteRow(), NotesPanel(), BriefEditor(), HandoffField(), NotesStepBody(), PasteSheet() (+33 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.08
Nodes (32): getMedia(), addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+24 more)

### Community 26 - "RunStage.tsx"
Cohesion: 0.14
Nodes (27): clamp(), Frame, Geo, Pointer, stageGeo(), hex(), mix(), Pal (+19 more)

### Community 27 - "pipeline-run.ts"
Cohesion: 0.27
Nodes (14): skillLookup(), runPayload(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun(), firstOn(), parsePipeline() (+6 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "call"
Cohesion: 0.21
Nodes (12): call(), addNote(), json(), list(), Note, post(), post(), setupState() (+4 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.13
Nodes (15): Pipeline, STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX (+7 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (36): BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue(), legacySchema (+28 more)

### Community 32 - "Setup.tsx"
Cohesion: 0.13
Nodes (34): AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), KEY_HELP, OPTIONS, SchedulerFields() (+26 more)

### Community 33 - "lib/api.ts"
Cohesion: 0.08
Nodes (22): Account, Activity, AgentToken, AiEngine, ConnectRequest, Need, Note, NoteStatus (+14 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "scoring.ts"
Cohesion: 0.11
Nodes (18): setScore(), applyScore(), Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it), computeScore(), passesThreshold() (+10 more)

### Community 38 - "Settings.tsx"
Cohesion: 0.14
Nodes (23): AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch, Segmented() (+15 more)

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 41 - "Architecture"
Cohesion: 0.17
Nodes (11): A research run, end to end, Architecture, Data, MCP server, Pieces, Scheduler adapters, The big picture, The dashboard (+3 more)

### Community 42 - "Pipelines"
Cohesion: 0.20
Nodes (10): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+2 more)

### Community 43 - "Studio.tsx"
Cohesion: 0.16
Nodes (16): AgentLine(), AgentNode, whenText(), Studio, useStudio(), Actions, AgentView, LiveTab() (+8 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 46 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 47 - "runView.ts"
Cohesion: 0.21
Nodes (15): ICON, buildRail(), classify(), clip(), COARSE, deriveRun(), host(), ItemKind (+7 more)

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

### Community 54 - "Calendar.tsx"
Cohesion: 0.35
Nodes (11): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+3 more)

### Community 55 - "2026-12-04"
Cohesion: 0.20
Nodes (9): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`), Scheduler is pluggable (differs from the spec) (+1 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "MediaStore"
Cohesion: 0.17
Nodes (8): MediaStore, Media storage, Shipped recently, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "cron.ts"
Cohesion: 0.33
Nodes (9): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns(), scheduled() (+1 more)

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "posts.ts"
Cohesion: 0.13
Nodes (25): createPost(), EDIT_COLUMNS, getPost(), listPosts(), NewPost, postDetail(), PostEdit, PostRow (+17 more)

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
Cohesion: 0.18
Nodes (18): Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot(), SectionLabel(), StatTile(), StatTiles() (+10 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "sphere.ts"
Cohesion: 0.27
Nodes (9): dot3(), DOTS, DR_DOT, nearDots(), OWNER, REGION, SRC_DOT, V3 (+1 more)

### Community 77 - "shared/src/index.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+2 more)

### Community 80 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 83 - "Overlay.tsx"
Cohesion: 0.53
Nodes (5): Drawer(), Frame(), FullView(), OverlayProps, useModal()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 533 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12091038406827881 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08505747126436781 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07051282051282051 - nodes in this community are weakly interconnected._