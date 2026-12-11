# Graph Report - postline  (2026-12-11)

## Corpus Check
- 216 files · ~211,941 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 51 file(s) not represented in the graph (top: .css 46, .example 2, .jsonc 2)

## Summary
- 1619 nodes · 4573 edges · 84 communities (69 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `491d8c5b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- buffer.ts
- Settings.tsx
- outbox.ts
- web/package.json
- tools.ts
- ui/index.ts
- PipelineEditor.tsx
- react
- 0001_init.sql
- src/skills.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- pipeline-run.ts
- Postline features
- package.json
- ref_vitest
- access.ts
- runs.ts
- db/skills.ts
- lib/media.ts
- RunLog.tsx
- CLAUDE.md
- Studio.tsx
- routes/api.ts
- sphere.ts
- Button
- postline-runner.mjs
- ProjectSettings.tsx
- RunStage.tsx
- pipeline.ts
- lib/api.ts
- model.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- Making Claude work your way
- FoldRow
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
- Engine
- slop.ts
- guard.mjs
- api/tsconfig.json
- createSymbiote
- 2026-12-04
- Postline runner
- Scheduler
- shared/tsconfig.json
- coverage.ts
- Ponytail
- ApiError
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- BufferScheduler
- shared/src/index.ts
- log
- PostizScheduler
- Making it yours
- Credits
- 7. Optional extras
- stepTools
- Postline
- protectedResource
- scheduler/index.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 83 edges
2. `Button` - 69 edges
3. `ApiError` - 55 edges
4. `react` - 53 edges
5. `toast()` - 36 edges
6. `PipelineEditor()` - 34 edges
7. `useOverlayParam()` - 30 edges
8. `call()` - 29 edges
9. `Sk()` - 29 edges
10. `SkLines()` - 29 edges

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

## Communities (84 total, 15 thin omitted)

### Community 0 - "buffer.ts"
Cohesion: 0.23
Nodes (8): Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), RemoteStatus, ScheduleInput, SchedulerChannel

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (45): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+37 more)

### Community 2 - "outbox.ts"
Cohesion: 0.16
Nodes (18): ownerOnly(), insertMetrics(), postsDueForMetrics(), postsInScheduler(), sendablePosts(), setSendError(), workspacesWith(), scheduled() (+10 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "tools.ts"
Cohesion: 0.12
Nodes (16): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, currency (+8 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.10
Nodes (37): FILTERS, NoteRow(), NotesPanel(), NamePicker(), StepTools(), TOOL_ICON, ButtonProps, IconButton (+29 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.09
Nodes (55): Composer(), fixed(), stepName(), BriefEditor(), DAY, HandoffField(), HOOKS, HOURS (+47 more)

### Community 7 - "react"
Cohesion: 0.10
Nodes (52): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), FORMAT_ICON (+44 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 10 - "config.ts"
Cohesion: 0.14
Nodes (24): deleteSetting(), getSetting(), settingsFor(), anthropicComplete(), completeFor(), AI_ENGINES, AiEngine, envRoutine() (+16 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.10
Nodes (21): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+13 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (30): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), AccountRow, archiveProject(), createAccount() (+22 more)

### Community 14 - "pipeline-run.ts"
Cohesion: 0.23
Nodes (16): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun() (+8 more)

### Community 15 - "Postline features"
Cohesion: 0.14
Nodes (14): Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Images and video, Postline features, Results (+6 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.05
Nodes (47): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, redirectMatches(), asRoutine(), rules, call() (+39 more)

### Community 18 - "access.ts"
Cohesion: 0.08
Nodes (34): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+26 more)

### Community 19 - "runs.ts"
Cohesion: 0.09
Nodes (31): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), addRunEvents(), claimLocalRun(), countRunPosts() (+23 more)

### Community 20 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (47): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+39 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.21
Nodes (15): ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), fmtTime() (+7 more)

### Community 23 - "CLAUDE.md"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

### Community 24 - "Studio.tsx"
Cohesion: 0.18
Nodes (15): AgentLine(), AgentNode, useStudio(), Actions, AgentView, describe(), LiveTab(), pipelineName() (+7 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.07
Nodes (35): getMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+27 more)

### Community 26 - "sphere.ts"
Cohesion: 0.16
Nodes (20): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+12 more)

### Community 27 - "Button"
Cohesion: 0.10
Nodes (45): AccountsEditor(), AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label() (+37 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "ProjectSettings.tsx"
Cohesion: 0.20
Nodes (15): ProjectSettings(), Section(), SECTIONS, RetryRun(), lines(), ProjectDraft, ProjectForm(), TextField() (+7 more)

### Community 30 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (37): BELOW, BRIEF_FROM_SETTINGS, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue() (+29 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.05
Nodes (42): PostListQuery, PostRow, TransitionInput, LIMITS, Account, Activity, ActivityRun, AgentToken (+34 more)

### Community 33 - "model.ts"
Cohesion: 0.31
Nodes (9): insertStep(), moveStep(), newId(), orderOk(), defaultConfig(), Pipeline, step, STEP_INFO (+1 more)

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
Cohesion: 0.20
Nodes (10): Making Claude work your way, Skills, Slop check, Start a run by hand, Step tools, Studio: Live, Studio: Notes, Studio: Pipelines (+2 more)

### Community 38 - "FoldRow"
Cohesion: 0.19
Nodes (19): CopyField(), EmptyState(), FoldRow(), Pager(), UsageMeter(), fmtAgo(), useProjects(), AgentsSection() (+11 more)

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard, The post lifecycle (+2 more)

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

### Community 46 - "runView.ts"
Cohesion: 0.14
Nodes (18): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+10 more)

### Community 47 - "Every day"
Cohesion: 0.25
Nodes (8): Board, Calendar, Every day, Project switcher, Review, Search, The post drawer, Today

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "MediaStore"
Cohesion: 0.14
Nodes (9): MediaStore, Media storage, AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility (+1 more)

### Community 51 - "slop.ts"
Cohesion: 0.40
Nodes (5): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, SlopFlag

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 55 - "2026-12-04"
Cohesion: 0.15
Nodes (12): 2026-12-04, 2026-12-07, 2026-12-11, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Buffer post metrics (`BufferScheduler.metrics`), Claude Code routine fire endpoint, Cloudflare Access JWT (+4 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Scheduler"
Cohesion: 0.18
Nodes (6): Scheduler, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.09
Nodes (42): markNotesUsed(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail() (+34 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 74 - "shared/src/index.ts"
Cohesion: 0.07
Nodes (57): COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow, CalendarGhost() (+49 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 77 - "Making it yours"
Cohesion: 0.40
Nodes (5): Appearance, Keyboard, Making it yours, Phone, Projects

### Community 79 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 80 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 82 - "protectedResource"
Cohesion: 0.67
Nodes (3): origin(), protectedResource(), resourceUrl()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 546 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07020408163265306 - nodes in this community are weakly interconnected._
- **Why does `Postline features` connect `Postline features` to `Making Claude work your way`, `Making it yours`, `Every day`, `README.md`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `tools.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11695906432748537 - nodes in this community are weakly interconnected._