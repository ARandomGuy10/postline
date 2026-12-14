# Graph Report - postline  (2026-12-14)

## Corpus Check
- 265 files · ~301,022 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 61 file(s) not represented in the graph (top: .css 56, .example 2, .jsonc 2)

## Summary
- 1993 nodes · 5928 edges · 97 communities (79 shown, 18 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `32971b87`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lib/api.ts
- Settings.tsx
- src/capture.ts
- web/package.json
- queries.ts
- main.tsx
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- server.ts
- setup.ts
- Driving Postline from your own agent (MCP)
- api/package.json
- ui/index.ts
- Make.tsx
- Postline features
- package.json
- agent.ts
- views.ts
- cron.ts
- runView.ts
- lib/media.ts
- Learn.tsx
- RunStage.tsx
- posts.ts
- StepSkills.tsx
- Calendar.tsx
- MediaStore
- postline-runner.mjs
- usage.ts
- PipelineSwitcher.tsx
- pipeline.ts
- PlatformPreview.tsx
- runner-offline.test.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- sphere.ts
- PartsPicker.tsx
- README.md
- secrets.ts
- Architecture
- Pipelines
- Changelog
- Commands
- manual-posts.test.ts
- guard.mjs
- Engine
- web/tsconfig.json
- 7. Optional extras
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
- tools.ts
- ref_vitest
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- runClaude
- Backlog
- ApiError
- oauth.test.ts
- Credits
- runs.ts
- coverage.ts
- checks.ts
- src/skills.ts
- apply-migrations.ts
- src/pipeline-history.ts
- scheduler/index.ts
- check-css.mjs
- db/metrics.ts
- toast
- Hard rules
- shared/src/index.ts
- RunLog.tsx
- format.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 104 edges
2. `Button` - 80 edges
3. `ApiError` - 63 edges
4. `react` - 58 edges
5. `PipelineEditor()` - 45 edges
6. `toast()` - 45 edges
7. `call()` - 43 edges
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

## Communities (97 total, 18 thin omitted)

### Community 0 - "lib/api.ts"
Cohesion: 0.07
Nodes (38): label(), Row(), lines(), ProjectDraft, ProjectForm(), PlatformPreviewProps, Select(), TagInput() (+30 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (45): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+37 more)

### Community 2 - "src/capture.ts"
Cohesion: 0.10
Nodes (23): NewNote, NoteRow, CAPTURE_HOME, CaptureRedirect(), CaptureInput, Note, Ctor(), Recognition (+15 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (40): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+32 more)

### Community 4 - "queries.ts"
Cohesion: 0.16
Nodes (27): SHORT, WHAT, NotesPanel(), FORMAT_ICON, PostCard(), SearchBox(), EmptyState(), Pager() (+19 more)

### Community 5 - "main.tsx"
Cohesion: 0.16
Nodes (10): Toaster(), MOVED, NAV, NavItem, newPath(), Part, go(), queryClient (+2 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (41): HistorySheet(), savedByLabel(), what(), fixed(), insertStep(), moveStep(), newId(), orderOk() (+33 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.18
Nodes (25): RequestChangesSheet(), ProgressBar(), LIMITS, NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), ScriptPreview() (+17 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (43): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+35 more)

### Community 9 - "server.ts"
Cohesion: 0.18
Nodes (16): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+8 more)

### Community 10 - "setup.ts"
Cohesion: 0.08
Nodes (41): deleteSetting(), getSetting(), putSetting(), SettingRow, settingsFor(), completeSetup(), getWorkspace(), renameWorkspace() (+33 more)

### Community 11 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.17
Nodes (12): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+4 more)

### Community 12 - "api/package.json"
Cohesion: 0.07
Nodes (29): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+21 more)

### Community 13 - "ui/index.ts"
Cohesion: 0.11
Nodes (37): AgentIsland(), CaptureForm(), CaptureSheet(), useCapture(), CaptureButton(), Overlays(), ProjectSwitcher(), Shell() (+29 more)

