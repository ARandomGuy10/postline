# Graph Report - postline  (2026-12-11)

## Corpus Check
- 217 files · ~226,701 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1636 nodes · 4639 edges · 86 communities (72 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 57 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `859327d9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- outbox.ts
- Settings.tsx
- format.ts
- web/package.json
- ApiError
- outbox.ts
- PipelineEditor.tsx
- Icon
- 0001_init.sql
- ui/index.ts
- secrets.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- 7. Optional extras
- Postline features
- package.json
- ref_vitest
- access.ts
- runs.ts
- model.ts
- lib/media.ts
- RunLog.tsx
- sphere.ts
- Results.tsx
- RunStage.tsx
- sphere.ts
- lib/api.ts
- postline-runner.mjs
- server.ts
- apply-migrations.ts
- pipeline.ts
- Studio.tsx
- cron.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- CLAUDE.md
- Button
- README.md
- StepSkills.tsx
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- runView.ts
- ProjectSettings.tsx
- web/tsconfig.json
- Backlog
- ulid
- access.ts
- guard.mjs
- api/tsconfig.json
- 2026-12-04
- Button
- Postline runner
- Hard rules
- shared/tsconfig.json
- scripts
- Ponytail
- ApiError
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- format.ts
- log
- tools.ts
- compilePlan
- Credits
- 7. Optional extras
- coverage.ts
- Engine
- src/skills.ts
- manual-posts.test.ts
- createSymbiote

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 82 edges
2. `Button` - 69 edges
3. `ApiError` - 58 edges
4. `react` - 52 edges
5. `toast()` - 37 edges
6. `PipelineEditor()` - 34 edges
7. `call()` - 33 edges
8. `Review()` - 31 edges
9. `useOverlayParam()` - 30 edges
10. `Sk()` - 29 edges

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

## Communities (86 total, 14 thin omitted)

### Community 0 - "outbox.ts"
Cohesion: 0.13
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (43): AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), Swatch, Accent, ACCENTS (+35 more)

### Community 2 - "format.ts"
Cohesion: 0.19
Nodes (13): asRoutine(), call(), addNote(), json(), list(), Note, post(), post() (+5 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (37): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+29 more)

### Community 4 - "ApiError"
Cohesion: 0.15
Nodes (26): createPost(), EDIT_COLUMNS, editPost(), getPost(), NewPost, PostEdit, PostRow, setScore() (+18 more)

### Community 5 - "outbox.ts"
Cohesion: 0.18
Nodes (15): postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), getSetting(), workspacesWith(), OutboxResult (+7 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.09
Nodes (48): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+40 more)

### Community 7 - "Icon"
Cohesion: 0.16
Nodes (26): SendBackSheet(), LIMITS, PlatformPreview(), postText(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+18 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.11
Nodes (31): FORMAT_ICON, PostCard(), ButtonProps, IconButtonProps, Coverage(), dayNum(), platformName(), PLATFORMS (+23 more)

### Community 10 - "secrets.ts"
Cohesion: 0.14
Nodes (22): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, DEFAULT_QUEUE_LIMIT, envRoutine(), getSecret(), PublicConfig (+14 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.12
Nodes (10): LOOPBACK, OAUTH_SCOPE, origin(), protectedResource(), registration, resourceUrl(), RFC-9728, RFC-7591 (+2 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (31): accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+23 more)

### Community 14 - "7. Optional extras"
Cohesion: 0.22
Nodes (17): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+9 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.14
Nodes (12): publicSettings(), putSetting(), SettingRow, NWT, seedPost(), WS, MediaJson, PNG (+4 more)

### Community 18 - "access.ts"
Cohesion: 0.09
Nodes (24): Caller, approvedNeedingMedia(), AgentCaller, AppEnv, DEFAULT_WORKSPACE, Env, RequestActor, app (+16 more)

### Community 19 - "runs.ts"
Cohesion: 0.12
Nodes (30): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), daysCovered(), ProjectRow (+22 more)

### Community 20 - "model.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.19
Nodes (17): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+9 more)

### Community 23 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 24 - "Results.tsx"
Cohesion: 0.07
Nodes (35): checksFor(), Shipped recently, Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access) (+27 more)

### Community 25 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 26 - "sphere.ts"
Cohesion: 0.25
Nodes (15): NAV, Overlays(), ProjectSwitcher(), Shell(), themeItems(), Kbd(), IconLink(), useOverlayParam() (+7 more)

### Community 27 - "lib/api.ts"
Cohesion: 0.06
Nodes (72): AccountsEditor(), AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines() (+64 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "server.ts"
Cohesion: 0.18
Nodes (16): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+8 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.07
Nodes (46): TOOL_ICON, BELOW, BRIEF_FROM_SETTINGS, compilePlan(), defaultStepBrief(), FRESH, HOOKS, isDue() (+38 more)

### Community 32 - "Studio.tsx"
Cohesion: 0.16
Nodes (17): AgentLine(), AgentNode, Tab, tabPanelProps(), Tabs(), useStudio(), Settings(), Actions (+9 more)

### Community 33 - "cron.ts"
Cohesion: 0.15
Nodes (9): MediaStore, runs(), Data, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted) (+1 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "CLAUDE.md"
Cohesion: 0.10
Nodes (25): addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns(), MAX_RUN_EVENTS (+17 more)

### Community 38 - "Button"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+2 more)

### Community 40 - "StepSkills.tsx"
Cohesion: 0.24
Nodes (16): NotesStepBody(), Shared(), StepPanel(), AddSkillSheet(), skillNames(), SkillRow(), SkillSheet(), StepSkills() (+8 more)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Pieces, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (12): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "server.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 46 - "runView.ts"
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 47 - "ProjectSettings.tsx"
Cohesion: 0.13
Nodes (29): BriefEditor(), HandoffField(), factLines(), ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft (+21 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 50 - "ulid"
Cohesion: 0.14
Nodes (20): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken() (+12 more)

### Community 51 - "access.ts"
Cohesion: 0.24
Nodes (12): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), keySet(), requireActor(), resolveActor(), resolveCaller() (+4 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "2026-12-04"
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 55 - "Button"
Cohesion: 0.15
Nodes (31): Composer(), FILTERS, NoteRow(), NotesPanel(), Button, SettingGroup(), CopyField(), SearchBox() (+23 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Hard rules"
Cohesion: 0.20
Nodes (8): ownerOnly(), scheduled(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it), What an agent can and can't do

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "scripts"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.10
Nodes (25): freshNotes(), markNotesUsed(), agentContext(), cap(), cleanScore(), Complete, DEFAULT_MODEL, draftOut (+17 more)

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
Cohesion: 0.10
Nodes (24): listPostMedia(), addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+16 more)

### Community 74 - "format.ts"
Cohesion: 0.27
Nodes (10): AgentIsland(), SHORT, WHAT, ActivityRun, day, fmtAgo(), fmtDay(), plural() (+2 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "tools.ts"
Cohesion: 0.20
Nodes (8): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, PLATFORMS

### Community 77 - "compilePlan"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 82 - "src/skills.ts"
Cohesion: 0.09
Nodes (29): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+21 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 548 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `outbox.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13277310924369748 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07180851063829788 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._
- **Should `ApiError` be split into smaller, more focused modules?**
  _Cohesion score 0.14616755793226383 - nodes in this community are weakly interconnected._