# Graph Report - postline  (2026-12-11)

## Corpus Check
- 221 files · ~223,084 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 50 file(s) not represented in the graph (top: .css 45, .example 2, .jsonc 2)

## Summary
- 1649 nodes · 4666 edges · 87 communities (73 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 57 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bafad857`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- call
- web/package.json
- shared/src/index.ts
- runView.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- queries.ts
- Postline features
- package.json
- ref_vitest
- agent-tokens.ts
- runs.ts
- stages.ts
- lib/media.ts
- RunLog.tsx
- agent.ts
- checks.ts
- db/skills.ts
- src/pipeline-history.ts
- lib/api.ts
- postline-runner.mjs
- Button
- apply-migrations.ts
- pipeline.ts
- Studio.tsx
- pipeline-run.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- ApiError
- runner-offline.test.ts
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- sphere.ts
- StepSkills.tsx
- web/tsconfig.json
- Backlog
- RunStage.tsx
- toast
- guard.mjs
- api/tsconfig.json
- 2026-12-04
- PipelineSwitcher.tsx
- Postline runner
- MediaStore
- shared/tsconfig.json
- views.ts
- Ponytail
- ai-engine.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- Engine
- log
- createSymbiote
- oauth.test.ts
- Credits
- api/test/pipeline.test.ts
- coverage.ts
- Postline
- src/skills.ts
- manual-posts.test.ts
- db/pipeline-history.ts
- CLAUDE.md

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 84 edges
2. `Button` - 71 edges
3. `ApiError` - 58 edges
4. `react` - 51 edges
5. `PipelineEditor()` - 37 edges
6. `toast()` - 36 edges
7. `call()` - 33 edges
8. `Sk()` - 31 edges
9. `Review()` - 31 edges
10. `useOverlayParam()` - 30 edges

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

### Community 0 - "scheduler/index.ts"
Cohesion: 0.12
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (39): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+31 more)

### Community 2 - "call"
Cohesion: 0.16
Nodes (14): call(), MediaJson, PNG, usage(), addNote(), json(), list(), Note (+6 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "shared/src/index.ts"
Cohesion: 0.18
Nodes (8): APP_NAME, currency, defaultProjectRules(), Format, platformLimitsSchema, ProjectAccent, projectRulesSchema, shortText

### Community 5 - "runView.ts"
Cohesion: 0.15
Nodes (17): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+9 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.12
Nodes (30): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+22 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.17
Nodes (26): ProgressBar(), LIMITS, PlatformPreview(), postText(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+18 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.08
Nodes (44): NAV, Overlays(), ProjectSwitcher(), Shell(), ButtonProps, IconButtonProps, Kbd(), AccentPicker() (+36 more)

### Community 10 - "config.ts"
Cohesion: 0.17
Nodes (18): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, envRoutine(), PublicConfig, putSecret(), readInventory() (+10 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.10
Nodes (25): sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest(), getClient() (+17 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (31): listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount() (+23 more)

### Community 14 - "queries.ts"
Cohesion: 0.13
Nodes (33): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+25 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.13
Nodes (12): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, asRoutine(), NWT, seedPost(), WS (+4 more)

### Community 18 - "agent-tokens.ts"
Cohesion: 0.14
Nodes (13): actorFromClaims(), agentFrom(), keySet(), requireActor(), resolveActor(), resolveCaller(), workspaceFor(), agentTokenFor() (+5 more)

### Community 19 - "runs.ts"
Cohesion: 0.09
Nodes (36): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects() (+28 more)

### Community 20 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (53): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+45 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.26
Nodes (10): ICON, RunPanel(), fmtTime(), ItemKind, RUN_STAGES, useAppearance(), ICON, KIND (+2 more)

### Community 23 - "agent.ts"
Cohesion: 0.10
Nodes (34): getMedia(), createPost(), EDIT_COLUMNS, editPost(), getPost(), NewPost, PostEdit, postsInScheduler() (+26 more)

### Community 24 - "checks.ts"
Cohesion: 0.15
Nodes (18): checksFor(), Account, Shipped recently, Tools, guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME (+10 more)

### Community 25 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 26 - "src/pipeline-history.ts"
Cohesion: 0.36
Nodes (7): dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), STEP_INFO, WEEKDAYS

### Community 27 - "lib/api.ts"
Cohesion: 0.07
Nodes (57): ProjectSettings(), Section(), SECTIONS, RetryRun(), AccountsEditor(), AiFields(), AiForm(), KINDS (+49 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "Button"
Cohesion: 0.13
Nodes (28): ProjectForm(), WorkspaceForm(), SetupGate(), Button, BrandMark(), EmptyState(), Pager(), Sk() (+20 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (41): WorkspaceConfig, BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue() (+33 more)

### Community 32 - "Studio.tsx"
Cohesion: 0.07
Nodes (44): AgentIsland(), SHORT, WHAT, AgentLine(), AgentNode, HistorySheet(), savedByLabel(), what() (+36 more)

### Community 33 - "pipeline-run.ts"
Cohesion: 0.25
Nodes (15): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun() (+7 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "ApiError"
Cohesion: 0.14
Nodes (17): ownerOnly(), getSetting(), anthropicComplete(), completeFor(), getSecret(), routineCredentials(), ApiError, credentials() (+9 more)

### Community 38 - "runner-offline.test.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, needs(), pipeline (+2 more)

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.20
Nodes (10): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+2 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, MCP server, Pieces, Scheduler adapters, The big picture, The dashboard, The post lifecycle (+2 more)

### Community 42 - "Pipelines"
Cohesion: 0.20
Nodes (10): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+2 more)

### Community 43 - "server.ts"
Cohesion: 0.10
Nodes (26): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+18 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 46 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 47 - "StepSkills.tsx"
Cohesion: 0.13
Nodes (36): Composer(), FILTERS, NoteRow(), NotesPanel(), BriefEditor(), HandoffField(), LibrarySheet(), NotesStepBody() (+28 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 50 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 51 - "toast"
Cohesion: 0.25
Nodes (15): SettingGroup(), CopyField(), FoldRow(), UsageMeter(), toast(), AgentsSection(), ConnectSheet(), KEY (+7 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "2026-12-04"
Cohesion: 0.20
Nodes (9): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`), Scheduler is pluggable (differs from the spec) (+1 more)

