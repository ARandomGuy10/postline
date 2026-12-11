# Graph Report - postline  (2026-12-11)

## Corpus Check
- 229 files · ~241,749 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 51 file(s) not represented in the graph (top: .css 46, .example 2, .jsonc 2)

## Summary
- 1730 nodes · 4975 edges · 88 communities (73 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 67 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `00d2c92c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- server.ts
- web/package.json
- db/skills.ts
- pipeline-run.ts
- Button
- ProjectSettings.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- Driving Postline from your own agent (MCP)
- api/package.json
- routes/api.ts
- Shell.tsx
- Postline features
- package.json
- ref_vitest
- 2026-12-04
- cron.ts
- posts.ts
- lib/media.ts
- RunLog.tsx
- RunStage.tsx
- checks.ts
- PipelineSwitcher.tsx
- api/test/pipeline.test.ts
- lib/api.ts
- postline-runner.mjs
- Button
- ref_cloudflare_workers
- pipeline.ts
- tools.ts
- Studio.tsx
- Setting up Postline
- shared/package.json
- compilerOptions
- Making Claude work your way
- rules.ts
- README.md
- Scheduler
- Architecture
- Pipelines
- shared/src/index.ts
- Commands
- Every day
- guard.mjs
- media.test.ts
- web/tsconfig.json
- log
- rules.ts
- pipelineWarnings
- deploy-live.mjs
- api/tsconfig.json
- stages.ts
- media.test.ts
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
- api/test/skills.test.ts
- coverage.ts
- src/skills.ts
- manual-posts.test.ts
- Making it yours
- slop.ts
- check-css.mjs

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

## Communities (88 total, 15 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.18
Nodes (11): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+3 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.06
Nodes (49): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+41 more)

### Community 2 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (37): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+29 more)

### Community 4 - "db/skills.ts"
Cohesion: 0.18
Nodes (16): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), skillLookup() (+8 more)

### Community 5 - "pipeline-run.ts"
Cohesion: 0.15
Nodes (23): Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun(), firstOn() (+15 more)

### Community 6 - "Button"
Cohesion: 0.11
Nodes (33): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+25 more)

### Community 7 - "ProjectSettings.tsx"
Cohesion: 0.18
Nodes (24): LIMITS, PlatformPreview(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, useEditPost() (+16 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.13
Nodes (27): NoteRow(), ButtonProps, IconButtonProps, Icon(), IconName, ICONS, IconLink(), clearAnchor() (+19 more)

### Community 10 - "config.ts"
Cohesion: 0.09
Nodes (31): getSetting(), settingsFor(), Env, AiEngine, aiEngineOf(), DEFAULT_QUEUE_LIMIT, envRoutine(), getSecret() (+23 more)

### Community 11 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "routes/api.ts"
Cohesion: 0.08
Nodes (34): accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+26 more)

### Community 14 - "Shell.tsx"
Cohesion: 0.10
Nodes (42): AgentIsland(), SHORT, WHAT, CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime() (+34 more)

### Community 15 - "Postline features"
Cohesion: 0.13
Nodes (15): Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Images and video, Postline features, Results (+7 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.18
Nodes (5): MAX_RUN_EVENTS, NWT, at, post(), configured

### Community 18 - "2026-12-04"
Cohesion: 0.09
Nodes (29): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+21 more)

### Community 19 - "cron.ts"
Cohesion: 0.07
Nodes (46): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+38 more)

### Community 20 - "posts.ts"
Cohesion: 0.11
Nodes (25): insertMetrics(), postsDueForMetrics(), approvedNeedingMedia(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit (+17 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.18
Nodes (19): RetryRun(), ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal() (+11 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.05
Nodes (63): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+55 more)

### Community 24 - "checks.ts"
Cohesion: 0.28
Nodes (10): checksFor(), guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME, postChecks, RuleCheckResult, slopCheck() (+2 more)

### Community 25 - "PipelineSwitcher.tsx"
Cohesion: 0.14
Nodes (15): DAY, Start, useCreatePipeline(), isDue(), localSlot(), NEEDS_WEB, newPipelineId(), nextRun() (+7 more)

### Community 26 - "api/test/pipeline.test.ts"
Cohesion: 0.18
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+2 more)

### Community 27 - "lib/api.ts"
Cohesion: 0.05
Nodes (78): AccountsEditor(), AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines() (+70 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "Button"
Cohesion: 0.09
Nodes (61): Composer(), FILTERS, NotesPanel(), BriefEditor(), HandoffField(), NotesStepBody(), Shared(), StepPanel() (+53 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (29): TOOL_ICON, WorkspaceConfig, BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS (+21 more)

### Community 32 - "tools.ts"
Cohesion: 0.18
Nodes (9): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, FORMATS (+1 more)

### Community 33 - "Studio.tsx"
Cohesion: 0.11
Nodes (35): metricsReport(), MetricsList(), ResultRow(), Coverage(), dayNum(), platformName(), PLATFORMS, EmptyState() (+27 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Making Claude work your way, Skills, Slop check, Start a run by hand, Step tools, Studio: Live, Studio: Notes (+3 more)

### Community 38 - "rules.ts"
Cohesion: 0.22
Nodes (8): currency, defaultProjectRules(), Format, platformLimitsSchema, PLATFORMS, ProjectAccent, projectRulesSchema, shortText

### Community 40 - "Scheduler"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 41 - "Architecture"
Cohesion: 0.09
Nodes (18): MediaStore, runs(), A research run, end to end, Architecture, Data, MCP server, Media storage, Pieces (+10 more)

### Community 42 - "Pipelines"
Cohesion: 0.13
Nodes (15): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+7 more)

### Community 43 - "shared/src/index.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "Every day"
Cohesion: 0.25
Nodes (8): Board, Calendar, Every day, Project switcher, Review, Search, The post drawer, Today

### Community 47 - "media.test.ts"
Cohesion: 0.24
Nodes (8): asRoutine(), call(), addNote(), json(), list(), Note, post(), setupState()

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 50 - "rules.ts"
Cohesion: 0.08
Nodes (31): AGENT_TOKEN_PREFIX, AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), addNote(), approveRequest() (+23 more)

### Community 51 - "pipelineWarnings"
Cohesion: 0.13
Nodes (13): bufferMetrics(), 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint (+5 more)

### Community 52 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "stages.ts"
Cohesion: 0.17
Nodes (19): AgentLine(), AgentNode, PipelineSwitcher(), whenText(), tabPanelProps(), fmtAgo(), useStudio(), Actions (+11 more)

### Community 55 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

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
Cohesion: 0.08
Nodes (57): addLearnings(), resultsTable(), weekOf(), markNotesUsed(), createPost(), editPost(), getPost(), setScore() (+49 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.18
Nodes (10): publicSettings(), putSetting(), SettingRow, Complete, seedPost(), WS, local, postedWithNumbers() (+2 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "api/test/pipeline.test.ts"
Cohesion: 0.10
Nodes (22): listPostMedia(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+14 more)

### Community 74 - "Every day"
Cohesion: 0.17
Nodes (12): COLS, latestMetrics(), metricsForPost(), MetricsQuery, MetricsReportRow, MetricsRow, MetricsCapture, MetricsRow (+4 more)

### Community 75 - "log"
Cohesion: 0.17
Nodes (9): Scheduler, Scheduler adapters, AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility (+1 more)

### Community 77 - "compilePlan"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "api/test/skills.test.ts"
Cohesion: 0.47
Nodes (4): add(), json(), savePipeline(), SkillOut

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 82 - "src/skills.ts"
Cohesion: 0.15
Nodes (13): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX, SKILL_DESC_MAX (+5 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "Making it yours"
Cohesion: 0.40
Nodes (5): Appearance, Keyboard, Making it yours, Phone, Projects

### Community 85 - "slop.ts"
Cohesion: 0.50
Nodes (4): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES

### Community 86 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 576 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `score()` connect `Pipelines` to `check-css.mjs`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06464646464646465 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.10952380952380952 - nodes in this community are weakly interconnected._
- **Should `0001_init.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.06887755102040816 - nodes in this community are weakly interconnected._