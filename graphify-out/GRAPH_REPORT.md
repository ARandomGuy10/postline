# Graph Report - postline  (2026-12-11)

## Corpus Check
- 215 files · ~214,553 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1603 nodes · 4524 edges · 79 communities (66 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ec6e497f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- outbox.ts
- Settings.tsx
- shared/test/pipeline.test.ts
- web/package.json
- shared/src/index.ts
- model.ts
- PipelineEditor.tsx
- Icon
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- 7. Optional extras
- Postline features
- package.json
- ref_vitest
- access.ts
- runs.ts
- stepTools
- lib/media.ts
- RunLog.tsx
- posts.ts
- checks.ts
- db/skills.ts
- sphere.ts
- lib/api.ts
- postline-runner.mjs
- compilePlan
- RunStage.tsx
- pipeline.ts
- Studio.tsx
- pipeline-run.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- runView.ts
- queries.ts
- web/tsconfig.json
- Backlog
- Engine
- slop.ts
- guard.mjs
- api/tsconfig.json
- createSymbiote
- 2026-12-04
- Postline runner
- Keeping hosted SaaS cheap
- shared/tsconfig.json
- Ponytail
- ApiError
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- toast
- log
- tools.ts
- Credits
- coverage.ts
- Postline
- src/skills.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 82 edges
2. `Button` - 69 edges
3. `ApiError` - 58 edges
4. `react` - 51 edges
5. `toast()` - 36 edges
6. `PipelineEditor()` - 34 edges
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

## Communities (79 total, 13 thin omitted)

### Community 0 - "outbox.ts"
Cohesion: 0.07
Nodes (31): ownerOnly(), postsInScheduler(), sendablePosts(), setSendError(), workspacesWith(), K, OutboxResult, runOutbox() (+23 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (46): themeItems(), AngleDial(), snap(), SettingGroup(), UsageMeter(), Accent, ACCENTS, angleVars() (+38 more)

### Community 2 - "shared/test/pipeline.test.ts"
Cohesion: 0.20
Nodes (11): defaultStepBrief(), isDue(), localSlot(), newPipelineId(), pipelineSchema, pipelineSetSchema, stepBrief(), TEMPLATES (+3 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "shared/src/index.ts"
Cohesion: 0.15
Nodes (10): ProjectDraft, currency, Format, FORMATS, platformLimitsSchema, PLATFORMS, ProjectAccent, ProjectRules (+2 more)

### Community 5 - "model.ts"
Cohesion: 0.36
Nodes (8): insertStep(), moveStep(), newId(), orderOk(), defaultConfig(), step, STEP_INFO, StepType

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.08
Nodes (70): Composer(), fixed(), stepName(), BriefEditor(), DAY, HandoffField(), HOOKS, HOURS (+62 more)

### Community 7 - "Icon"
Cohesion: 0.12
Nodes (40): NAV, Overlays(), ProjectSwitcher(), Shell(), NoteRow(), SendBackSheet(), Kbd(), Icon() (+32 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.11
Nodes (31): ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch, Switch(), SwitchRow() (+23 more)

### Community 10 - "config.ts"
Cohesion: 0.14
Nodes (23): deleteSetting(), getSetting(), settingsFor(), AI_ENGINES, AiEngine, aiReady(), envRoutine(), getSecret() (+15 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.08
Nodes (31): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), addNote(), approveRequest(), countClients() (+23 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.09
Nodes (30): AGENT_TOKEN_PREFIX, accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject() (+22 more)

### Community 14 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.06
Nodes (49): publicSettings(), putSetting(), SettingRow, redirectMatches(), asRoutine(), rules, call(), NWT (+41 more)

### Community 18 - "access.ts"
Cohesion: 0.08
Nodes (38): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+30 more)

### Community 19 - "runs.ts"
Cohesion: 0.09
Nodes (23): addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+15 more)

### Community 20 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (54): countPostMedia(), deleteMediaRow(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf(), NewMedia (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.18
Nodes (18): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+10 more)

### Community 23 - "posts.ts"
Cohesion: 0.10
Nodes (25): approvedNeedingMedia(), EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow (+17 more)

### Community 24 - "checks.ts"
Cohesion: 0.19
Nodes (14): checksFor(), Account, Shipped recently, Tools, guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME (+6 more)

### Community 25 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 26 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 27 - "lib/api.ts"
Cohesion: 0.07
Nodes (59): AccountsEditor(), AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label() (+51 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "compilePlan"
Cohesion: 0.67
Nodes (4): compilePlan(), runSkillIds(), skillLine(), stepSkillIds()

### Community 30 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (27): TOOL_ICON, WorkspaceConfig, BELOW, BRIEF_FROM_SETTINGS, emptySteps(), FRESH, HOOKS, legacySchema (+19 more)

### Community 32 - "Studio.tsx"
Cohesion: 0.10
Nodes (23): AgentLine(), AgentNode, Tab, tabPanelProps(), Tabs(), Toaster(), Studio, useStudio() (+15 more)

### Community 33 - "pipeline-run.ts"
Cohesion: 0.21
Nodes (17): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun() (+9 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.20
Nodes (10): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+2 more)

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
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 47 - "queries.ts"
Cohesion: 0.12
Nodes (40): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+32 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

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
Cohesion: 0.20
Nodes (9): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`), Scheduler is pluggable (differs from the spec) (+1 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Keeping hosted SaaS cheap"
Cohesion: 0.33
Nodes (5): How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.08
Nodes (51): getMedia(), markNotesUsed(), createPost(), editPost(), getPost(), setScore(), transition(), agentContext() (+43 more)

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
Cohesion: 0.11
Nodes (21): listPostMedia(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+13 more)

### Community 74 - "toast"
Cohesion: 0.16
Nodes (20): AgentIsland(), SHORT, WHAT, IconButton, CopyField(), FoldRow(), toast(), ActivityRun (+12 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "tools.ts"
Cohesion: 0.20
Nodes (8): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, PROJECT_ACCENTS

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 542 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `outbox.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07005649717514124 - nodes in this community are weakly interconnected._
- **Why does `Postline features` connect `Postline features` to `README.md`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06901960784313725 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._