### Community 55 - "PipelineSwitcher.tsx"
Cohesion: 0.25
Nodes (7): DAY, Start, DISPLAY_TZ, useCreatePipeline(), PIPELINES_MAX, TEMPLATES, Weekday

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "MediaStore"
Cohesion: 0.15
Nodes (9): MediaStore, runs(), Data, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted) (+1 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "views.ts"
Cohesion: 0.10
Nodes (25): AccessClaims, AGENT_TOKEN_PREFIX, Caller, approvedNeedingMedia(), AgentCaller, AppEnv, DEFAULT_WORKSPACE, Env (+17 more)

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ai-engine.ts"
Cohesion: 0.10
Nodes (29): markNotesUsed(), PostRow, setScore(), agentContext(), runWithEngine(), cap(), cleanScore(), DEFAULT_MODEL (+21 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.10
Nodes (24): addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+16 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 77 - "oauth.test.ts"
Cohesion: 0.54
Nodes (7): authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "api/test/pipeline.test.ts"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 82 - "src/skills.ts"
Cohesion: 0.13
Nodes (15): STEP_TYPES, StepType, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX (+7 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "db/pipeline-history.ts"
Cohesion: 0.33
Nodes (6): getPipelineVersion(), listPipelineVersions(), PipelineVersionRow, savePipelinesWithHistory(), PIPELINE_HISTORY_MAX, PipelineVersionAction

### Community 85 - "CLAUDE.md"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 550 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`, `api/test/pipeline.test.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12162162162162163 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07751937984496124 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `PipelineEditor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11553030303030302 - nodes in this community are weakly interconnected._