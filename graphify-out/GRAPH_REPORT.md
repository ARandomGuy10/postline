# Graph Report - postline  (2026-12-11)

## Corpus Check
- 226 files · ~234,858 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 51 file(s) not represented in the graph (top: .css 46, .example 2, .jsonc 2)

## Summary
- 1697 nodes · 4875 edges · 88 communities (74 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c8ba53fa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- call
- web/package.json
- db/skills.ts
- pipeline-run.ts
- Button
- ProjectSettings.tsx
- 0001_init.sql
- ui/index.ts
- secrets.ts
- Driving Postline from your own agent (MCP)
- api/package.json
- routes/api.ts
- queries.ts
- Postline features
- package.json
- ref_vitest
- 2026-12-04
- cron.ts
- posts.ts
- lib/media.ts
- RunLog.tsx
- RunStage.tsx
- server.ts
- Settings.tsx
- Button
- AiForm.tsx
- postline-runner.mjs
- PipelineEditor.tsx
- NotesPanel.tsx
- pipeline.ts
- toast
- Studio.tsx
- Setting up Postline
- shared/package.json
- compilerOptions
- agent.ts
- shared/src/index.ts
- README.md
- Scheduler
- Architecture
- Pipelines
- shared/src/index.ts
- Commands
- deploy-live.mjs
- Setup.tsx
- media.test.ts
- web/tsconfig.json
- db/metrics.ts
- rules.ts
- pipelineWarnings
- guard.mjs
- api/tsconfig.json
- stages.ts
- Making Claude work your way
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
- api/test/pipeline.test.ts
- Every day
- log
- media.test.ts
- compilePlan
- Credits
- shared/src/index.ts
- coverage.ts
- rules.ts
- src/skills.ts
- manual-posts.test.ts
- tools.ts
- Where posts go
- compilePlan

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
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts
- `UI rules (check every screen before showing it)` --references--> `FoldRow()`  [INFERRED]
  CLAUDE.md → apps/web/src/components/ui/Misc.tsx

## Import Cycles
- None detected.

## Communities (88 total, 14 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.14
Nodes (13): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+5 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (39): AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance(), darkQuery() (+31 more)

### Community 2 - "call"
Cohesion: 0.08
Nodes (26): ChannelMatcher(), label(), Row(), Activity, AgentToken, AiEngine, ApiError, ConnectRequest (+18 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 5 - "pipeline-run.ts"
Cohesion: 0.20
Nodes (18): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), describe() (+10 more)

### Community 6 - "Button"
Cohesion: 0.09
Nodes (59): fixed(), stepName(), BriefEditor(), DAY, HandoffField(), HOOKS, HOURS, ICON (+51 more)

### Community 7 - "ProjectSettings.tsx"
Cohesion: 0.19
Nodes (16): factLines(), ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft, ProjectForm(), Pager() (+8 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.12
Nodes (27): ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch, Switch(), TextAreaProps (+19 more)

### Community 10 - "secrets.ts"
Cohesion: 0.11
Nodes (28): deleteSetting(), getSetting(), settingsFor(), anthropicComplete(), completeFor(), AI_ENGINES, AiEngine, aiEngineOf() (+20 more)

### Community 11 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "routes/api.ts"
Cohesion: 0.06
Nodes (53): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+45 more)

### Community 14 - "queries.ts"
Cohesion: 0.05
Nodes (103): metricsReport(), AgentIsland(), SHORT, WHAT, CalendarGhost(), CalendarWeek(), Day(), dayFmt (+95 more)

### Community 15 - "Postline features"
Cohesion: 0.14
Nodes (14): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+6 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.15
Nodes (8): publicSettings(), putSetting(), SettingRow, NWT, seedPost(), WS, configured, seedOtherWorkspace()

### Community 18 - "2026-12-04"
Cohesion: 0.13
Nodes (12): actorFromClaims(), bufferMetrics(), env, 2026-12-04, 2026-12-11, Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+4 more)

### Community 19 - "cron.ts"
Cohesion: 0.08
Nodes (34): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), approvedNeedingMedia(), daysCovered() (+26 more)

