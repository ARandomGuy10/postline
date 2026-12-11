# Graph Report - postline  (2026-12-11)

## Corpus Check
- 217 files · ~218,627 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1623 nodes · 4583 edges · 82 communities (69 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ddd90bf7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Scheduler
- Settings.tsx
- call
- web/package.json
- tools.ts
- shared/src/index.ts
- PipelineEditor.tsx
- Review.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- Calendar.tsx
- Postline features
- package.json
- ref_vitest
- access.ts
- runs.ts
- stages.ts
- lib/media.ts
- RunLog.tsx
- stages.ts
- pipeline-run.ts
- routes/api.ts
- model.ts
- outbox.ts
- postline-runner.mjs
- ProjectSettings.tsx
- ref_cloudflare_workers
- pipeline.ts
- lib/api.ts
- ai-engine.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- routine-client.ts
- runner-offline.test.ts
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- RunStage.tsx
- Button
- web/tsconfig.json
- Backlog
- media.test.ts
- 7. Optional extras
- guard.mjs
- api/tsconfig.json
- Postline runner
- How Postline is sold
- shared/tsconfig.json
- views.ts
- Ponytail
- agent.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- cron.ts
- Studio.tsx
- log
- api/src/index.ts
- Credits
- call
- runner-offline.test.ts
- Postline
- views.ts
- oauth.test.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 82 edges
2. `Button` - 69 edges
3. `ApiError` - 58 edges
4. `react` - 51 edges
5. `toast()` - 36 edges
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
- `UI rules (check every screen before showing it)` --references--> `FoldRow()`  [INFERRED]
  CLAUDE.md → apps/web/src/components/ui/Misc.tsx

## Import Cycles
- None detected.

## Communities (82 total, 13 thin omitted)

### Community 0 - "Scheduler"
Cohesion: 0.08
Nodes (25): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+17 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (46): themeItems(), AngleDial(), snap(), SettingGroup(), UsageMeter(), Accent, ACCENTS, angleVars() (+38 more)

### Community 2 - "call"
Cohesion: 0.27
Nodes (9): call(), addNote(), json(), list(), Note, at, post(), post() (+1 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (39): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+31 more)

### Community 4 - "tools.ts"
Cohesion: 0.15
Nodes (11): ProjectDraft, currency, Format, FORMATS, platformLimitsSchema, PLATFORMS, PROJECT_ACCENTS, ProjectAccent (+3 more)

### Community 5 - "shared/src/index.ts"
Cohesion: 0.23
Nodes (8): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, DEFAULT_PIPELINE

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (40): fixed(), stepName(), BriefEditor(), DAY, HandoffField(), HOOKS, HOURS, ICON (+32 more)

### Community 7 - "Review.tsx"
Cohesion: 0.15
Nodes (28): ProgressBar(), LIMITS, PlatformPreview(), postText(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+20 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.12
Nodes (30): NAV, Overlays(), ProjectSwitcher(), Shell(), NamePicker(), StepTools(), TOOL_ICON, ButtonProps (+22 more)

### Community 10 - "config.ts"
Cohesion: 0.17
Nodes (20): deleteSetting(), getSetting(), settingsFor(), AI_ENGINES, AiEngine, envRoutine(), getSecret(), PublicConfig (+12 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (27): AGENT_TOKEN_PREFIX, createAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest() (+19 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (31): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+23 more)

### Community 13 - "setup.ts"
Cohesion: 0.07
Nodes (40): freshNotes(), accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject() (+32 more)

### Community 14 - "Calendar.tsx"
Cohesion: 0.16
Nodes (29): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+21 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.15
Nodes (8): publicSettings(), putSetting(), SettingRow, NWT, seedPost(), WS, configured, seedOtherWorkspace()

### Community 18 - "access.ts"
Cohesion: 0.17
Nodes (17): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+9 more)

### Community 19 - "runs.ts"
Cohesion: 0.10
Nodes (31): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects() (+23 more)

### Community 20 - "stages.ts"
Cohesion: 0.21
Nodes (10): ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages(), PRE_SCHEDULER, ROUTINE_STAGES, STAGES, Transition (+2 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.09
Nodes (50): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+42 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.13
Nodes (23): RetryRun(), ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal() (+15 more)

### Community 23 - "stages.ts"
Cohesion: 0.12
Nodes (23): approvedNeedingMedia(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow (+15 more)

### Community 24 - "pipeline-run.ts"
Cohesion: 0.18
Nodes (15): checksFor(), guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME, postChecks, RuleCheckResult, defaultProjectRules() (+7 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 26 - "model.ts"
Cohesion: 0.36
Nodes (8): insertStep(), moveStep(), newId(), orderOk(), defaultConfig(), step, STEP_INFO, StepType

### Community 27 - "outbox.ts"
Cohesion: 0.06
Nodes (66): AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label(), Row() (+58 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "ProjectSettings.tsx"
Cohesion: 0.18
Nodes (18): ProjectSettings(), Section(), SECTIONS, AccountsEditor(), lines(), ProjectForm(), Field(), TextAreaProps (+10 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (41): BELOW, BRIEF_FROM_SETTINGS, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue() (+33 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.13
Nodes (25): AgentIsland(), SHORT, WHAT, AgentLine(), AgentNode, PipelineSwitcher(), whenText(), tabPanelProps() (+17 more)

### Community 33 - "ai-engine.ts"
Cohesion: 0.23
Nodes (16): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun() (+8 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "routine-client.ts"
Cohesion: 0.09
Nodes (17): ownerOnly(), RunRow, scheduled(), RoutineKind, credentials(), FireResult, RoutineClient, Changelog (+9 more)

### Community 38 - "runner-offline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Pieces, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.20
Nodes (10): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+2 more)

### Community 43 - "server.ts"
Cohesion: 0.12
Nodes (23): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+15 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 46 - "RunStage.tsx"
Cohesion: 0.05
Nodes (63): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+55 more)

### Community 47 - "Button"
Cohesion: 0.18
Nodes (30): Composer(), FILTERS, NoteRow(), NotesPanel(), AddSkillSheet(), SkillRow(), SkillSheet(), StepSkills() (+22 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.15
Nodes (9): MediaStore, Media storage, AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility (+1 more)

### Community 50 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

### Community 51 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "How Postline is sold"
Cohesion: 0.25
Nodes (7): runs(), Data, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "views.ts"
Cohesion: 0.08
Nodes (26): runnerQueue, AppEnv, DEFAULT_WORKSPACE, Env, app, aiReady(), fallbackReady(), schedulerReady() (+18 more)

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "agent.ts"
Cohesion: 0.11
Nodes (39): markNotesUsed(), createPost(), editPost(), getPost(), setScore(), transition(), agentContext(), projectBy() (+31 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "cron.ts"
Cohesion: 0.12
Nodes (19): listPostMedia(), addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+11 more)

### Community 74 - "Studio.tsx"
Cohesion: 0.16
Nodes (18): Coverage(), dayNum(), platformName(), PLATFORMS, accentVar(), PAGE_SIZES, ProjectDot(), SectionLabel() (+10 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 77 - "api/src/index.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "call"
Cohesion: 0.22
Nodes (7): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), Pipeline

### Community 80 - "runner-offline.test.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 82 - "views.ts"
Cohesion: 0.13
Nodes (16): fetchSkillText(), STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), rawSkillUrl() (+8 more)

### Community 83 - "oauth.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 549 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Postline features` connect `Postline features` to `README.md`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Scheduler` be split into smaller, more focused modules?**
  _Cohesion score 0.0786308973172988 - nodes in this community are weakly interconnected._
- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06901960784313725 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.04878048780487805 - nodes in this community are weakly interconnected._