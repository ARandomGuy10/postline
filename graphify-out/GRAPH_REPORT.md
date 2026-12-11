# Graph Report - postline  (2026-12-11)

## Corpus Check
- 223 files · ~232,621 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 51 file(s) not represented in the graph (top: .css 46, .example 2, .jsonc 2)

## Summary
- 1682 nodes · 4792 edges · 94 communities (80 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `18e50568`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- buffer.ts
- Settings.tsx
- db/metrics.ts
- web/package.json
- sphere.ts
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
- db/skills.ts
- lib/media.ts
- RunLog.tsx
- ProjectSettings.tsx
- server.ts
- shared/src/index.ts
- queries.ts
- Driving Postline from your own agent (MCP)
- postline-runner.mjs
- Button
- Keeping hosted SaaS cheap
- pipeline.ts
- Studio.tsx
- model.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- Making Claude work your way
- api/test/pipeline.test.ts
- README.md
- lib/api.ts
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- RunStage.tsx
- StepSkills.tsx
- web/tsconfig.json
- MediaStore
- ref_vitest
- runView.ts
- guard.mjs
- api/tsconfig.json
- access.ts
- 2026-12-04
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
- Results.tsx
- log
- MediaStore
- Postline
- Credits
- 7. Optional extras
- stepTools
- RoutineClient
- protectedResource
- manual-posts.test.ts
- symbiote.ts
- 2026-12-04
- PipelineSwitcher.tsx
- sphere.ts
- scripts
- Engine
- scheduler/index.ts
- How Postline is sold
- api/test/skills.test.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 84 edges
2. `Button` - 69 edges
3. `ApiError` - 58 edges
4. `react` - 54 edges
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

## Communities (94 total, 14 thin omitted)

### Community 0 - "buffer.ts"
Cohesion: 0.14
Nodes (11): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), postizBase(), PostizScheduler (+3 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.05
Nodes (72): themeItems(), AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines() (+64 more)

### Community 2 - "db/metrics.ts"
Cohesion: 0.24
Nodes (10): createScheduledRun(), call(), addNote(), json(), list(), Note, at, post() (+2 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "sphere.ts"
Cohesion: 0.16
Nodes (13): listProjects(), claimLocalRun(), parse(), plain(), plainText(), AGENT_POST_FIELDS, hits, newPost (+5 more)

### Community 5 - "outbox.ts"
Cohesion: 0.14
Nodes (15): insertMetrics(), postsInScheduler(), scheduledPerChannel(), sendablePosts(), setSendError(), workspacesWith(), queueLimitFor(), METRICS_PER_HOUR (+7 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.13
Nodes (28): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+20 more)

### Community 7 - "react"
Cohesion: 0.17
Nodes (26): ProgressBar(), LIMITS, PlatformPreview(), postText(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+18 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.18
Nodes (18): ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch, Icon(), IconName (+10 more)

### Community 10 - "secrets.ts"
Cohesion: 0.50
Nodes (7): putSecret(), aad(), aesKey(), b64decode(), b64encode(), decryptSetting(), encryptSetting()

### Community 11 - "pipeline-run.ts"
Cohesion: 0.09
Nodes (24): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+16 more)

### Community 12 - "api/package.json"
Cohesion: 0.09
Nodes (21): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+13 more)

### Community 13 - "setup.ts"
Cohesion: 0.08
Nodes (36): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), accountPlatform(), AccountRow (+28 more)

### Community 14 - "pipeline-run.ts"
Cohesion: 0.28
Nodes (13): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+5 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (38): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+30 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.18
Nodes (10): startRun(), publicSettings(), putSetting(), SettingRow, NWT, seedPost(), WS, configured (+2 more)

### Community 18 - "api/src/index.ts"
Cohesion: 0.15
Nodes (14): AppEnv, DEFAULT_WORKSPACE, Env, app, agent, api, oauth, oauthApi (+6 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (30): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects() (+22 more)

### Community 20 - "db/skills.ts"
Cohesion: 0.10
Nodes (24): approvedNeedingMedia(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow (+16 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (56): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+48 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.19
Nodes (18): RetryRun(), ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal() (+10 more)

### Community 23 - "ProjectSettings.tsx"
Cohesion: 0.17
Nodes (21): TriggerPanel(), ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft, ProjectForm(), Field() (+13 more)

### Community 24 - "server.ts"
Cohesion: 0.10
Nodes (26): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+18 more)

### Community 25 - "shared/src/index.ts"
Cohesion: 0.18
Nodes (18): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+10 more)

### Community 26 - "queries.ts"
Cohesion: 0.13
Nodes (30): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), LibrarySheet() (+22 more)

