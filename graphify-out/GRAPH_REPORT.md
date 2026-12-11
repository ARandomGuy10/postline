# Graph Report - postline  (2026-12-11)

## Corpus Check
- 224 files · ~234,421 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 51 file(s) not represented in the graph (top: .css 46, .example 2, .jsonc 2)

## Summary
- 1695 nodes · 4864 edges · 84 communities (71 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a0e108fd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- buffer.ts
- Settings.tsx
- lib/api.ts
- web/package.json
- db/metrics.ts
- outbox.ts
- PipelineEditor.tsx
- react
- 0001_init.sql
- ui/index.ts
- secrets.ts
- pipeline-run.ts
- api/package.json
- setup.ts
- pipeline-run.ts
- Postline features
- package.json
- ref_vitest
- api/src/index.ts
- cron.ts
- posts.ts
- lib/media.ts
- RunLog.tsx
- ProjectSettings.tsx
- server.ts
- shared/src/index.ts
- format.ts
- lib/api.ts
- postline-runner.mjs
- Button
- Keeping hosted SaaS cheap
- pipeline.ts
- pipeline-run.ts
- model.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- Making Claude work your way
- api/test/pipeline.test.ts
- README.md
- stages.ts
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- RunStage.tsx
- call
- web/tsconfig.json
- MediaStore
- db/skills.ts
- shared/test/pipeline.test.ts
- guard.mjs
- api/tsconfig.json
- stepTools
- mcp.test.ts
- Postline runner
- rules.ts
- shared/tsconfig.json
- shared/src/index.ts
- Ponytail
- ApiError
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- BufferScheduler
- log
- Postline
- Credits
- 7. Optional extras
- stepTools
- RoutineClient
- protectedResource
- create
- symbiote.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 84 edges
2. `Button` - 71 edges
3. `ApiError` - 58 edges
4. `react` - 55 edges
5. `toast()` - 39 edges
6. `PipelineEditor()` - 35 edges
7. `call()` - 33 edges
8. `SkLines()` - 31 edges
9. `Review()` - 31 edges
10. `useOverlayParam()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `Milestone 1: scaffold (2026-12-04)` --references--> `transition()`  [INFERRED]
  CHANGELOG.md → apps/api/src/db/posts.ts
- `The post lifecycle` --references--> `transition()`  [INFERRED]
  docs/ARCHITECTURE.md → apps/api/src/db/posts.ts
- `Scheduler adapters (`apps/api/src/scheduler/`)` --references--> `createPost()`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/db/posts.ts
- `UI rules (check every screen before showing it)` --references--> `FoldRow()`  [INFERRED]
  CLAUDE.md → apps/web/src/components/ui/Misc.tsx
- `Tools` --references--> `needsMedia()`  [INFERRED]
  docs/MCP.md → packages/shared/src/checks.ts

## Import Cycles
- None detected.

## Communities (84 total, 13 thin omitted)

### Community 0 - "buffer.ts"
Cohesion: 0.05
Nodes (48): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, bufferMetrics() (+40 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.06
Nodes (50): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+42 more)

### Community 2 - "lib/api.ts"
Cohesion: 0.07
Nodes (35): label(), Row(), lines(), ProjectDraft, Coverage(), dayNum(), platformName(), PLATFORMS (+27 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "db/metrics.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 5 - "outbox.ts"
Cohesion: 0.23
Nodes (16): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun() (+8 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.07
Nodes (68): fixed(), stepName(), BriefEditor(), DAY, HandoffField(), HOOKS, HOURS, ICON (+60 more)

### Community 7 - "react"
Cohesion: 0.14
Nodes (29): SendBackSheet(), ProgressBar(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, keys (+21 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.11
Nodes (29): ResultRow(), ButtonProps, IconButtonProps, Kbd(), Icon(), IconName, ICONS, IconLink() (+21 more)

### Community 10 - "secrets.ts"
Cohesion: 0.11
Nodes (28): deleteSetting(), getSetting(), settingsFor(), AI_ENGINES, AiEngine, aiEngineOf(), DEFAULT_QUEUE_LIMIT, envRoutine() (+20 more)

### Community 11 - "pipeline-run.ts"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (28): accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+20 more)

### Community 14 - "pipeline-run.ts"
Cohesion: 0.09
Nodes (56): AgentIsland(), SHORT, WHAT, CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime() (+48 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (38): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+30 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.16
Nodes (7): publicSettings(), putSetting(), SettingRow, seedPost(), WS, seedOtherWorkspace(), ulid()

### Community 18 - "api/src/index.ts"
Cohesion: 0.08
Nodes (32): AccessClaims, actorFromClaims(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller(), workspaceFor() (+24 more)

### Community 19 - "cron.ts"
Cohesion: 0.16
Nodes (20): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects() (+12 more)

### Community 20 - "posts.ts"
Cohesion: 0.13
Nodes (21): insertMetrics(), postsDueForMetrics(), approvedNeedingMedia(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit (+13 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.19
Nodes (17): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+9 more)

### Community 23 - "ProjectSettings.tsx"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 24 - "server.ts"
Cohesion: 0.06
Nodes (47): checksFor(), apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS (+39 more)

### Community 25 - "shared/src/index.ts"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 26 - "format.ts"
Cohesion: 0.20
Nodes (13): SetupGate(), compact, day, displayTz(), makeDay(), makeTime(), setDisplayTz(), time (+5 more)

### Community 27 - "lib/api.ts"
Cohesion: 0.11
Nodes (47): AccountsEditor(), AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines() (+39 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "Button"
Cohesion: 0.36
Nodes (8): insertStep(), moveStep(), newId(), orderOk(), defaultConfig(), step, STEP_INFO, StepType

### Community 30 - "Keeping hosted SaaS cheap"
Cohesion: 0.15
Nodes (6): asRoutine(), rules, NWT, at, post(), configured

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (28): BELOW, BRIEF_FROM_SETTINGS, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, legacySchema (+20 more)

### Community 32 - "pipeline-run.ts"
Cohesion: 0.12
Nodes (33): AgentLine(), AgentNode, Composer(), FILTERS, NoteRow(), NotesPanel(), IconButton, CopyField() (+25 more)

### Community 33 - "model.ts"
Cohesion: 0.33
Nodes (5): runs(), Data, How Postline is sold, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "Making Claude work your way"
Cohesion: 0.11
Nodes (23): addRunEvents(), countRunPosts(), createScheduledRun(), getRun(), listRunPosts(), listRuns(), logSkippedRun(), MAX_RUN_EVENTS (+15 more)

### Community 38 - "api/test/pipeline.test.ts"
Cohesion: 0.13
Nodes (12): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), add(), json() (+4 more)

### Community 40 - "stages.ts"
Cohesion: 0.15
Nodes (17): PostListQuery, PostRow, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS (+9 more)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Scheduler adapters, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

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

### Community 46 - "RunStage.tsx"
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 47 - "call"
Cohesion: 0.22
Nodes (10): call(), MediaJson, PNG, usage(), addNote(), json(), list(), Note (+2 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "MediaStore"
Cohesion: 0.29
Nodes (4): MediaStore, Media storage, Keeping hosted SaaS cheap, What hosted SaaS adds later (not now)

### Community 50 - "db/skills.ts"
Cohesion: 0.08
Nodes (31): AGENT_TOKEN_PREFIX, agentFrom(), agentTokenFor(), AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex() (+23 more)

### Community 51 - "shared/test/pipeline.test.ts"
Cohesion: 0.15
Nodes (13): 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Scheduler adapters (`apps/api/src/scheduler/`), isDue(), isTimeZone(), localSlot(), NEEDS_WEB, newPipelineId() (+5 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 55 - "mcp.test.ts"
Cohesion: 0.83
Nodes (3): asAgent(), rpc(), tool()

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "rules.ts"
Cohesion: 0.20
Nodes (8): ownerOnly(), scheduled(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it), What an agent can and can't do

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "shared/src/index.ts"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.08
Nodes (51): markNotesUsed(), createPost(), editPost(), getPost(), setScore(), transition(), agentContext(), projectBy() (+43 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "BufferScheduler"
Cohesion: 0.10
Nodes (24): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+16 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 77 - "Postline"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 80 - "stepTools"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 82 - "protectedResource"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "create"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "symbiote.ts"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 560 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Postline features` connect `Postline features` to `README.md`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `buffer.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.051228070175438595 - nodes in this community are weakly interconnected._
- **Why does `hono` connect `api/src/index.ts` to `BufferScheduler`, `api/package.json`, `setup.ts`, `db/skills.ts`, `server.ts`, `ApiError`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06363636363636363 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07084785133565621 - nodes in this community are weakly interconnected._