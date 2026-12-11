# Graph Report - postline  (2026-12-11)

## Corpus Check
- 223 files · ~226,730 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 51 file(s) not represented in the graph (top: .css 46, .example 2, .jsonc 2)

## Summary
- 1675 nodes · 4762 edges · 85 communities (72 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d89c16bf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- buffer.ts
- Settings.tsx
- db/metrics.ts
- web/package.json
- sphere.ts
- RunStage.tsx
- PipelineEditor.tsx
- react
- 0001_init.sql
- src/skills.ts
- config.ts
- pipeline-run.ts
- api/package.json
- setup.ts
- pipeline-run.ts
- Postline features
- package.json
- ref_vitest
- access.ts
- cron.ts
- db/skills.ts
- lib/media.ts
- RunLog.tsx
- CLAUDE.md
- checks.ts
- routes/api.ts
- sphere.ts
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
- Engine
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- runView.ts
- Every day
- web/tsconfig.json
- MediaStore
- createSymbiote
- slop.ts
- guard.mjs
- api/tsconfig.json
- createSymbiote
- 2026-12-04
- Postline runner
- Scheduler
- shared/tsconfig.json
- shared/src/index.ts
- Ponytail
- ApiError
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- BufferScheduler
- shared/src/index.ts
- log
- MediaStore
- Postline
- Credits
- 7. Optional extras
- stepTools
- 7. Optional extras
- protectedResource
- stepTools

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 84 edges
2. `Button` - 69 edges
3. `ApiError` - 58 edges
4. `react` - 53 edges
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

## Communities (85 total, 13 thin omitted)

### Community 0 - "buffer.ts"
Cohesion: 0.07
Nodes (27): bufferMetrics(), BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare() (+19 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (40): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+32 more)

### Community 2 - "db/metrics.ts"
Cohesion: 0.18
Nodes (19): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, postsDueForMetrics() (+11 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 5 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (36): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+28 more)

### Community 7 - "react"
Cohesion: 0.18
Nodes (23): SkLines(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, usePost(), ParsedScore (+15 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "src/skills.ts"
Cohesion: 0.11
Nodes (30): ButtonProps, IconButtonProps, Kbd(), AccentPicker(), MiniApp(), SceneTiles(), Swatch, Switch() (+22 more)

### Community 10 - "config.ts"
Cohesion: 0.09
Nodes (37): insertMetrics(), postsInScheduler(), sendablePosts(), setSendError(), deleteSetting(), getSetting(), publicSettings(), SettingRow (+29 more)

### Community 11 - "pipeline-run.ts"
Cohesion: 0.23
Nodes (16): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun() (+8 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (28): accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+20 more)

### Community 14 - "pipeline-run.ts"
Cohesion: 0.30
Nodes (12): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+4 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (38): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+30 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.08
Nodes (28): putSetting(), asRoutine(), rules, call(), NWT, seedPost(), WS, asAgent() (+20 more)

### Community 18 - "access.ts"
Cohesion: 0.08
Nodes (35): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+27 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (31): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects() (+23 more)

### Community 20 - "db/skills.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (57): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+49 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.19
Nodes (18): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+10 more)

### Community 23 - "CLAUDE.md"
Cohesion: 0.18
Nodes (21): AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), KEY_HELP (+13 more)

### Community 24 - "checks.ts"
Cohesion: 0.17
Nodes (16): checksFor(), Account, guardrailCheck(), MEDIA_FORMATS, PLATFORM_NAME, postChecks, RuleCheckResult, defaultProjectRules() (+8 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 26 - "sphere.ts"
Cohesion: 0.21
Nodes (16): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), useOverlayParam() (+8 more)

### Community 27 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "Button"
Cohesion: 0.13
Nodes (36): ProjectSettings(), Section(), SECTIONS, AccountsEditor(), lines(), ProjectDraft, ProjectForm(), WorkspaceForm() (+28 more)

### Community 30 - "Keeping hosted SaaS cheap"
Cohesion: 0.25
Nodes (7): runs(), Data, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (28): BELOW, BRIEF_FROM_SETTINGS, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, legacySchema (+20 more)

### Community 32 - "Studio.tsx"
Cohesion: 0.11
Nodes (23): AgentLine(), AgentNode, whenText(), SetupGate(), EmptyState(), Sk(), tabPanelProps(), useStudio() (+15 more)

### Community 33 - "model.ts"
Cohesion: 0.09
Nodes (29): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken() (+21 more)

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
Cohesion: 0.10
Nodes (22): addRunEvents(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns(), MAX_RUN_EVENTS (+14 more)

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.08
Nodes (27): ChannelMatcher(), label(), Row(), Activity, ActivityRun, AgentToken, AiEngine, ApiError (+19 more)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Pieces, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (12): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 46 - "runView.ts"
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 47 - "Every day"
Cohesion: 0.12
Nodes (41): Composer(), FILTERS, NoteRow(), NotesPanel(), BriefEditor(), HandoffField(), NotesStepBody(), PanelHead() (+33 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "MediaStore"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 50 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 51 - "slop.ts"
Cohesion: 0.28
Nodes (11): FORMAT_ICON, PostCard(), SendBackSheet(), StageLabel(), ScoreBar(), useAccounts(), usePosts(), useTransition() (+3 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "createSymbiote"
Cohesion: 0.20
Nodes (10): AI engine (`apps/api/src/lib/ai-engine.ts`), isDue(), localSlot(), NEEDS_WEB, newPipelineId(), pipelineSchema, pipelineSetSchema, pipelineWarnings() (+2 more)

### Community 55 - "2026-12-04"
Cohesion: 0.21
Nodes (15): SettingGroup(), CopyField(), FoldRow(), ProgressBar(), UsageMeter(), AgentsSection(), ConnectSheet(), KEY (+7 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Scheduler"
Cohesion: 0.25
Nodes (6): ownerOnly(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "shared/src/index.ts"
Cohesion: 0.11
Nodes (16): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, currency (+8 more)

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.07
Nodes (60): markNotesUsed(), approvedNeedingMedia(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost (+52 more)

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
Cohesion: 0.10
Nodes (23): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+15 more)

### Community 74 - "shared/src/index.ts"
Cohesion: 0.13
Nodes (27): ResultRow(), Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot(), SectionLabel(), StatTile() (+19 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "MediaStore"
Cohesion: 0.29
Nodes (3): MediaStore, Media storage, Shipped recently

### Community 77 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 79 - "7. Optional extras"
Cohesion: 0.20
Nodes (7): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), DEFAULT_PIPELINE

### Community 80 - "stepTools"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 82 - "protectedResource"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 84 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 559 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `buffer.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07184325108853411 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07822410147991543 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `PipelineEditor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09871794871794871 - nodes in this community are weakly interconnected._