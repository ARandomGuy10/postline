# Graph Report - postline  (2026-12-14)

## Corpus Check
- 253 files · ~278,732 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 58 file(s) not represented in the graph (top: .css 53, .example 2, .jsonc 2)

## Summary
- 1901 nodes · 5611 edges · 102 communities (86 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 79 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `785bf2c4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/api.ts
- Settings.tsx
- setup.ts
- web/package.json
- StepSkills.tsx
- main.tsx
- PipelineEditor.tsx
- queries.ts
- 0001_init.sql
- shared/src/index.ts
- config.ts
- Driving Postline from your own agent (MCP)
- api/package.json
- ui/index.ts
- Make.tsx
- Postline features
- package.json
- agent.ts
- access.ts
- cron.ts
- runView.ts
- lib/media.ts
- queries.ts
- RunStage.tsx
- stages.ts
- ProjectSettings.tsx
- Board.tsx
- AiForm.tsx
- postline-runner.mjs
- format.ts
- usage.ts
- pipeline.ts
- posts.ts
- shared/test/pipeline.test.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- sphere.ts
- Making Claude work your way
- README.md
- Shell.tsx
- Architecture
- Pipelines
- RoutineClient
- Commands
- Every day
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
- Button
- shared/tsconfig.json
- Postline
- Ponytail
- PlatformPreview.tsx
- call
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- 2026-12-04
- topups.test.ts
- ApiError
- oauth.test.ts
- Credits
- runs.ts
- coverage.ts
- server.ts
- src/skills.ts
- Where posts go
- src/pipeline-history.ts
- scheduler/index.ts
- check-css.mjs
- db/skills.ts
- db/metrics.ts
- toast
- apply-migrations.ts
- getSetting
- SkLines
- api/test/pipeline.test.ts
- legs.test.ts
- RunLog.tsx
- WorkspaceSection.tsx
- stepTools
- planText
- weekly.md

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 97 edges
2. `Button` - 78 edges
3. `ApiError` - 63 edges
4. `react` - 56 edges
5. `toast()` - 43 edges
6. `PipelineEditor()` - 41 edges
7. `call()` - 39 edges
8. `Sk()` - 35 edges
9. `useProject()` - 35 edges
10. `FoldRow()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `Milestone 1: scaffold (2026-12-04)` --references--> `transition()`  [INFERRED]
  CHANGELOG.md → apps/api/src/db/posts.ts
- `The post lifecycle` --references--> `transition()`  [INFERRED]
  docs/ARCHITECTURE.md → apps/api/src/db/posts.ts
- `Pipelines` --references--> `transition()`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/db/posts.ts
- `Scheduler adapters (`apps/api/src/scheduler/`)` --references--> `createPost()`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/db/posts.ts
- `Next up` --references--> `Scheduler`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/scheduler/types.ts

## Import Cycles
- None detected.

## Communities (102 total, 16 thin omitted)

### Community 0 - "lib/api.ts"
Cohesion: 0.10
Nodes (19): Activity, ActivityRun, AgentToken, AiEngine, ConnectRequest, Learning, MetricsReport, MetricsRow (+11 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (40): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+32 more)

### Community 2 - "setup.ts"
Cohesion: 0.10
Nodes (30): accountExists(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount(), listAccounts() (+22 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "StepSkills.tsx"
Cohesion: 0.13
Nodes (32): Composer(), FILTERS, NoteRow(), NotesPanel(), BriefEditor(), HandoffField(), PanelHead(), StepPanel() (+24 more)

### Community 5 - "main.tsx"
Cohesion: 0.12
Nodes (17): SetupGate(), BrandMark(), Sk(), Toaster(), MOVED, NAV, NavItem, newPath() (+9 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.09
Nodes (47): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+39 more)

### Community 7 - "queries.ts"
Cohesion: 0.18
Nodes (26): RequestChangesSheet(), Icon(), FoldRow(), ProgressBar(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+18 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "shared/src/index.ts"
Cohesion: 0.21
Nodes (8): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, DEFAULT_PIPELINE

### Community 10 - "config.ts"
Cohesion: 0.14
Nodes (21): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, aiEngineOf(), DEFAULT_QUEUE_LIMIT, envRoutine(), PublicConfig (+13 more)

### Community 11 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "ui/index.ts"
Cohesion: 0.15
Nodes (20): ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch, IconName, ICONS (+12 more)

### Community 14 - "Make.tsx"
Cohesion: 0.14
Nodes (23): AgentLine(), AgentNode, SectionLabel(), Select(), tabPanelProps(), useStartRun(), useStudio(), Actions (+15 more)

### Community 15 - "Postline features"
Cohesion: 0.14
Nodes (14): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+6 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "agent.ts"
Cohesion: 0.11
Nodes (20): app, addUsage(), parse(), plain(), plainText(), agent, AGENT_POST_FIELDS, hits (+12 more)

### Community 18 - "access.ts"
Cohesion: 0.11
Nodes (24): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), ownerOnly(), requireActor(), resolveActor() (+16 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (32): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+24 more)

### Community 20 - "runView.ts"
Cohesion: 0.12
Nodes (23): ICON, RunPanel(), RunEvent, RunPost, fmtTime(), buildRail(), classify(), clip() (+15 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (55): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+47 more)

### Community 22 - "queries.ts"
Cohesion: 0.12
Nodes (26): ResultRow(), Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot(), StatTile(), StatTiles() (+18 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.14
Nodes (27): clamp(), Frame, Geo, Pointer, stageGeo(), hex(), mix(), Pal (+19 more)

### Community 24 - "stages.ts"
Cohesion: 0.11
Nodes (22): EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow, STATUS (+14 more)

### Community 25 - "ProjectSettings.tsx"
Cohesion: 0.12
Nodes (25): factLines(), ProjectSettings(), Section(), SECTIONS, AccountsEditor(), ChannelMatcher(), label(), Row() (+17 more)

### Community 26 - "Board.tsx"
Cohesion: 0.14
Nodes (25): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+17 more)

### Community 27 - "AiForm.tsx"
Cohesion: 0.16
Nodes (25): AiFields(), AiForm(), ENGINE_NAME, KINDS, listText(), OPTIONS, Props, RunnerNote() (+17 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+9 more)

### Community 29 - "format.ts"
Cohesion: 0.31
Nodes (6): compact, day, makeDay(), makeTime(), setDisplayTz(), time

### Community 30 - "usage.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (33): BELOW, BRIEF_FROM_SETTINGS, CODE_MODE_TYPES, defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue() (+25 more)

### Community 32 - "posts.ts"
Cohesion: 0.13
Nodes (17): insertMetrics(), postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError(), workspacesWith(), queueLimitFor() (+9 more)

### Community 33 - "shared/test/pipeline.test.ts"
Cohesion: 0.19
Nodes (20): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), compileLegs() (+12 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "sphere.ts"
Cohesion: 0.27
Nodes (9): dot3(), DOTS, DR_DOT, nearDots(), OWNER, REGION, SRC_DOT, V3 (+1 more)

### Community 38 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Ideas, Make: Live, Make: Recipes, Making Claude work your way, Settings: Project, Skills, Slop check (+3 more)

### Community 40 - "Shell.tsx"
Cohesion: 0.19
Nodes (21): AgentIsland(), SHORT, WHAT, CaptureButton(), Overlays(), ProjectSwitcher(), Shell(), Kbd() (+13 more)

### Community 41 - "Architecture"
Cohesion: 0.13
Nodes (13): runs(), A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard (+5 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "RoutineClient"
Cohesion: 0.11
Nodes (14): RunRow, RoutineKind, RoutineClient, Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard, Milestone 3: routine API (2026-12-04), Code graph (graphify) and ponytail (+6 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "Every day"
Cohesion: 0.20
Nodes (10): Every day, Home, Library, Plan: Board, Plan: Calendar, Project switcher, Review, Search (+2 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 50 - "routes/oauth.ts"
Cohesion: 0.08
Nodes (30): AGENT_TOKEN_PREFIX, AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), addNote(), approveRequest() (+22 more)

### Community 51 - "call"
Cohesion: 0.13
Nodes (16): call(), asAgent(), create(), json(), Out, MediaJson, PNG, usage() (+8 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Button"
Cohesion: 0.17
Nodes (20): NotesStepBody(), Shared(), INFO, PartsPicker(), WorkspaceForm(), Button, Switch(), StepBars() (+12 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "PlatformPreview.tsx"
Cohesion: 0.17
Nodes (19): ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram(), LinkedIn() (+11 more)

### Community 62 - "call"
Cohesion: 0.11
Nodes (17): createScheduledRun(), publicSettings(), putSetting(), SettingRow, Complete, asRoutine(), NWT, seedPost() (+9 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.06
Nodes (40): LearningRow, listLearnings(), NewLearning, ResultLine, getMedia(), deleteNote(), getNote(), listNotes() (+32 more)

### Community 74 - "2026-12-04"
Cohesion: 0.13
Nodes (13): bufferMetrics(), 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+5 more)

### Community 75 - "topups.test.ts"
Cohesion: 0.12
Nodes (16): daysCovered(), covered(), local, NOW, off, reels, text, AI engines (+8 more)

### Community 76 - "ApiError"
Cohesion: 0.09
Nodes (44): addLearnings(), LEARNING_MIN_POSTS, resultsTable(), weekOf(), freshNotes(), createPost(), editPost(), getPost() (+36 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "runs.ts"
Cohesion: 0.10
Nodes (41): activeRunOf(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+33 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "server.ts"
Cohesion: 0.05
Nodes (53): checksFor(), apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS (+45 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "Where posts go"
Cohesion: 0.33
Nodes (6): Images and video, Learn, Scheduler outbox, Unschedule, Weekly learnings, Where posts go

### Community 84 - "src/pipeline-history.ts"
Cohesion: 0.43
Nodes (6): dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), WEEKDAYS

### Community 85 - "scheduler/index.ts"
Cohesion: 0.15
Nodes (11): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), postizBase(), PostizScheduler (+3 more)

### Community 86 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 89 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 90 - "db/metrics.ts"
Cohesion: 0.18
Nodes (19): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+11 more)

### Community 91 - "toast"
Cohesion: 0.24
Nodes (14): HistorySheet(), savedByLabel(), what(), IconButton, CopyField(), toast(), fmtAgo(), usePipelineVersions() (+6 more)

### Community 93 - "getSetting"
Cohesion: 0.19
Nodes (14): getSetting(), Env, getSecret(), K, routineCredentials(), credentials(), FireResult, ROUTINE_FIRES_PER_HOUR (+6 more)

### Community 94 - "SkLines"
Cohesion: 0.27
Nodes (12): SettingGroup(), EmptyState(), SkLines(), UsageMeter(), useProjects(), fmtBytes(), fmtCount(), KEY (+4 more)

### Community 95 - "api/test/pipeline.test.ts"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 96 - "legs.test.ts"
Cohesion: 0.29
Nodes (6): agent(), Json, judge, savePipeline(), writeDraft(), Who can call what

### Community 97 - "RunLog.tsx"
Cohesion: 0.18
Nodes (18): RetryRun(), Leg, RunLegs, STATE, Drawer(), Frame(), FullView(), OverlayProps (+10 more)

### Community 98 - "WorkspaceSection.tsx"
Cohesion: 0.67
Nodes (5): tzCity(), clock(), WorkspaceForm(), WorkspaceSection(), zoneOptions()

### Community 99 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 100 - "planText"
Cohesion: 0.67
Nodes (4): planText(), runSkillIds(), skillLine(), stepSkillIds()

### Community 101 - "weekly.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 610 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `api/test/pipeline.test.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `pipelineProblems()` connect `shared/test/pipeline.test.ts` to `stepTools`, `planText`, `PipelineEditor.tsx`, `routes/api.ts`, `Pipelines`, `access.ts`, `src/skills.ts`, `pipeline.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07822410147991543 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `setup.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09982174688057041 - nodes in this community are weakly interconnected._