### Community 27 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.14
Nodes (25): AccountsEditor(), WorkspaceForm(), SetupGate(), Button, BrandMark(), Sk(), StepBars(), Toaster() (+17 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "Button"
Cohesion: 0.28
Nodes (12): ProjectRow, skillLookup(), aiEngineOf(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut() (+4 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (42): BriefEditor(), BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue() (+34 more)

### Community 32 - "Studio.tsx"
Cohesion: 0.13
Nodes (20): AgentLine(), AgentNode, Select(), Studio, useStartRun(), useStudio(), RunSheet(), Actions (+12 more)

### Community 33 - "model.ts"
Cohesion: 0.25
Nodes (5): MediaStore, Media storage, Shipped recently, Keeping hosted SaaS cheap, What hosted SaaS adds later (not now)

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
Cohesion: 0.12
Nodes (18): addRunEvents(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns(), logSkippedRun(), MAX_RUN_EVENTS (+10 more)

### Community 38 - "api/test/pipeline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, Out, pipeline, save()

### Community 40 - "lib/api.ts"
Cohesion: 0.08
Nodes (23): Activity, ActivityRun, AgentToken, AiEngine, Channel, ConnectRequest, Media, MetricsCapture (+15 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, MCP server, Pieces, Scheduler adapters, The big picture, The dashboard, The post lifecycle (+2 more)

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
Cohesion: 0.17
Nodes (23): Frame, Geo, Pointer, stageGeo(), hex(), mix(), Pal, readPalette() (+15 more)

### Community 47 - "StepSkills.tsx"
Cohesion: 0.13
Nodes (25): HandoffField(), NotesStepBody(), PanelHead(), PasteSheet(), Shared(), StepPanel(), AddSkillSheet(), skillNames() (+17 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "MediaStore"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 50 - "ref_vitest"
Cohesion: 0.36
Nodes (4): asAgent(), rpc(), tool(), DEFAULT_PIPELINE

### Community 51 - "runView.ts"
Cohesion: 0.14
Nodes (18): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+10 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "access.ts"
Cohesion: 0.20
Nodes (15): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+7 more)

### Community 55 - "2026-12-04"
Cohesion: 0.19
Nodes (24): Composer(), FILTERS, NoteRow(), NotesPanel(), IconButton, CopyField(), EmptyState(), FoldRow() (+16 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "rules.ts"
Cohesion: 0.07
Nodes (37): scheduled(), checksFor(), Account, Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp? (+29 more)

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
Cohesion: 0.10
Nodes (38): markNotesUsed(), createPost(), editPost(), getPost(), setScore(), transition(), agentContext(), projectBy() (+30 more)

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
Cohesion: 0.08
Nodes (35): addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+27 more)

### Community 74 - "Results.tsx"
Cohesion: 0.12
Nodes (29): ResultRow(), Coverage(), dayNum(), platformName(), PLATFORMS, accentVar(), PAGE_SIZES, ProjectDot() (+21 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "MediaStore"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

### Community 77 - "Postline"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 80 - "stepTools"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "RoutineClient"
Cohesion: 0.13
Nodes (11): ownerOnly(), RoutineClient, Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard, Milestone 3: routine API (2026-12-04), Code graph (graphify) and ponytail, Commands (+3 more)

### Community 82 - "protectedResource"
Cohesion: 0.13
Nodes (16): fetchSkillText(), Pipeline, STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), parseSkillMd(), rawSkillUrl() (+8 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "symbiote.ts"
Cohesion: 0.18
Nodes (11): clamp(), RGB, createSymbiote(), followPointer(), grab(), simulate(), snap(), Drop (+3 more)

### Community 85 - "2026-12-04"
Cohesion: 0.14
Nodes (12): bufferMetrics(), 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+4 more)

### Community 86 - "PipelineSwitcher.tsx"
Cohesion: 0.23
Nodes (11): DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), DISPLAY_TZ, fmtDayTime(), useCreatePipeline() (+3 more)

### Community 88 - "sphere.ts"
Cohesion: 0.27
Nodes (9): dot3(), DOTS, DR_DOT, nearDots(), OWNER, REGION, SRC_DOT, V3 (+1 more)

### Community 89 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, cf-typegen, db:migrate:local, db:migrate:remote, db:seed:local, deploy, dev, test (+1 more)

### Community 91 - "scheduler/index.ts"
Cohesion: 0.52
Nodes (6): getSetting(), getSecret(), routineCredentials(), bare(), matchByHandle(), schedulerFor()

### Community 92 - "How Postline is sold"
Cohesion: 0.33
Nodes (5): runs(), Data, How Postline is sold, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted)

### Community 93 - "api/test/skills.test.ts"
Cohesion: 0.47
Nodes (4): add(), json(), savePipeline(), SkillOut

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 559 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `buffer.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14022988505747128 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.051490514905149054 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `outbox.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14492753623188406 - nodes in this community are weakly interconnected._