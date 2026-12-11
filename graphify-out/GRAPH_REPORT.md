# Graph Report - postline  (2026-12-11)

## Corpus Check
- 221 files · ~229,792 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 50 file(s) not represented in the graph (top: .css 45, .example 2, .jsonc 2)

## Summary
- 1661 nodes · 4718 edges · 91 communities (77 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 59 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4431da23`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- call
- web/package.json
- runView.ts
- ProjectSettings.tsx
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- server.ts
- Postline features
- package.json
- ref_vitest
- access.ts
- runs.ts
- stages.ts
- lib/media.ts
- RunLog.tsx
- agent.ts
- rules.ts
- db/skills.ts
- src/score.ts
- lib/api.ts
- postline-runner.mjs
- api/test/pipeline.test.ts
- apply-migrations.ts
- pipeline.ts
- Studio.tsx
- pipeline-run.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- agent.ts
- shared/src/index.ts
- README.md
- lib/api.ts
- Architecture
- Pipelines
- db/oauth.ts
- Commands
- deploy-live.mjs
- sphere.ts
- Icon
- web/tsconfig.json
- Backlog
- ulid
- RunStage.tsx
- guard.mjs
- api/tsconfig.json
- shared/test/pipeline.test.ts
- SkLines
- Postline runner
- tools.ts
- shared/tsconfig.json
- views.ts
- Ponytail
- ApiError
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- Engine
- log
- createSymbiote
- oauth.test.ts
- Credits
- api/test/pipeline.test.ts
- coverage.ts
- RoutineClient
- src/skills.ts
- manual-posts.test.ts
- 2026-12-04
- src/pipeline-history.ts
- How Postline is sold
- api/test/skills.test.ts
- stepTools
- compilePlan

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 84 edges
2. `Button` - 71 edges
3. `ApiError` - 58 edges
4. `react` - 52 edges
5. `PipelineEditor()` - 37 edges
6. `toast()` - 37 edges
7. `call()` - 33 edges
8. `Sk()` - 31 edges
9. `Review()` - 31 edges
10. `useOverlayParam()` - 30 edges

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

## Communities (91 total, 14 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.08
Nodes (30): postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), getSetting(), workspacesWith(), getSecret() (+22 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (38): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+30 more)

### Community 2 - "call"
Cohesion: 0.16
Nodes (11): asRoutine(), call(), MediaJson, PNG, usage(), addNote(), json(), list() (+3 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "runView.ts"
Cohesion: 0.11
Nodes (24): ICON, RunPanel(), Run, RunEvent, RunPost, fmtTime(), buildRail(), classify() (+16 more)

### Community 5 - "ProjectSettings.tsx"
Cohesion: 0.18
Nodes (17): ProjectSettings(), Section(), SECTIONS, RetryRun(), SendBackSheet(), lines(), ProjectDraft, ProjectForm() (+9 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.09
Nodes (49): HistorySheet(), savedByLabel(), what(), fixed(), insertStep(), moveStep(), newId(), orderOk() (+41 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.06
Nodes (83): AgentIsland(), SHORT, WHAT, CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime() (+75 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.12
Nodes (23): ButtonProps, IconButtonProps, Kbd(), AccentPicker(), MiniApp(), SceneTiles(), Swatch, IconName (+15 more)

### Community 10 - "config.ts"
Cohesion: 0.14
Nodes (21): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, DEFAULT_QUEUE_LIMIT, envRoutine(), K, PublicConfig (+13 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.12
Nodes (11): AGENT_TOKEN_PREFIX, LOOPBACK, OAUTH_SCOPE, origin(), protectedResource(), registration, resourceUrl(), RFC-9728 (+3 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.09
Nodes (32): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), accountPlatform(), AccountRow (+24 more)

### Community 14 - "server.ts"
Cohesion: 0.16
Nodes (18): requireActor(), workspaceFor(), apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS (+10 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.18
Nodes (9): publicSettings(), putSetting(), SettingRow, NWT, seedPost(), WS, at, post() (+1 more)

### Community 18 - "access.ts"
Cohesion: 0.15
Nodes (19): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), resolveActor(), resolveCaller(), agentTokenFor() (+11 more)

### Community 19 - "runs.ts"
Cohesion: 0.09
Nodes (30): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects() (+22 more)

### Community 20 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.23
Nodes (13): Drawer(), Frame(), FullView(), OverlayProps, useModal(), useRun(), RUN_VISUALS, Body() (+5 more)

### Community 23 - "agent.ts"
Cohesion: 0.18
Nodes (23): AiFields(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), KEY_HELP, OPTIONS (+15 more)

### Community 24 - "rules.ts"
Cohesion: 0.07
Nodes (38): scheduled(), checksFor(), Account, Shipped recently, Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works (+30 more)

### Community 25 - "db/skills.ts"
Cohesion: 0.18
Nodes (14): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), out(), SkillOut, SkillRow (+6 more)

### Community 26 - "src/score.ts"
Cohesion: 0.15
Nodes (13): Layout, Pieces, computeScore(), passesThreshold(), RULE_FAIL_CAP, ruleCheckSchema, SCORE_KEYS, SCORE_WEIGHTS (+5 more)

### Community 27 - "lib/api.ts"
Cohesion: 0.19
Nodes (22): NotesStepBody(), Shared(), AiForm(), WorkspaceForm(), SetupGate(), Button, BrandMark(), Sk() (+14 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "api/test/pipeline.test.ts"
Cohesion: 0.18
Nodes (10): scaleMix(), withDraftCount(), local, MONDAY_0830_AMS, Need, Out, pipeline, save() (+2 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (24): BELOW, BRIEF_FROM_SETTINGS, emptySteps(), FRESH, HOOKS, legacySchema, parsePipeline(), pipelineIdSchema (+16 more)

### Community 32 - "Studio.tsx"
Cohesion: 0.11
Nodes (26): AgentLine(), AgentNode, whenText(), tabPanelProps(), Tabs(), Studio, keys, useStartRun() (+18 more)

### Community 33 - "pipeline-run.ts"
Cohesion: 0.29
Nodes (4): MediaStore, Media storage, Keeping hosted SaaS cheap, What hosted SaaS adds later (not now)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "agent.ts"
Cohesion: 0.09
Nodes (24): addRunEvents(), claimLocalRun(), countRunPosts(), listRunEvents(), listRunPosts(), listRuns(), MAX_RUN_EVENTS, RunEvent (+16 more)

### Community 38 - "shared/src/index.ts"
Cohesion: 0.15
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, needs(), pipeline (+2 more)

### Community 40 - "lib/api.ts"
Cohesion: 0.09
Nodes (22): ChannelMatcher(), label(), Row(), Select(), Activity, ActivityRun, ApiError, ConnectRequest (+14 more)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Scheduler adapters, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (12): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "db/oauth.ts"
Cohesion: 0.17
Nodes (14): sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest(), getClient() (+6 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 46 - "sphere.ts"
Cohesion: 0.15
Nodes (24): clamp(), Frame, Geo, hex(), mix(), Pal, RGB, WHITE (+16 more)

### Community 47 - "Icon"
Cohesion: 0.16
Nodes (32): Composer(), FILTERS, NoteRow(), NotesPanel(), BriefEditor(), HandoffField(), StepPanel(), AddSkillSheet() (+24 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 50 - "ulid"
Cohesion: 0.21
Nodes (12): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), createScheduledRun(), getRun(), logSkippedRun(), startRun() (+4 more)

### Community 51 - "RunStage.tsx"
Cohesion: 0.23
Nodes (12): Pointer, stageGeo(), readPalette(), toRgb(), CREATE, KIND_ICON, Rail(), reducedMotion() (+4 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "shared/test/pipeline.test.ts"
Cohesion: 0.20
Nodes (11): defaultStepBrief(), isDue(), localSlot(), NEEDS_WEB, newPipelineId(), pipelineSchema, pipelineSetSchema, stepBrief() (+3 more)

### Community 55 - "SkLines"
Cohesion: 0.17
Nodes (23): SettingGroup(), CopyField(), clearAnchor(), Menu(), EmptyState(), FoldRow(), SkLines(), UsageMeter() (+15 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "tools.ts"
Cohesion: 0.20
Nodes (8): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, PLATFORMS

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "views.ts"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.10
Nodes (40): markNotesUsed(), approvedNeedingMedia(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost (+32 more)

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
Cohesion: 0.08
Nodes (39): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+31 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "api/test/pipeline.test.ts"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "RoutineClient"
Cohesion: 0.14
Nodes (10): ownerOnly(), RoutineClient, Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard, Milestone 3: routine API (2026-12-04), Code graph (graphify) and ponytail, Commands (+2 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "2026-12-04"
Cohesion: 0.29
Nodes (6): 2026-12-04, Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare platform, Scheduler is pluggable (differs from the spec), Verified against current docs

### Community 85 - "src/pipeline-history.ts"
Cohesion: 0.43
Nodes (6): dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), WEEKDAYS

### Community 86 - "How Postline is sold"
Cohesion: 0.33
Nodes (5): runs(), Data, How Postline is sold, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted)

### Community 88 - "api/test/skills.test.ts"
Cohesion: 0.47
Nodes (4): add(), json(), savePipeline(), SkillOut

### Community 89 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 90 - "compilePlan"
Cohesion: 0.67
Nodes (4): compilePlan(), runSkillIds(), skillLine(), stepSkillIds()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 549 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08215488215488216 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08246225319396051 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `runView.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11494252873563218 - nodes in this community are weakly interconnected._