### Community 14 - "Make.tsx"
Cohesion: 0.11
Nodes (29): AgentLine(), AgentNode, enrichmentOf(), FILTERS, fmtCount(), LinkFacts(), linkTitle(), NoteRow() (+21 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (42): Add a post you wrote, Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day, Getting started (+34 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "agent.ts"
Cohesion: 0.10
Nodes (21): getMedia(), claimLocalRun(), removeMediaById(), addUsage(), parse(), plain(), plainText(), AGENT_POST_FIELDS (+13 more)

### Community 18 - "views.ts"
Cohesion: 0.07
Nodes (39): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+31 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (35): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+27 more)

### Community 20 - "runView.ts"
Cohesion: 0.12
Nodes (23): ICON, RunPanel(), RunEvent, RunPost, fmtTime(), buildRail(), classify(), clip() (+15 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (52): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+44 more)

### Community 22 - "Learn.tsx"
Cohesion: 0.16
Nodes (23): ResultRow(), Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot(), SectionLabel(), StatTile() (+15 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.14
Nodes (27): clamp(), Frame, Geo, Pointer, stageGeo(), hex(), mix(), Pal (+19 more)

### Community 24 - "posts.ts"
Cohesion: 0.08
Nodes (38): insertMetrics(), postsDueForMetrics(), EDIT_COLUMNS, NewPost, PostEdit, PostListQuery, PostRow, postsInScheduler() (+30 more)

### Community 25 - "StepSkills.tsx"
Cohesion: 0.13
Nodes (25): BriefEditor(), HandoffField(), NotesStepBody(), Shared(), StepPanel(), AddSkillSheet(), skillNames(), SkillRow() (+17 more)

### Community 26 - "Calendar.tsx"
Cohesion: 0.25
Nodes (14): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+6 more)

### Community 27 - "MediaStore"
Cohesion: 0.15
Nodes (9): MediaStore, runs(), Data, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted) (+1 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.15
Nodes (18): BUILTIN, ENRICH_TOOLSET, findSkills(), headers, here, installGuard(), log(), mcpList() (+10 more)

### Community 29 - "usage.ts"
Cohesion: 0.40
Nodes (8): RunCost(), count, fmtTokens(), readRunUsage(), runCostLine(), runMinutes(), runUsageSchema, totalTokens()

### Community 30 - "PipelineSwitcher.tsx"
Cohesion: 0.12
Nodes (25): TriggerPanel(), DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), makesText(), OUTPUT_ICON (+17 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (60): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), toScheduler() (+52 more)

### Community 32 - "PlatformPreview.tsx"
Cohesion: 0.20
Nodes (17): ACTION_ICON, Actions(), Avatar(), Ctx, FOLD, foldText(), Instagram(), LinkedIn() (+9 more)

### Community 33 - "runner-offline.test.ts"
Cohesion: 0.22
Nodes (7): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine, What a recipe makes (`makes`)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "sphere.ts"
Cohesion: 0.27
Nodes (9): dot3(), DOTS, DR_DOT, nearDots(), OWNER, REGION, SRC_DOT, V3 (+1 more)

### Community 38 - "PartsPicker.tsx"
Cohesion: 0.39
Nodes (6): INFO, PartsPicker(), useParts(), useSetPart(), NAME, PartsSection()

### Community 40 - "secrets.ts"
Cohesion: 0.62
Nodes (6): aad(), aesKey(), b64decode(), b64encode(), decryptSetting(), encryptSetting()

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Pieces, Scheduler adapters, The big picture, The dashboard, The post lifecycle (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "Changelog"
Cohesion: 0.40
Nodes (4): Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard, Milestone 3: routine API (2026-12-04)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "7. Optional extras"
Cohesion: 0.33
Nodes (6): 7. Optional extras, Capture from your phone, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 50 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (25): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+17 more)

