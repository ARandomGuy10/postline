# Graph Report - postline  (2026-12-11)

## Corpus Check
- 215 files · ~212,263 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1598 nodes · 4507 edges · 84 communities (72 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `73548b45`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- StepSkills.tsx
- web/package.json
- tools.ts
- queries.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- react
- Postline features
- package.json
- helpers.ts
- access.ts
- runs.ts
- runView.ts
- lib/media.ts
- RunLog.tsx
- stages.ts
- toast
- routes/api.ts
- sphere.ts
- pipeline-run.ts
- postline-runner.mjs
- call
- src/skills.ts
- pipeline.ts
- lib/api.ts
- db/oauth.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- ai-engine.ts
- shared/src/index.ts
- README.md
- rules.ts
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- db/skills.ts
- engine.ts
- web/tsconfig.json
- Backlog
- coverage.ts
- ref_vitest
- guard.mjs
- api/tsconfig.json
- RunStage.tsx
- 2026-12-04
- Postline runner
- Scheduler
- shared/tsconfig.json
- cron.ts
- Ponytail
- ApiError
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- oauth.test.ts
- Today.tsx
- log
- CLAUDE.md
- api/test/pipeline.test.ts
- Credits
- createSymbiote
- manual-posts.test.ts
- media.test.ts
- ref_cloudflare_workers

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 82 edges
2. `Button` - 69 edges
3. `ApiError` - 58 edges
4. `react` - 51 edges
5. `toast()` - 36 edges
6. `PipelineEditor()` - 33 edges
7. `call()` - 31 edges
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
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts

## Import Cycles
- None detected.

## Communities (84 total, 12 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.14
Nodes (13): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+5 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (40): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+32 more)

### Community 2 - "StepSkills.tsx"
Cohesion: 0.11
Nodes (40): BriefEditor(), HandoffField(), StepPanel(), ProjectSettings(), Section(), SECTIONS, AddSkillSheet(), skillNames() (+32 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "tools.ts"
Cohesion: 0.20
Nodes (8): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, PROJECT_ACCENTS

### Community 5 - "queries.ts"
Cohesion: 0.08
Nodes (34): AgentLine(), AgentNode, DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), Run (+26 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (33): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+25 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.14
Nodes (30): ProgressBar(), SkLines(), LIMITS, PlatformPreview(), postText(), NeedsMedia(), RuleCheck(), ScoreBreakdown() (+22 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.10
Nodes (35): PanelHead(), TriggerPanel(), Row(), ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles() (+27 more)

### Community 10 - "config.ts"
Cohesion: 0.15
Nodes (20): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, aiReady(), envRoutine(), PublicConfig, putSecret() (+12 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.11
Nodes (12): AGENT_TOKEN_PREFIX, LOOPBACK, oauth, oauthApi, origin(), protectedResource(), registration, resourceUrl() (+4 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.08
Nodes (39): ownerOnly(), AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), freshNotes(), accountExists(), accountPlatform() (+31 more)

### Community 14 - "react"
Cohesion: 0.11
Nodes (40): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+32 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "helpers.ts"
Cohesion: 0.20
Nodes (5): asRoutine(), NWT, seedPost(), seedOtherWorkspace(), ulid()

### Community 18 - "access.ts"
Cohesion: 0.10
Nodes (27): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+19 more)

### Community 19 - "runs.ts"
Cohesion: 0.10
Nodes (24): addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+16 more)

### Community 20 - "runView.ts"
Cohesion: 0.16
Nodes (16): RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun(), host() (+8 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (55): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+47 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.17
Nodes (19): RetryRun(), ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal() (+11 more)

### Community 23 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 24 - "toast"
Cohesion: 0.18
Nodes (23): Composer(), FILTERS, NoteRow(), NotesPanel(), SettingGroup(), CopyField(), EmptyState(), FoldRow() (+15 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.07
Nodes (35): getMedia(), addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+27 more)

### Community 26 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), Geo, hex(), mix(), RGB, WHITE, createReactor(), SPIN (+11 more)

### Community 27 - "pipeline-run.ts"
Cohesion: 0.33
Nodes (11): skillLookup(), runPayload(), withDraftCount(), pipelineOut(), projectOut(), parsePipeline(), pipelineProblems(), readPipeline() (+3 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "call"
Cohesion: 0.24
Nodes (10): MAX_RUN_EVENTS, call(), addNote(), json(), list(), Note, at, post() (+2 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.13
Nodes (15): Pipeline, STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX (+7 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (37): BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue(), legacySchema (+29 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.08
Nodes (59): AccountsEditor(), AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label() (+51 more)

### Community 33 - "db/oauth.ts"
Cohesion: 0.17
Nodes (14): sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest(), getClient() (+6 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "ai-engine.ts"
Cohesion: 0.11
Nodes (25): markNotesUsed(), getSetting(), anthropicComplete(), cap(), cleanScore(), completeFor(), DEFAULT_MODEL, draftOut (+17 more)

### Community 38 - "shared/src/index.ts"
Cohesion: 0.21
Nodes (8): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, DEFAULT_PIPELINE

### Community 39 - "README.md"
Cohesion: 0.18
Nodes (8): Contributing, Documentation, Get started, Postline, Stack, What it does, Routines, Running them on your own computer instead

### Community 40 - "rules.ts"
Cohesion: 0.07
Nodes (36): checksFor(), Shipped recently, Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access) (+28 more)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, Data, MCP server, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.20
Nodes (10): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+2 more)

### Community 43 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 46 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 47 - "engine.ts"
Cohesion: 0.15
Nodes (9): Engine, Frame, Pal, Drop, Spike, Strand, Target, LiveItem (+1 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 50 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 51 - "ref_vitest"
Cohesion: 0.27
Nodes (4): publicSettings(), putSetting(), SettingRow, WS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "RunStage.tsx"
Cohesion: 0.26
Nodes (12): Pointer, stageGeo(), readPalette(), toRgb(), CREATE, KIND_ICON, Rail(), reducedMotion() (+4 more)

### Community 55 - "2026-12-04"
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Scheduler"
Cohesion: 0.17
Nodes (7): Scheduler, Scheduler adapters, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "cron.ts"
Cohesion: 0.36
Nodes (9): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns(), workspacesWith() (+1 more)

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.14
Nodes (30): approvedNeedingMedia(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail() (+22 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 74 - "Today.tsx"
Cohesion: 0.14
Nodes (20): AgentIsland(), SHORT, WHAT, Coverage(), dayNum(), platformName(), PLATFORMS, SectionLabel() (+12 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "CLAUDE.md"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

### Community 77 - "api/test/pipeline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, Out, pipeline, save()

### Community 79 - "createSymbiote"
Cohesion: 0.43
Nodes (4): createSymbiote(), followPointer(), grab(), snap()

### Community 80 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 81 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 540 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14482758620689656 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07822410147991543 - nodes in this community are weakly interconnected._
- **Should `StepSkills.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1147086031452359 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._