# Graph Report - postline  (2026-12-12)

## Corpus Check
- 235 files · ~248,818 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 52 file(s) not represented in the graph (top: .css 47, .example 2, .jsonc 2)

## Summary
- 1781 nodes · 5143 edges · 97 communities (83 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 75 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9a500da8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/api.ts
- Settings.tsx
- shared/src/index.ts
- main.tsx
- db/skills.ts
- pipeline-run.ts
- PipelineEditor.tsx
- queries.ts
- 0001_init.sql
- ui/index.ts
- Results.tsx
- Driving Postline from your own agent (MCP)
- api/package.json
- setup.ts
- NotesPanel.tsx
- Postline features
- package.json
- config.ts
- access.ts
- cron.ts
- outbox.ts
- lib/media.ts
- RunLog.tsx
- server.ts
- posts.ts
- sphere.ts
- RunStage.tsx
- Button
- postline-runner.mjs
- AgentsSection.tsx
- ref_vitest
- pipeline.ts
- buffer.ts
- RunStage.tsx
- Setting up Postline
- shared/package.json
- compilerOptions
- runView.ts
- sphere.ts
- README.md
- MediaStore
- MediaStore
- Pipelines
- shared/src/index.ts
- Commands
- projects.ts
- guard.mjs
- pipeline-run.ts
- web/tsconfig.json
- log
- routes/oauth.ts
- db/skills.ts
- deploy-live.mjs
- api/tsconfig.json
- Studio.tsx
- Env
- Postline runner
- RoutineClient
- shared/tsconfig.json
- Postline
- Ponytail
- agent.ts
- ref_vitest
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- db/metrics.ts
- Backlog
- src/score.ts
- oauth.test.ts
- Credits
- learnings.ts
- coverage.ts
- PlatformPreview.tsx
- src/skills.ts
- scheduler/index.ts
- shared/test/pipeline.test.ts
- 2026-12-04
- check-css.mjs
- Shell.tsx
- scripts
- api/src/index.ts
- Engine
- createSymbiote
- Changelog
- 7. Optional extras
- stepTools
- compilePlan

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 91 edges
2. `Button` - 73 edges
3. `ApiError` - 58 edges
4. `react` - 56 edges
5. `toast()` - 39 edges
6. `PipelineEditor()` - 38 edges
7. `call()` - 34 edges
8. `Sk()` - 31 edges
9. `SkLines()` - 31 edges
10. `Review()` - 31 edges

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

## Communities (97 total, 14 thin omitted)

### Community 0 - "lib/api.ts"
Cohesion: 0.09
Nodes (21): PlatformPreviewProps, Account, Activity, ApiError, Channel, ConnectRequest, Learning, Media (+13 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.06
Nodes (52): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+44 more)

### Community 2 - "shared/src/index.ts"
Cohesion: 0.09
Nodes (25): checksFor(), APP_NAME, guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME, postChecks, RuleCheckResult (+17 more)

### Community 3 - "main.tsx"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "db/skills.ts"
Cohesion: 0.17
Nodes (22): Composer(), BriefEditor(), HandoffField(), factLines(), ProjectSettings(), Section(), SECTIONS, AddSkillSheet() (+14 more)

### Community 5 - "pipeline-run.ts"
Cohesion: 0.16
Nodes (16): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+8 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.08
Nodes (60): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+52 more)

### Community 7 - "queries.ts"
Cohesion: 0.19
Nodes (23): RequestChangesSheet(), FoldRow(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, useEditPost() (+15 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.13
Nodes (23): ButtonProps, IconButtonProps, IconName, ICONS, clearAnchor(), MenuItem, accentVar(), PAGE_SIZES (+15 more)

### Community 10 - "Results.tsx"
Cohesion: 0.12
Nodes (29): ResultRow(), Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot(), SectionLabel(), StatTile() (+21 more)

### Community 11 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 12 - "api/package.json"
Cohesion: 0.09
Nodes (21): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+13 more)

### Community 13 - "setup.ts"
Cohesion: 0.09
Nodes (24): AGENT_TOKEN_PREFIX, ownerOnly(), AgentTokenRow, listAgentTokens(), revokeAgentToken(), deleteSetting(), completeSetup(), getWorkspace() (+16 more)

### Community 14 - "NotesPanel.tsx"
Cohesion: 0.24
Nodes (19): FILTERS, NotesPanel(), FORMAT_ICON, PostCard(), SearchBox(), EmptyState(), Pager(), PageSize (+11 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "config.ts"
Cohesion: 0.11
Nodes (26): runnerQueue, getSetting(), settingsFor(), AiEngine, aiEngineOf(), aiReady(), DEFAULT_QUEUE_LIMIT, envRoutine() (+18 more)

### Community 18 - "access.ts"
Cohesion: 0.18
Nodes (17): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+9 more)

### Community 19 - "cron.ts"
Cohesion: 0.12
Nodes (31): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+23 more)

