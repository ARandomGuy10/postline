# Graph Report - postline  (2026-12-10)

## Corpus Check
- 202 files · ~177,982 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 48 file(s) not represented in the graph (top: .css 43, .example 2, .jsonc 2)

## Summary
- 1464 nodes · 4052 edges · 83 communities (70 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4f73537c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- outbox.ts
- web/package.json
- tools.ts
- Button
- PipelineEditor.tsx
- react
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
- runs.ts
- Shell.tsx
- RunStage.tsx
- RunLog.tsx
- runView.ts
- Studio.tsx
- routes/api.ts
- sphere.ts
- ref_vitest
- postline-runner.mjs
- views.ts
- src/skills.ts
- pipeline.ts
- lib/api.ts
- agent.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- ApiError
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
- How Postline is sold
- shared/tsconfig.json
- Postline
- Ponytail
- stages.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- call
- Today.tsx
- log
- Hard rules
- oauth.test.ts
- Credits
- mcp.test.ts
- Changelog
- protectedResource
- apply-migrations.ts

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

## Communities (83 total, 13 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.11
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (40): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+32 more)

### Community 2 - "outbox.ts"
Cohesion: 0.16
Nodes (20): cron(), startScheduledRuns(), pruneOAuth(), postsInScheduler(), sendablePosts(), setSendError(), daysCovered(), scheduledProjects() (+12 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "tools.ts"
Cohesion: 0.12
Nodes (16): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, currency (+8 more)

### Community 5 - "Button"
Cohesion: 0.11
Nodes (47): Composer(), NoteRow(), BriefEditor(), NotesStepBody(), Shared(), StepPanel(), ProjectSettings(), Section() (+39 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (35): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+27 more)

### Community 7 - "react"
Cohesion: 0.16
Nodes (24): SendBackSheet(), ProgressBar(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Select(), useEditPost(), usePost() (+16 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.08
Nodes (36): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+28 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.11
Nodes (30): ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch, TextAreaProps, TextInputProps (+22 more)

### Community 10 - "config.ts"
Cohesion: 0.17
Nodes (18): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, envRoutine(), PublicConfig, putSecret(), readInventory() (+10 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.10
Nodes (21): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+13 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.11
Nodes (29): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), AccountRow, archiveProject(), createAccount() (+21 more)

### Community 14 - "Calendar.tsx"
Cohesion: 0.21
Nodes (18): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+10 more)

### Community 15 - "Postline features"
Cohesion: 0.06
Nodes (35): Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day (+27 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "helpers.ts"
Cohesion: 0.15
Nodes (14): createScheduledRun(), startRun(), publicSettings(), putSetting(), SettingRow, NWT, seedPost(), WS (+6 more)

### Community 18 - "access.ts"
Cohesion: 0.11
Nodes (23): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+15 more)

### Community 19 - "runs.ts"
Cohesion: 0.15
Nodes (15): addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns(), MAX_RUN_EVENTS (+7 more)

### Community 20 - "Shell.tsx"
Cohesion: 0.27
Nodes (15): NAV, Overlays(), ProjectSwitcher(), Shell(), Kbd(), clearAnchor(), Menu(), Sheet() (+7 more)

### Community 21 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.20
Nodes (15): RetryRun(), ICON, RunPanel(), day, DISPLAY_TZ, fmtDayTime(), fmtTime(), time (+7 more)

### Community 23 - "runView.ts"
Cohesion: 0.14
Nodes (18): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+10 more)

### Community 24 - "Studio.tsx"
Cohesion: 0.10
Nodes (30): runPayload(), withDraftCount(), AgentIsland(), SHORT, WHAT, AgentLine(), AgentNode, SectionLabel() (+22 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.12
Nodes (20): addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+12 more)

### Community 26 - "sphere.ts"
Cohesion: 0.16
Nodes (20): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+12 more)

### Community 27 - "ref_vitest"
Cohesion: 0.13
Nodes (11): local, MONDAY_0830_AMS, Need, pipeline, save(), add(), json(), savePipeline() (+3 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "views.ts"
Cohesion: 0.13
Nodes (14): app, aiReady(), schedulerReady(), agent, api, oauth, oauthApi, setup (+6 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.15
Nodes (13): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX, SKILL_DESC_MAX (+5 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.11
Nodes (34): BELOW, compilePlan(), defaultStepBrief(), FRESH, HOOKS, isDue(), legacySchema, localSlot() (+26 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.06
Nodes (69): AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label(), Row() (+61 more)

### Community 33 - "agent.ts"
Cohesion: 0.18
Nodes (12): accountInProject(), listProjects(), parse(), plain(), plainText(), AGENT_POST_FIELDS, hits, newPost (+4 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.13
Nodes (15): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+7 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "ApiError"
Cohesion: 0.09
Nodes (44): markNotesUsed(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail() (+36 more)

### Community 38 - "NotesPanel.tsx"
Cohesion: 0.24
Nodes (18): FILTERS, NotesPanel(), FORMAT_ICON, PostCard(), SearchBox(), EmptyState(), Pager(), PageSize (+10 more)

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.20
Nodes (9): Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token, Protocol, The manager playbook (+1 more)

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
Nodes (16): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), skillLookup() (+8 more)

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

### Community 57 - "How Postline is sold"
Cohesion: 0.33
Nodes (5): How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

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

### Community 73 - "call"
Cohesion: 0.20
Nodes (11): getSetting(), getSecret(), routineCredentials(), asRoutine(), call(), addNote(), json(), list() (+3 more)

### Community 74 - "Today.tsx"
Cohesion: 0.26
Nodes (12): Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot(), StatTile(), StatTiles(), Channel (+4 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "Hard rules"
Cohesion: 0.20
Nodes (8): ownerOnly(), scheduled(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it), What an agent can and can't do

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "mcp.test.ts"
Cohesion: 0.83
Nodes (3): asAgent(), rpc(), tool()

### Community 80 - "Changelog"
Cohesion: 0.50
Nodes (3): Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard

### Community 81 - "protectedResource"
Cohesion: 0.67
Nodes (3): origin(), protectedResource(), resourceUrl()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 513 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11153846153846154 - nodes in this community are weakly interconnected._
- **Why does `Architecture` connect `Architecture` to `outbox.ts`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07822410147991543 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._