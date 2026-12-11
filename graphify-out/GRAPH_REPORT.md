# Graph Report - postline  (2026-12-11)

## Corpus Check
- 227 files · ~241,312 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 51 file(s) not represented in the graph (top: .css 46, .example 2, .jsonc 2)

## Summary
- 1728 nodes · 4964 edges · 87 communities (73 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 66 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e65c7669`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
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
- Board.tsx
- Postline features
- package.json
- ref_vitest
- api/src/index.ts
- cron.ts
- posts.ts
- lib/media.ts
- RunLog.tsx
- ProjectSettings.tsx
- rules.ts
- shared/src/index.ts
- format.ts
- Button
- postline-runner.mjs
- StepSkills.tsx
- ref_cloudflare_workers
- pipeline.ts
- pipeline-run.ts
- Results.tsx
- Setting up Postline
- shared/package.json
- compilerOptions
- Making Claude work your way
- react
- README.md
- stages.ts
- Architecture
- Pipelines
- server.ts
- Commands
- AiForm.tsx
- RunStage.tsx
- call
- web/tsconfig.json
- Shell.tsx
- db/skills.ts
- 2026-12-04
- Settings.tsx
- api/tsconfig.json
- Studio.tsx
- shared/src/index.ts
- Postline runner
- rules.ts
- shared/tsconfig.json
- shared/src/index.ts
- Ponytail
- ApiError
- learnings.test.ts
- create.md
- rescore.md
- session-start.sh
- BufferScheduler
- db/metrics.ts
- Scheduler
- PostizScheduler
- Postline
- Credits
- 7. Optional extras
- stepTools
- RoutineClient
- protectedResource
- create
- symbiote.ts
- weekly.md

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 84 edges
2. `Button` - 71 edges
3. `ApiError` - 58 edges
4. `react` - 55 edges
5. `toast()` - 39 edges
6. `PipelineEditor()` - 35 edges
7. `call()` - 34 edges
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
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts
- `UI rules (check every screen before showing it)` --references--> `FoldRow()`  [INFERRED]
  CLAUDE.md → apps/web/src/components/ui/Misc.tsx

## Import Cycles
- None detected.

## Communities (87 total, 14 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.17
Nodes (11): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+3 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.10
Nodes (29): themeItems(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance(), darkQuery(), DEFAULT_APPEARANCE (+21 more)

### Community 2 - "lib/api.ts"
Cohesion: 0.07
Nodes (29): PostListQuery, LIMITS, PlatformPreview(), postText(), Activity, AgentToken, AiEngine, ConnectRequest (+21 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "db/metrics.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 5 - "outbox.ts"
Cohesion: 0.14
Nodes (21): skillLookup(), aiEngineOf(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut() (+13 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.09
Nodes (47): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+39 more)

### Community 7 - "react"
Cohesion: 0.16
Nodes (25): NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), keys, useAccounts(), useEditPost(), usePost() (+17 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.13
Nodes (27): ButtonProps, IconButtonProps, Kbd(), AccentPicker(), MiniApp(), SceneTiles(), Swatch, Icon() (+19 more)

### Community 10 - "secrets.ts"
Cohesion: 0.13
Nodes (25): deleteSetting(), getSetting(), settingsFor(), AI_ENGINES, AiEngine, DEFAULT_QUEUE_LIMIT, envRoutine(), getSecret() (+17 more)

### Community 11 - "pipeline-run.ts"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.09
Nodes (34): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), accountPlatform(), AccountRow (+26 more)

### Community 14 - "Board.tsx"
Cohesion: 0.16
Nodes (22): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+14 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.14
Nodes (6): asRoutine(), NWT, seedPost(), postedWithNumbers(), configured, seedOtherWorkspace()

### Community 18 - "api/src/index.ts"
Cohesion: 0.10
Nodes (27): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+19 more)

### Community 19 - "cron.ts"
Cohesion: 0.08
Nodes (38): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+30 more)

### Community 20 - "posts.ts"
Cohesion: 0.12
Nodes (23): insertMetrics(), approvedNeedingMedia(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostRow (+15 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.17
Nodes (19): RetryRun(), ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal() (+11 more)

### Community 23 - "ProjectSettings.tsx"
Cohesion: 0.16
Nodes (20): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+12 more)

### Community 24 - "rules.ts"
Cohesion: 0.10
Nodes (26): checksFor(), ProjectDraft, guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME, postChecks, RuleCheckResult (+18 more)

### Community 25 - "shared/src/index.ts"
Cohesion: 0.17
Nodes (19): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+11 more)

### Community 26 - "format.ts"
Cohesion: 0.22
Nodes (14): metricsReport(), MetricsList(), compact, day, fmtCount(), makeDay(), makeTime(), setDisplayTz() (+6 more)

### Community 27 - "Button"
Cohesion: 0.13
Nodes (26): NotesStepBody(), Shared(), WorkspaceForm(), SetupGate(), Button, BrandMark(), Sk(), StepBars() (+18 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.07
Nodes (33): norm(), verdict(), API, BUILTIN, claudeArgs(), clip(), findSkills(), headers (+25 more)

### Community 29 - "StepSkills.tsx"
Cohesion: 0.15
Nodes (32): BriefEditor(), HandoffField(), StepPanel(), factLines(), ProjectSettings(), Section(), SECTIONS, AddSkillSheet() (+24 more)

### Community 30 - "ref_cloudflare_workers"
Cohesion: 0.25
Nodes (4): MAX_RUN_EVENTS, rules, at, post()

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (43): BELOW, compilePlan(), DEFAULT_PIPELINE, defaultStepBrief(), FRESH, HOOKS, isDue(), isTimeZone() (+35 more)

### Community 32 - "pipeline-run.ts"
Cohesion: 0.20
Nodes (22): Composer(), FILTERS, NoteRow(), NotesPanel(), IconButton, CopyField(), clearAnchor(), Menu() (+14 more)

### Community 33 - "Results.tsx"
Cohesion: 0.16
Nodes (23): ResultRow(), Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot(), SectionLabel(), StatTile() (+15 more)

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
Cohesion: 0.09
Nodes (24): ownerOnly(), addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts() (+16 more)

### Community 38 - "react"
Cohesion: 0.17
Nodes (16): ChannelMatcher(), label(), Row(), lines(), Select(), api, ApiError, PLATFORM_INFO (+8 more)

### Community 40 - "stages.ts"
Cohesion: 0.19
Nodes (12): TransitionInput, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages(), PRE_SCHEDULER, ROUTINE_STAGES (+4 more)

### Community 41 - "Architecture"
Cohesion: 0.09
Nodes (18): MediaStore, runs(), A research run, end to end, Architecture, Data, MCP server, Media storage, Pieces (+10 more)

### Community 42 - "Pipelines"
Cohesion: 0.16
Nodes (13): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+5 more)

### Community 43 - "server.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "AiForm.tsx"
Cohesion: 0.23
Nodes (19): AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), KEY_HELP (+11 more)

### Community 46 - "RunStage.tsx"
Cohesion: 0.15
Nodes (17): RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun(), host() (+9 more)

### Community 47 - "call"
Cohesion: 0.23
Nodes (11): call(), addNote(), json(), list(), Note, post(), setupState(), add() (+3 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Shell.tsx"
Cohesion: 0.24
Nodes (16): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), ActivityRun (+8 more)

### Community 50 - "db/skills.ts"
Cohesion: 0.05
Nodes (49): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+41 more)

### Community 51 - "2026-12-04"
Cohesion: 0.13
Nodes (13): bufferMetrics(), 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+5 more)

### Community 52 - "Settings.tsx"
Cohesion: 0.19
Nodes (15): AngleDial(), snap(), SettingGroup(), UsageMeter(), AppearanceTab(), LookPreview(), fmtBytes(), fmtCount() (+7 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Studio.tsx"
Cohesion: 0.19
Nodes (15): AgentLine(), AgentNode, whenText(), fmtAgo(), Actions, AgentView, describe(), LiveTab() (+7 more)

### Community 55 - "shared/src/index.ts"
Cohesion: 0.22
Nodes (6): asAgent(), rpc(), tool(), MediaJson, PNG, usage()

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "rules.ts"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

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
Nodes (56): addLearnings(), resultsTable(), weekOf(), markNotesUsed(), createPost(), editPost(), getPost(), setScore() (+48 more)

### Community 62 - "learnings.test.ts"
Cohesion: 0.20
Nodes (7): publicSettings(), putSetting(), SettingRow, Complete, WS, local, SAT_9

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "BufferScheduler"
Cohesion: 0.09
Nodes (25): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+17 more)

### Community 74 - "db/metrics.ts"
Cohesion: 0.18
Nodes (13): COLS, latestMetrics(), metricsForPost(), MetricsQuery, MetricsReportRow, MetricsRow, postsDueForMetrics(), MetricsCapture (+5 more)

### Community 75 - "Scheduler"
Cohesion: 0.17
Nodes (9): Scheduler, Scheduler adapters, AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility (+1 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 576 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `score()` connect `Pipelines` to `learnings.test.ts`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0967741935483871 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `postline-runner.mjs`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07459677419354839 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `outbox.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14492753623188406 - nodes in this community are weakly interconnected._