### Community 20 - "outbox.ts"
Cohesion: 0.14
Nodes (17): insertMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), workspacesWith(), METRICS_PER_HOUR (+9 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (52): countPostMedia(), deleteMediaRow(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf(), NewMedia (+44 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.19
Nodes (17): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+9 more)

### Community 23 - "server.ts"
Cohesion: 0.11
Nodes (25): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+17 more)

### Community 24 - "posts.ts"
Cohesion: 0.11
Nodes (24): approvedNeedingMedia(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow (+16 more)

### Community 25 - "sphere.ts"
Cohesion: 0.21
Nodes (10): daysCovered(), covered(), local, NOW, off, reels, text, Shipped recently (+2 more)

### Community 26 - "RunStage.tsx"
Cohesion: 0.12
Nodes (13): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, add() (+5 more)

### Community 27 - "Button"
Cohesion: 0.09
Nodes (54): AccountsEditor(), AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines() (+46 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "AgentsSection.tsx"
Cohesion: 0.25
Nodes (13): HistorySheet(), savedByLabel(), what(), CopyField(), AgentToken, fmtAgo(), usePipelineVersions(), AgentsSection() (+5 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (25): TOOL_ICON, WorkspaceConfig, BELOW, BRIEF_FROM_SETTINGS, emptySteps(), FRESH, HOOKS, legacySchema (+17 more)

### Community 32 - "buffer.ts"
Cohesion: 0.19
Nodes (9): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), RemoteStatus, ScheduleInput (+1 more)

### Community 33 - "RunStage.tsx"
Cohesion: 0.17
Nodes (19): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+11 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "runView.ts"
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 38 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 40 - "MediaStore"
Cohesion: 0.20
Nodes (6): MediaStore, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, What hosted SaaS adds later (not now)

### Community 41 - "MediaStore"
Cohesion: 0.17
Nodes (11): runs(), A research run, end to end, Architecture, Data, MCP server, The big picture, The dashboard, The post lifecycle (+3 more)

### Community 42 - "Pipelines"
Cohesion: 0.13
Nodes (15): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+7 more)

### Community 43 - "shared/src/index.ts"
Cohesion: 0.20
Nodes (9): RUNNER_GONE_MS, RUNNER_WAIT_MS, runnerProblem, local, MONDAY_0830_AMS, Need, needs(), pipeline (+1 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "projects.ts"
Cohesion: 0.16
Nodes (17): accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+9 more)

### Community 47 - "pipeline-run.ts"
Cohesion: 0.23
Nodes (16): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun() (+8 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 50 - "routes/oauth.ts"
Cohesion: 0.10
Nodes (25): createAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+17 more)

### Community 51 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Studio.tsx"
Cohesion: 0.18
Nodes (15): AgentLine(), AgentNode, useStudio(), Actions, AgentView, describe(), LiveTab(), pipelineName() (+7 more)

### Community 55 - "Env"
Cohesion: 0.19
Nodes (12): Env, putSecret(), aad(), aesKey(), b64decode(), b64encode(), decryptSetting(), encryptSetting() (+4 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "RoutineClient"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Hard rules, UI rules (check every screen before showing it)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "agent.ts"
Cohesion: 0.10
Nodes (42): getMedia(), markNotesUsed(), createPost(), editPost(), getPost(), setScore(), transition(), agentContext() (+34 more)

### Community 62 - "ref_vitest"
Cohesion: 0.08
Nodes (32): publicSettings(), putSetting(), SettingRow, Complete, asRoutine(), call(), NWT, seedPost() (+24 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.07
Nodes (35): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+27 more)

### Community 74 - "db/metrics.ts"
Cohesion: 0.17
Nodes (20): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+12 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "src/score.ts"
Cohesion: 0.15
Nodes (13): Layout, Pieces, computeScore(), RULE_FAIL_CAP, ruleCheckSchema, SCORE_KEYS, SCORE_WEIGHTS, ScoreInput (+5 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "learnings.ts"
Cohesion: 0.18
Nodes (12): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+4 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "PlatformPreview.tsx"
Cohesion: 0.20
Nodes (17): ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram(), LinkedIn() (+9 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "scheduler/index.ts"
Cohesion: 0.24
Nodes (5): K, bare(), matchByHandle(), postizBase(), PostizScheduler

### Community 84 - "shared/test/pipeline.test.ts"
Cohesion: 0.16
Nodes (15): defaultStepBrief(), dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), NEEDS_WEB, newPipelineId() (+7 more)

### Community 85 - "2026-12-04"
Cohesion: 0.18
Nodes (9): bufferMetrics(), 2026-12-04, 2026-12-11, Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint, Cloudflare platform, Scheduler is pluggable (differs from the spec) (+1 more)

### Community 86 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 88 - "Shell.tsx"
Cohesion: 0.19
Nodes (20): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), NoteRow() (+12 more)

### Community 89 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, cf-typegen, db:migrate:local, db:migrate:remote, db:seed:local, deploy, dev, test (+1 more)

### Community 90 - "api/src/index.ts"
Cohesion: 0.25
Nodes (7): app, agent, api, oauth, oauthApi, setup, views

### Community 92 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 93 - "Changelog"
Cohesion: 0.40
Nodes (4): Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard, Milestone 3: routine API (2026-12-04)

### Community 94 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 95 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 96 - "compilePlan"
Cohesion: 0.67
Nodes (4): compilePlan(), runSkillIds(), skillLine(), stepSkillIds()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 586 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Postline features` connect `Postline features` to `README.md`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09420289855072464 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06253652834599649 - nodes in this community are weakly interconnected._
- **Should `shared/src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09411764705882353 - nodes in this community are weakly interconnected._
- **Should `main.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._