### Community 51 - "call"
Cohesion: 0.13
Nodes (20): asRoutine(), capture(), claim(), json(), Note, call(), savePipeline(), addNote() (+12 more)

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
Cohesion: 0.25
Nodes (7): Keep it running (optional, macOS), One-time setup, Postline runner, Reading captured links, Run it, The run log, What Claude can do

### Community 57 - "Button"
Cohesion: 0.11
Nodes (49): factLines(), ProjectSettings(), Section(), SECTIONS, AccountsEditor(), AiFields(), AiForm(), ENGINE_NAME (+41 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "tools.ts"
Cohesion: 0.11
Nodes (16): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, currency (+8 more)

### Community 62 - "ref_vitest"
Cohesion: 0.11
Nodes (16): MAX_RUN_EVENTS, publicSettings(), NWT, seedPost(), WS, local, postedWithNumbers(), SAT_9 (+8 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.05
Nodes (57): addNote(), claimEnrichment(), deleteNote(), freshNotes(), getNote(), listNotes(), markNotesUsed(), notePhoto() (+49 more)

### Community 74 - "runClaude"
Cohesion: 0.25
Nodes (11): API, claudeArgs(), cleanEnrichment(), clip(), enrich(), mcpName(), parseEnrichment(), redact() (+3 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "ApiError"
Cohesion: 0.08
Nodes (49): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+41 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "runs.ts"
Cohesion: 0.09
Nodes (46): activeRunOf(), addRunEvents(), createScheduledRun(), getRun(), logSkippedRun(), logSkippedWeekly(), RunEvent, RunEventType (+38 more)

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "checks.ts"
Cohesion: 0.15
Nodes (19): checksFor(), Tools, currenciesIn(), guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME, postChecks (+11 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.08
Nodes (30): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+22 more)

### Community 84 - "src/pipeline-history.ts"
Cohesion: 0.31
Nodes (8): dayList(), PIPELINE_HISTORY_MAX, PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), STEP_INFO, WEEKDAYS

### Community 85 - "scheduler/index.ts"
Cohesion: 0.10
Nodes (15): bufferMetrics(), BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare() (+7 more)

### Community 86 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 90 - "db/metrics.ts"
Cohesion: 0.08
Nodes (35): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, MetricsList() (+27 more)

### Community 91 - "toast"
Cohesion: 0.14
Nodes (23): Composer(), CopyField(), Segmented(), TextArea(), FoldRow(), UsageMeter(), toast(), useStartRun() (+15 more)

### Community 92 - "Hard rules"
Cohesion: 0.18
Nodes (9): ownerOnly(), agent(), writeDraft(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it) (+1 more)

### Community 95 - "shared/src/index.ts"
Cohesion: 0.15
Nodes (12): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+4 more)

### Community 97 - "RunLog.tsx"
Cohesion: 0.18
Nodes (18): RetryRun(), Leg, RunLegs, STATE, Drawer(), Frame(), FullView(), OverlayProps (+10 more)

### Community 98 - "format.ts"
Cohesion: 0.21
Nodes (13): SetupGate(), compact, day, makeDay(), makeTime(), setDisplayTz(), time, tzCity() (+5 more)

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 627 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `runner-offline.test.ts`, `shared/src/index.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07020408163265306 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ui/index.ts` to `lib/api.ts`, `Settings.tsx`, `src/capture.ts`, `web/package.json`, `queries.ts`, `main.tsx`, `PipelineEditor.tsx`, `PostDrawer.tsx`, `Make.tsx`, `runView.ts`, `Learn.tsx`, `RunStage.tsx`, `StepSkills.tsx`, `Calendar.tsx`, `PipelineSwitcher.tsx`, `PlatformPreview.tsx`, `Button`, `toast`, `RunLog.tsx`, `format.ts`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `src/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09852216748768473 - nodes in this community are weakly interconnected._