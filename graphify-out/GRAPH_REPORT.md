# Graph Report - postline  (2026-12-10)

## Corpus Check
- 209 files · ~190,477 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 48 file(s) not represented in the graph (top: .css 43, .example 2, .jsonc 2)

## Summary
- 1543 nodes · 4296 edges · 75 communities (65 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f786e343`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- cron.ts
- web/package.json
- shared/src/index.ts
- Button
- PipelineEditor.tsx
- react
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- Board.tsx
- Postline features
- package.json
- ref_vitest
- access.ts
- runs.ts
- Shell.tsx
- lib/media.ts
- queries.ts
- ApiError
- Studio.tsx
- routes/api.ts
- RunStage.tsx
- scheduler.test.ts
- postline-runner.mjs
- api/src/index.ts
- src/skills.ts
- pipeline.ts
- lib/api.ts
- EmptyState
- Setting up Postline
- shared/package.json
- compilerOptions
- agent.ts
- ProjectSettings.tsx
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- db/skills.ts
- Env
- web/tsconfig.json
- Backlog
- coverage.ts
- slop.ts
- guard.mjs
- api/tsconfig.json
- 2026-12-04
- Postline runner
- MediaStore
- shared/tsconfig.json
- Ponytail
- stages.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- Today.tsx
- log
- Hard rules
- Credits

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 78 edges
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
- `Next up` --references--> `Scheduler`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/scheduler/types.ts
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts

## Import Cycles
- None detected.

## Communities (75 total, 10 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.17
Nodes (10): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), RemoteStatus, ScheduleInput (+2 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (37): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+29 more)

### Community 2 - "cron.ts"
Cohesion: 0.22
Nodes (16): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns(), runPayload() (+8 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "shared/src/index.ts"
Cohesion: 0.10
Nodes (18): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, APP_NAME (+10 more)

### Community 5 - "Button"
Cohesion: 0.14
Nodes (36): Composer(), FILTERS, NoteRow(), NotesPanel(), BriefEditor(), NotesStepBody(), PasteSheet(), Shared() (+28 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (34): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+26 more)

### Community 7 - "react"
Cohesion: 0.17
Nodes (23): SendBackSheet(), RuleCheck(), ScoreBreakdown(), SlopFlags(), useEditPost(), usePost(), useTransition(), ParsedScore (+15 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.11
Nodes (33): NamePicker(), StepTools(), TOOL_ICON, ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles() (+25 more)

### Community 10 - "config.ts"
Cohesion: 0.12
Nodes (26): deleteSetting(), getSetting(), settingsFor(), anthropicComplete(), completeFor(), AI_ENGINES, AiEngine, envRoutine() (+18 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (26): AGENT_TOKEN_PREFIX, createAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest() (+18 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (31): listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), AccountRow, archiveProject(), createAccount(), createProject() (+23 more)

### Community 14 - "Board.tsx"
Cohesion: 0.15
Nodes (29): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+21 more)

### Community 15 - "Postline features"
Cohesion: 0.06
Nodes (36): Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day (+28 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.06
Nodes (44): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, redirectMatches(), asRoutine(), rules, call() (+36 more)

### Community 18 - "access.ts"
Cohesion: 0.18
Nodes (16): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+8 more)

### Community 19 - "runs.ts"
Cohesion: 0.11
Nodes (23): addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+15 more)

### Community 20 - "Shell.tsx"
Cohesion: 0.36
Nodes (8): NAV, Overlays(), ProjectSwitcher(), Shell(), Kbd(), Menu(), KEYS, ShortcutsSheet()

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (48): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+40 more)

### Community 22 - "queries.ts"
Cohesion: 0.15
Nodes (20): RetryRun(), ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal() (+12 more)

### Community 23 - "ApiError"
Cohesion: 0.15
Nodes (28): createPost(), EDIT_COLUMNS, editPost(), getPost(), NewPost, PostEdit, PostRow, postsInScheduler() (+20 more)

### Community 24 - "Studio.tsx"
Cohesion: 0.16
Nodes (19): AgentLine(), AgentNode, tabPanelProps(), Tabs(), useOverlayParam(), useStudio(), Settings(), Actions (+11 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.11
Nodes (22): getMedia(), addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+14 more)

### Community 26 - "RunStage.tsx"
Cohesion: 0.05
Nodes (62): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+54 more)

### Community 27 - "scheduler.test.ts"
Cohesion: 0.21
Nodes (4): bare(), matchByHandle(), postizBase(), PostizScheduler

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "api/src/index.ts"
Cohesion: 0.12
Nodes (14): AppEnv, app, aiReady(), schedulerReady(), agent, api, oauth, oauthApi (+6 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.12
Nodes (17): Pipeline, STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX (+9 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.11
Nodes (32): BELOW, compilePlan(), defaultStepBrief(), FRESH, HOOKS, isDue(), legacySchema, localSlot() (+24 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.06
Nodes (63): AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label(), Row() (+55 more)

### Community 33 - "EmptyState"
Cohesion: 0.48
Nodes (6): SettingGroup(), EmptyState(), fmtBytes(), fmtCount(), KEY, MediaSection()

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
Cohesion: 0.08
Nodes (32): freshNotes(), markNotesUsed(), agentContext(), cap(), cleanScore(), Complete, DEFAULT_MODEL, draftOut (+24 more)

### Community 38 - "ProjectSettings.tsx"
Cohesion: 0.18
Nodes (21): ProjectSettings(), Section(), SECTIONS, AccountsEditor(), lines(), ProjectDraft, ProjectForm(), Field() (+13 more)

### Community 39 - "README.md"
Cohesion: 0.16
Nodes (8): Contributing, Documentation, Get started, Postline, Stack, What it does, Routines, Running them on your own computer instead

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (11): A research run, end to end, Architecture, Data, MCP server, Pieces, Scheduler adapters, The big picture, The dashboard (+3 more)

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
Cohesion: 0.21
Nodes (14): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), skillLookup() (+6 more)

### Community 47 - "Env"
Cohesion: 0.40
Nodes (4): Env, Cloudflare, Env, GlobalProps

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

### Community 74 - "Today.tsx"
Cohesion: 0.15
Nodes (22): AgentIsland(), SHORT, WHAT, Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot() (+14 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "Hard rules"
Cohesion: 0.25
Nodes (6): ownerOnly(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it)

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 530 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08048780487804878 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `shared/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09666666666666666 - nodes in this community are weakly interconnected._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.14174972314507198 - nodes in this community are weakly interconnected._