# Graph Report - postline  (2026-12-12)

## Corpus Check
- 237 files · ~255,489 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 52 file(s) not represented in the graph (top: .css 47, .example 2, .jsonc 2)

## Summary
- 1816 nodes · 5292 edges · 87 communities (73 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 72 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `64d773f7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- server.ts
- Settings.tsx
- rules.ts
- web/package.json
- lib/api.ts
- ai-engine.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- ui/index.ts
- shared/test/pipeline.test.ts
- rules.ts
- api/package.json
- setup.ts
- Review.tsx
- Postline features
- package.json
- runs.ts
- access.ts
- cron.ts
- outbox.ts
- lib/media.ts
- posts.ts
- outbox.ts
- db/skills.ts
- PipelineSwitcher.tsx
- shared/src/index.ts
- Button
- postline-runner.mjs
- Studio.tsx
- ApiError
- pipeline.ts
- agent.ts
- api/src/index.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- StepSkills.tsx
- isClaudeStep
- README.md
- views.ts
- Architecture
- Pipelines
- runClaude
- Commands
- Changelog
- guard.mjs
- call
- web/tsconfig.json
- 7. Optional extras
- routes/oauth.ts
- stepTools
- deploy-live.mjs
- api/tsconfig.json
- format.ts
- pipelineWarnings
- Postline runner
- schedulerFor
- shared/tsconfig.json
- Postline
- Ponytail
- ApiError
- legs.test.ts
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- db/metrics.ts
- Backlog
- oauth.test.ts
- Credits
- coverage.ts
- ref_vitest
- src/skills.ts
- manual-posts.test.ts
- Pipeline
- check-css.mjs
- pipeline-run.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 86 edges
2. `Button` - 73 edges
3. `ApiError` - 62 edges
4. `react` - 55 edges
5. `toast()` - 39 edges
6. `PipelineEditor()` - 38 edges
7. `call()` - 37 edges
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

## Communities (87 total, 14 thin omitted)

### Community 0 - "server.ts"
Cohesion: 0.10
Nodes (25): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+17 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (46): themeItems(), AngleDial(), snap(), SettingGroup(), UsageMeter(), Accent, ACCENTS, angleVars() (+38 more)

### Community 2 - "rules.ts"
Cohesion: 0.10
Nodes (25): checksFor(), currenciesIn(), guardrailCheck(), MEDIA_FORMATS, PLATFORM_NAME, postChecks, RuleCheckResult, SYMBOLS (+17 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (37): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+29 more)

### Community 4 - "lib/api.ts"
Cohesion: 0.08
Nodes (35): factLines(), ProjectSettings(), Section(), SECTIONS, SendBackSheet(), lines(), ProjectDraft, ProjectForm() (+27 more)

### Community 5 - "ai-engine.ts"
Cohesion: 0.12
Nodes (27): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+19 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.09
Nodes (56): fixed(), stepName(), BriefEditor(), DAY, HandoffField(), HOOKS, HOURS, ICON (+48 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.08
Nodes (39): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+31 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.09
Nodes (45): RetryRun(), ICON, RunPanel(), ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles() (+37 more)

### Community 10 - "shared/test/pipeline.test.ts"
Cohesion: 0.19
Nodes (12): defaultStepBrief(), isDue(), localSlot(), NEEDS_WEB, newPipelineId(), nextRun(), pipelineSchema, pipelineSetSchema (+4 more)

### Community 11 - "rules.ts"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.11
Nodes (29): listAgentTokens(), accountExists(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+21 more)

### Community 14 - "Review.tsx"
Cohesion: 0.06
Nodes (75): AgentIsland(), SHORT, WHAT, CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime() (+67 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "runs.ts"
Cohesion: 0.10
Nodes (39): activeRunOf(), addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts() (+31 more)

### Community 18 - "access.ts"
Cohesion: 0.20
Nodes (15): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+7 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (31): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+23 more)

### Community 20 - "outbox.ts"
Cohesion: 0.09
Nodes (37): deleteSetting(), getSetting(), publicSettings(), SettingRow, settingsFor(), Env, AI_ENGINES, AiEngine (+29 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (57): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+49 more)

### Community 22 - "posts.ts"
Cohesion: 0.11
Nodes (22): EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow, Sendable (+14 more)

### Community 23 - "outbox.ts"
Cohesion: 0.14
Nodes (17): insertMetrics(), postsInScheduler(), scheduledPerChannel(), sendablePosts(), setSendError(), workspacesWith(), queueLimitFor(), METRICS_PER_HOUR (+9 more)

### Community 24 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 25 - "PipelineSwitcher.tsx"
Cohesion: 0.21
Nodes (10): daysCovered(), covered(), local, NOW, off, reels, text, Shipped recently (+2 more)

### Community 26 - "shared/src/index.ts"
Cohesion: 0.14
Nodes (12): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+4 more)

### Community 27 - "Button"
Cohesion: 0.09
Nodes (52): AccountsEditor(), AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines() (+44 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): BUILTIN, findSkills(), headers, here, installGuard(), log(), mcpList(), okName() (+9 more)

### Community 29 - "Studio.tsx"
Cohesion: 0.10
Nodes (37): AgentLine(), AgentNode, Composer(), FILTERS, NotesPanel(), IconButton, CopyField(), EmptyState() (+29 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (26): TOOL_ICON, BELOW, BRIEF_FROM_SETTINGS, CODE_MODE_TYPES, FRESH, HOOKS, JUDGE_TYPES, legacySchema (+18 more)

### Community 32 - "agent.ts"
Cohesion: 0.16
Nodes (13): accountInProject(), listProjects(), parse(), plain(), plainText(), AGENT_POST_FIELDS, hits, learningsBody (+5 more)

### Community 33 - "api/src/index.ts"
Cohesion: 0.17
Nodes (10): app, agent, api, oauth, oauthApi, setup, views, Cloudflare (+2 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "StepSkills.tsx"
Cohesion: 0.05
Nodes (63): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+55 more)

### Community 38 - "isClaudeStep"
Cohesion: 0.24
Nodes (12): compilePlan(), hasLegs(), isClaudeStep(), isCodeCheck(), legProblems(), LegStep, pipelineSegments(), planText() (+4 more)

### Community 40 - "views.ts"
Cohesion: 0.20
Nodes (7): approvedNeedingMedia(), aiReady(), schedulerReady(), Acc, HORIZON_DAYS, ProjectRow, projectsFor()

### Community 41 - "Architecture"
Cohesion: 0.12
Nodes (14): runs(), A research run, end to end, Architecture, Data, MCP server, Pieces, Scheduler adapters, The big picture (+6 more)

### Community 42 - "Pipelines"
Cohesion: 0.17
Nodes (12): API, Pipelines, Rules Postline enforces, Sessions and checks in Postline ("Make and judge"), Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "runClaude"
Cohesion: 0.33
Nodes (7): API, claudeArgs(), clip(), mcpName(), redact(), runClaude(), toEvents()

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "Changelog"
Cohesion: 0.40
Nodes (4): Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard, Milestone 3: routine API (2026-12-04)

### Community 47 - "call"
Cohesion: 0.23
Nodes (11): call(), addNote(), json(), list(), Note, post(), setupState(), add() (+3 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 50 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (29): AGENT_TOKEN_PREFIX, agentTokenFor(), AgentTokenRow, createAgentToken(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients() (+21 more)

### Community 51 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 52 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "format.ts"
Cohesion: 0.17
Nodes (17): HistorySheet(), savedByLabel(), what(), compact, day, displayTz(), fmtAgo(), makeDay() (+9 more)

### Community 55 - "pipelineWarnings"
Cohesion: 0.50
Nodes (4): 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Scheduler adapters (`apps/api/src/scheduler/`), pipelineWarnings()

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "schedulerFor"
Cohesion: 0.25
Nodes (6): ownerOnly(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it)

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
Cohesion: 0.14
Nodes (24): createPost(), getPost(), setScore(), transition(), rescoreWithEngine(), ApiError, notFound(), unschedule() (+16 more)

### Community 62 - "legs.test.ts"
Cohesion: 0.12
Nodes (11): putSetting(), Complete, local, postedWithNumbers(), SAT_9, agent(), Json, judge (+3 more)

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.09
Nodes (27): addNote(), deleteNote(), getNote(), listNotes(), markNotesUsed(), NoteRow, notesForPost(), NoteStatus (+19 more)

### Community 74 - "db/metrics.ts"
Cohesion: 0.09
Nodes (21): bufferMetrics(), BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), postizBase() (+13 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "ref_vitest"
Cohesion: 0.13
Nodes (11): asRoutine(), NWT, seedPost(), WS, MediaJson, PNG, usage(), at (+3 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "Pipeline"
Cohesion: 0.13
Nodes (21): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), insertStep(), moveStep(), newId(), orderOk() (+13 more)

### Community 86 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 88 - "pipeline-run.ts"
Cohesion: 0.22
Nodes (17): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), describe() (+9 more)

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 595 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `shared/src/index.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10098522167487685 - nodes in this community are weakly interconnected._
- **Why does `pipelineProblems()` connect `pipeline-run.ts` to `PipelineEditor.tsx`, `isClaudeStep`, `views.ts`, `routes/api.ts`, `Pipelines`, `shared/test/pipeline.test.ts`, `src/skills.ts`, `stepTools`, `pipeline.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06901960784313725 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ui/index.ts` to `Settings.tsx`, `web/package.json`, `lib/api.ts`, `StepSkills.tsx`, `PipelineEditor.tsx`, `PostDrawer.tsx`, `Review.tsx`, `format.ts`, `Button`, `Studio.tsx`, `pipeline.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `rules.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10080645161290322 - nodes in this community are weakly interconnected._