### Community 20 - "posts.ts"
Cohesion: 0.07
Nodes (40): insertMetrics(), postsDueForMetrics(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery (+32 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (55): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+47 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.19
Nodes (17): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+9 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 24 - "server.ts"
Cohesion: 0.05
Nodes (49): checksFor(), apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS (+41 more)

### Community 25 - "Settings.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 26 - "Button"
Cohesion: 0.13
Nodes (25): AccountsEditor(), WorkspaceForm(), SetupGate(), Button, BrandMark(), Sk(), StepBars(), Toaster() (+17 more)

### Community 27 - "AiForm.tsx"
Cohesion: 0.16
Nodes (28): AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), KEY_HELP (+20 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "PipelineEditor.tsx"
Cohesion: 0.36
Nodes (8): insertStep(), moveStep(), newId(), orderOk(), defaultConfig(), step, STEP_INFO, StepType

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (34): BELOW, BRIEF_FROM_SETTINGS, defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue(), isTimeZone() (+26 more)

### Community 32 - "toast"
Cohesion: 0.17
Nodes (24): Composer(), FILTERS, NoteRow(), NotesPanel(), IconButton, SettingGroup(), CopyField(), clearAnchor() (+16 more)

### Community 33 - "Studio.tsx"
Cohesion: 0.19
Nodes (14): AgentLine(), AgentNode, tabPanelProps(), useStudio(), Actions, AgentView, LiveTab(), pipelineName() (+6 more)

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
Cohesion: 0.08
Nodes (29): addRunEvents(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns(), logSkippedRun() (+21 more)

### Community 38 - "shared/src/index.ts"
Cohesion: 0.23
Nodes (8): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, DEFAULT_PIPELINE

### Community 40 - "Scheduler"
Cohesion: 0.14
Nodes (9): Scheduler, Scheduler adapters, AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility (+1 more)

### Community 41 - "Architecture"
Cohesion: 0.09
Nodes (18): MediaStore, runs(), A research run, end to end, Architecture, Data, MCP server, Media storage, Pieces (+10 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (12): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "shared/src/index.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 46 - "Setup.tsx"
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 47 - "media.test.ts"
Cohesion: 0.27
Nodes (9): call(), addNote(), json(), list(), Note, at, post(), post() (+1 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "db/metrics.ts"
Cohesion: 0.19
Nodes (12): COLS, latestMetrics(), metricsForPost(), MetricsQuery, MetricsReportRow, MetricsRow, MetricsCapture, MetricsRow (+4 more)

### Community 50 - "rules.ts"
Cohesion: 0.07
Nodes (43): AccessClaims, AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+35 more)

### Community 51 - "pipelineWarnings"
Cohesion: 0.50
Nodes (4): 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Scheduler adapters (`apps/api/src/scheduler/`), pipelineWarnings()

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "stages.ts"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 55 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Making Claude work your way, Skills, Slop check, Start a run by hand, Step tools, Studio: Live, Studio: Notes (+3 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Hard rules"
Cohesion: 0.25
Nodes (6): ownerOnly(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it)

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
Cohesion: 0.09
Nodes (44): markNotesUsed(), createPost(), editPost(), getPost(), setScore(), transition(), agentContext(), projectBy() (+36 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "api/test/pipeline.test.ts"
Cohesion: 0.22
Nodes (7): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), Pipeline

### Community 74 - "Every day"
Cohesion: 0.25
Nodes (8): Board, Calendar, Every day, Project switcher, Review, Search, The post drawer, Today

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

### Community 77 - "compilePlan"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "shared/src/index.ts"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 82 - "src/skills.ts"
Cohesion: 0.13
Nodes (16): fetchSkillText(), STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), rawSkillUrl() (+8 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "tools.ts"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 85 - "Where posts go"
Cohesion: 0.40
Nodes (5): Images and video, Results, Scheduler outbox, Unschedule, Where posts go

### Community 86 - "compilePlan"
Cohesion: 0.67
Nodes (4): compilePlan(), runSkillIds(), skillLine(), stepSkillIds()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 560 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `hono` connect `routes/api.ts` to `api/package.json`, `rules.ts`, `cron.ts`, `server.ts`, `ApiError`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13763440860215054 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07973421926910298 - nodes in this community are weakly interconnected._
- **Should `call` be split into smaller, more focused modules?**
  _Cohesion score 0.08045977011494253 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._