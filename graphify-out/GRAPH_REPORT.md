# Graph Report - postline  (2026-12-12)

## Corpus Check
- 243 files · ~268,839 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 53 file(s) not represented in the graph (top: .css 48, .example 2, .jsonc 2)

## Summary
- 1859 nodes · 5457 edges · 99 communities (84 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 78 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5702c970`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/api.ts
- Settings.tsx
- server.ts
- web/package.json
- toast
- queries.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- shared/src/index.ts
- config.ts
- rules.ts
- api/package.json
- ui/index.ts
- Icon
- Postline features
- package.json
- setup.ts
- access.ts
- cron.ts
- runView.ts
- lib/media.ts
- Shell.tsx
- outbox.ts
- db/skills.ts
- PipelineSwitcher.tsx
- shared/src/index.ts
- Button
- postline-runner.mjs
- format.ts
- RunLog.tsx
- pipeline.ts
- posts.ts
- pipeline-run.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- RunStage.tsx
- learnings.test.ts
- README.md
- learnings.test.ts
- Architecture
- Pipelines
- legs.test.ts
- Commands
- ulid
- guard.mjs
- Engine
- web/tsconfig.json
- log
- routes/oauth.ts
- call
- deploy-live.mjs
- api/tsconfig.json
- createSymbiote
- Postline runner
- scoring.ts
- shared/tsconfig.json
- Postline
- Ponytail
- ApiError
- ref_vitest
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- 2026-12-04
- Backlog
- 0017_run_legs.sql
- oauth.test.ts
- Credits
- runs.ts
- coverage.ts
- PlatformPreview.tsx
- src/skills.ts
- 7. Optional extras
- Pipeline
- buffer.ts
- check-css.mjs
- db/skills.ts
- db/metrics.ts
- api/src/index.ts
- Scheduler
- MetricsList.tsx
- StepTools.tsx
- runner-offline.test.ts
- model.ts
- Overlay.tsx
- weekly.md

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 93 edges
2. `Button` - 75 edges
3. `ApiError` - 63 edges
4. `react` - 56 edges
5. `PipelineEditor()` - 41 edges
6. `toast()` - 41 edges
7. `call()` - 39 edges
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

## Communities (99 total, 15 thin omitted)

### Community 0 - "lib/api.ts"
Cohesion: 0.11
Nodes (16): Activity, ActivityRun, AgentToken, AiEngine, ConnectRequest, Learning, MetricsReport, Need (+8 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.09
Nodes (27): themeItems(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance(), darkQuery(), DEFAULT_APPEARANCE (+19 more)

### Community 2 - "server.ts"
Cohesion: 0.11
Nodes (25): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+17 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "toast"
Cohesion: 0.12
Nodes (35): Composer(), FILTERS, NoteRow(), NotesPanel(), PasteSheet(), DAY, NewPipelineSheet(), PipelineSwitcher() (+27 more)

### Community 5 - "queries.ts"
Cohesion: 0.07
Nodes (46): AgentLine(), AgentNode, HistorySheet(), savedByLabel(), what(), ResultRow(), SetupGate(), SectionLabel() (+38 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (37): fixed(), stepName(), DAY, HandoffField(), HOOKS, HOURS, ICON, KIND_NAME (+29 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.18
Nodes (24): RequestChangesSheet(), ProgressBar(), LIMITS, NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post (+16 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "shared/src/index.ts"
Cohesion: 0.21
Nodes (8): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, DEFAULT_PIPELINE

### Community 10 - "config.ts"
Cohesion: 0.10
Nodes (24): approvedNeedingMedia(), runnerQueue, deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, aiReady(), DEFAULT_QUEUE_LIMIT (+16 more)

### Community 11 - "rules.ts"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "ui/index.ts"
Cohesion: 0.10
Nodes (34): NamePicker(), Leg, STATE, AngleDial(), snap(), ButtonProps, IconButton, IconButtonProps (+26 more)

### Community 14 - "Icon"
Cohesion: 0.14
Nodes (26): SettingGroup(), CopyField(), EmptyState(), FoldRow(), UsageMeter(), MODES, AgentsSection(), ConnectSheet() (+18 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "setup.ts"
Cohesion: 0.10
Nodes (31): ownerOnly(), listAgentTokens(), accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount() (+23 more)

### Community 18 - "access.ts"
Cohesion: 0.19
Nodes (16): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+8 more)

### Community 19 - "cron.ts"
Cohesion: 0.12
Nodes (26): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+18 more)

### Community 20 - "runView.ts"
Cohesion: 0.14
Nodes (18): RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun(), host() (+10 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (51): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+43 more)

### Community 22 - "Shell.tsx"
Cohesion: 0.11
Nodes (39): AgentIsland(), SHORT, WHAT, CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime() (+31 more)

### Community 23 - "outbox.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 24 - "db/skills.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 25 - "PipelineSwitcher.tsx"
Cohesion: 0.20
Nodes (10): daysCovered(), covered(), local, NOW, off, reels, text, draftFormats() (+2 more)

### Community 26 - "shared/src/index.ts"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 27 - "Button"
Cohesion: 0.09
Nodes (56): AccountsEditor(), AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines() (+48 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+9 more)

### Community 29 - "format.ts"
Cohesion: 0.18
Nodes (13): Coverage(), dayNum(), platformName(), PLATFORMS, Channel, compact, day, fmtDay() (+5 more)

### Community 30 - "RunLog.tsx"
Cohesion: 0.16
Nodes (22): RetryRun(), RunLegs, ICON, RunPanel(), reducedMotion(), RunStage(), Run, fmtDayTime() (+14 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (44): BriefEditor(), BELOW, defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue(), JUDGE_TYPES (+36 more)

### Community 32 - "posts.ts"
Cohesion: 0.11
Nodes (36): insertMetrics(), postsDueForMetrics(), createPost(), EDIT_COLUMNS, getPost(), NewPost, PostEdit, postsInScheduler() (+28 more)

### Community 33 - "pipeline-run.ts"
Cohesion: 0.18
Nodes (21): ProjectRow, listSkills(), skillLookup(), aiEngineOf(), Mix, runPayload(), scaleMix(), withDraftCount() (+13 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "RunStage.tsx"
Cohesion: 0.11
Nodes (35): clamp(), Frame, Geo, Pointer, stageGeo(), hex(), mix(), Pal (+27 more)

### Community 38 - "learnings.test.ts"
Cohesion: 0.13
Nodes (12): publicSettings(), putSetting(), SettingRow, Complete, FireResult, ROUTINE_FIRES_PER_HOUR, local, postedWithNumbers() (+4 more)

### Community 40 - "learnings.test.ts"
Cohesion: 0.15
Nodes (9): MediaStore, runs(), Data, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted) (+1 more)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Pieces, Scheduler adapters, The big picture, The dashboard, The post lifecycle (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "legs.test.ts"
Cohesion: 0.29
Nodes (6): agent(), Json, judge, savePipeline(), writeDraft(), Who can call what

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "ulid"
Cohesion: 0.21
Nodes (13): agentTokenFor(), AgentTokenRow, createAgentToken(), revokeAgentToken(), sha256Hex(), approveRequest(), createAppToken(), createClient() (+5 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 50 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (15): countClients(), denyRequest(), getClient(), MAX_CLIENTS, OAuthClientRow, pendingRequest(), LOOPBACK, origin() (+7 more)

### Community 51 - "call"
Cohesion: 0.20
Nodes (12): asRoutine(), call(), asAgent(), create(), json(), Out, addNote(), json() (+4 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "createSymbiote"
Cohesion: 0.31
Nodes (6): createSymbiote(), followPointer(), grab(), simulate(), snap(), symLayout()

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "scoring.ts"
Cohesion: 0.11
Nodes (19): PostRow, setScore(), applyScore(), Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it), computeScore() (+11 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.33
Nodes (9): ApiError, aad(), aesKey(), b64decode(), b64encode(), decryptSetting(), encryptSetting(), fetchSkillText() (+1 more)

### Community 62 - "ref_vitest"
Cohesion: 0.10
Nodes (12): createScheduledRun(), SENDS_PER_RUN, rules, NWT, seedPost(), WS, MediaJson, PNG (+4 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.07
Nodes (42): getMedia(), addNote(), deleteNote(), getNote(), listNotes(), markNotesUsed(), NoteRow, notesForPost() (+34 more)

### Community 74 - "2026-12-04"
Cohesion: 0.13
Nodes (13): bufferMetrics(), 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+5 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "0017_run_legs.sql"
Cohesion: 0.12
Nodes (28): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+20 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "runs.ts"
Cohesion: 0.09
Nodes (44): activeRunOf(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+36 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "PlatformPreview.tsx"
Cohesion: 0.06
Nodes (47): checksFor(), ProjectDraft, ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText() (+39 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 84 - "Pipeline"
Cohesion: 0.16
Nodes (15): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), PipelineVersion, dayList(), PIPELINE_HISTORY_MAX, PIPELINE_VERSION_ACTIONS (+7 more)

### Community 85 - "buffer.ts"
Cohesion: 0.18
Nodes (9): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), RemoteStatus, ScheduleInput (+1 more)

### Community 86 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 89 - "db/skills.ts"
Cohesion: 0.18
Nodes (14): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), out(), SkillOut, SkillRow (+6 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.19
Nodes (12): COLS, latestMetrics(), metricsForPost(), MetricsQuery, MetricsReportRow, MetricsRow, MetricsCapture, MetricsRow (+4 more)

### Community 91 - "api/src/index.ts"
Cohesion: 0.18
Nodes (11): Env, app, agent, api, oauth, oauthApi, setup, views (+3 more)

### Community 92 - "Scheduler"
Cohesion: 0.20
Nodes (3): postizBase(), PostizScheduler, Scheduler

### Community 93 - "MetricsList.tsx"
Cohesion: 0.56
Nodes (7): metricsReport(), MetricsList(), fmtCount(), METRIC_LABELS, metricsLine(), engagementRate(), engagements()

### Community 94 - "StepTools.tsx"
Cohesion: 0.22
Nodes (8): TOOL_ICON, WorkspaceConfig, RunnerInventory, STEP_TOOLS, StepConfig, StepTool, TOOL_NAME, toolRefSchema

### Community 95 - "runner-offline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 96 - "model.ts"
Cohesion: 0.52
Nodes (6): insertStep(), moveStep(), newId(), orderOk(), defaultConfig(), step

### Community 97 - "Overlay.tsx"
Cohesion: 0.43
Nodes (6): Drawer(), Frame(), FullView(), OverlayProps, useModal(), @floating-ui/react

### Community 98 - "weekly.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 602 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `shared/src/index.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ui/index.ts` to `Overlay.tsx`, `Settings.tsx`, `web/package.json`, `toast`, `RunStage.tsx`, `PipelineEditor.tsx`, `PostDrawer.tsx`, `queries.ts`, `Icon`, `PlatformPreview.tsx`, `Shell.tsx`, `RunLog.tsx`, `Button`, `format.ts`, `StepTools.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08866995073891626 - nodes in this community are weakly interconnected._
- **Why does `Postline features` connect `Postline features` to `README.md`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10582010582010581 - nodes in this community are weakly interconnected._