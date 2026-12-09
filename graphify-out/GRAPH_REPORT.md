# Graph Report - postline  (2026-12-09)

## Corpus Check
- 177 files · ~85,205 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 46 file(s) not represented in the graph (top: .css 41, .example 2, .jsonc 2)

## Summary
- 1186 nodes · 3361 edges · 56 communities (46 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 32 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7e488d07`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ref_vitest
- PipelineEditor.tsx
- Settings.tsx
- access.ts
- Studio.tsx
- ui/index.ts
- lib/api.ts
- queries.ts
- ApiError
- api/package.json
- posts.ts
- postline-runner.mjs
- AgentsSection.tsx
- package.json
- 0001_init.sql
- routes/api.ts
- ai-engine.ts
- Review.tsx
- config.ts
- setup.ts
- views.ts
- RunStage.tsx
- agent.ts
- Driving Postline from your own agent (MCP)
- How Postline is sold
- server.ts
- shared/package.json
- compilerOptions
- web/package.json
- Button
- Today.tsx
- 2026-12-04
- Calendar.tsx
- Pipelines
- react
- web/tsconfig.json
- coverage.ts
- api/tsconfig.json
- Postline runner
- RunLog.tsx
- Backlog
- shared/tsconfig.json
- CLAUDE.md
- Ponytail
- create.md
- rescore.md
- Routines
- session-start.sh
- README.md

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 66 edges
2. `Button` - 54 edges
3. `react` - 47 edges
4. `ApiError` - 42 edges
5. `PipelineEditor()` - 29 edges
6. `useOverlayParam()` - 28 edges
7. `Review()` - 28 edges
8. `Sk()` - 27 edges
9. `useProject()` - 26 edges
10. `toast()` - 24 edges

## Surprising Connections (you probably didn't know these)
- `Milestone 1: scaffold (2026-12-04)` --references--> `transition()`  [INFERRED]
  CHANGELOG.md → apps/api/src/db/posts.ts
- `Scheduler adapters (`apps/api/src/scheduler/`)` --references--> `createPost()`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/db/posts.ts
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts
- `Sell-ready checklist (self-hosted)` --references--> `SetupGate()`  [INFERRED]
  docs/PRODUCT.md → apps/web/src/components/SetupGate.tsx
- `UI rules (check every screen before showing it)` --references--> `FoldRow()`  [INFERRED]
  CLAUDE.md → apps/web/src/components/ui/Misc.tsx

## Import Cycles
- None detected.

## Communities (56 total, 10 thin omitted)

### Community 0 - "ref_vitest"
Cohesion: 0.06
Nodes (33): MAX_RUN_EVENTS, BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), postizBase() (+25 more)

### Community 1 - "PipelineEditor.tsx"
Cohesion: 0.06
Nodes (74): cron(), startScheduledRuns(), daysCovered(), ProjectRow, scheduledProjects(), createRunSince(), timeOutStaleRuns(), runPayload() (+66 more)

### Community 2 - "Settings.tsx"
Cohesion: 0.07
Nodes (49): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+41 more)

### Community 3 - "access.ts"
Cohesion: 0.11
Nodes (26): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+18 more)

### Community 4 - "Studio.tsx"
Cohesion: 0.15
Nodes (18): AgentLine(), AgentNode, SectionLabel(), tabPanelProps(), Studio, useStudio(), Actions, AgentView (+10 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.14
Nodes (23): ButtonProps, IconButtonProps, TextAreaProps, TextInputProps, Icon(), IconName, ICONS, IconLink() (+15 more)

### Community 6 - "lib/api.ts"
Cohesion: 0.07
Nodes (66): ProjectSettings(), Section(), SECTIONS, AccountsEditor(), AiFields(), AiForm(), KINDS, OPTIONS (+58 more)

### Community 7 - "queries.ts"
Cohesion: 0.19
Nodes (26): FORMAT_ICON, PostCard(), SearchBox(), TextArea(), SkLines(), StageLabel(), Select(), Post (+18 more)

### Community 8 - "ApiError"
Cohesion: 0.12
Nodes (20): ownerOnly(), RunRow, RoutineKind, ApiError, credentials(), FireResult, RoutineClient, aad() (+12 more)

### Community 9 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 10 - "posts.ts"
Cohesion: 0.15
Nodes (20): createPost(), EDIT_COLUMNS, editPost(), getPost(), NewPost, PostEdit, postsInScheduler(), Sendable (+12 more)

### Community 11 - "postline-runner.mjs"
Cohesion: 0.08
Nodes (19): API, claudeArgs(), clip(), headers, here, log(), PROMPTS, redact() (+11 more)

### Community 12 - "AgentsSection.tsx"
Cohesion: 0.32
Nodes (10): IconButton, CopyField(), FoldRow(), toast(), AgentToken, AgentsSection(), KEY, NewTokenSheet() (+2 more)

### Community 13 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 14 - "0001_init.sql"
Cohesion: 0.11
Nodes (28): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+20 more)

### Community 15 - "routes/api.ts"
Cohesion: 0.13
Nodes (21): listPosts(), postDetail(), addRunEvents(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts() (+13 more)

### Community 16 - "ai-engine.ts"
Cohesion: 0.11
Nodes (26): PostRow, setScore(), agentContext(), cap(), cleanScore(), Complete, DEFAULT_MODEL, draftOut (+18 more)

### Community 17 - "Review.tsx"
Cohesion: 0.26
Nodes (12): ProgressBar(), ScoreBreakdown(), useToday(), ParsedScore, parseResearch(), parseScore(), Research, ScorePart (+4 more)

### Community 18 - "config.ts"
Cohesion: 0.14
Nodes (23): deleteSetting(), getSetting(), publicSettings(), putSetting(), SettingRow, settingsFor(), anthropicComplete(), completeFor() (+15 more)

### Community 19 - "setup.ts"
Cohesion: 0.11
Nodes (27): accountExists(), accountInProject(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount() (+19 more)

### Community 20 - "views.ts"
Cohesion: 0.15
Nodes (12): app, aiReady(), schedulerReady(), agent, api, setup, Acc, HORIZON_DAYS (+4 more)

### Community 21 - "RunStage.tsx"
Cohesion: 0.05
Nodes (65): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+57 more)

### Community 22 - "agent.ts"
Cohesion: 0.19
Nodes (11): claimLocalRun(), parse(), plain(), plainText(), AGENT_POST_FIELDS, hits, newPost, postPatch (+3 more)

### Community 23 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.25
Nodes (7): scheduled(), Connect, Driving Postline from your own agent (MCP), Not built yet, Protocol, Tools, What an agent can and can't do

### Community 24 - "How Postline is sold"
Cohesion: 0.50
Nodes (3): How Postline is sold, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted)

### Community 25 - "server.ts"
Cohesion: 0.06
Nodes (43): PostListQuery, TransitionInput, apiFor(), capabilities, handle(), mountMcp(), PROTOCOL_VERSIONS, rpcError() (+35 more)

### Community 26 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 27 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 29 - "web/package.json"
Cohesion: 0.05
Nodes (39): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+31 more)

### Community 30 - "Button"
Cohesion: 0.31
Nodes (11): PasteSheet(), SendBackSheet(), Button, BrandMark(), Pager(), Sheet(), useProjects(), NewProjectSheet() (+3 more)

### Community 31 - "Today.tsx"
Cohesion: 0.15
Nodes (22): AgentIsland(), SHORT, WHAT, Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot() (+14 more)

### Community 32 - "2026-12-04"
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 33 - "Calendar.tsx"
Cohesion: 0.23
Nodes (15): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+7 more)

### Community 34 - "Pipelines"
Cohesion: 0.25
Nodes (8): score(), API, Pipelines, Rules Postline enforces, Shape, Step types, Templates, Where settings live

### Community 35 - "react"
Cohesion: 0.14
Nodes (14): NAV, Overlays(), ProjectSwitcher(), Shell(), SetupGate(), Kbd(), Toaster(), useSetup() (+6 more)

### Community 37 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 38 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 39 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 40 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 42 - "RunLog.tsx"
Cohesion: 0.21
Nodes (14): RetryRun(), EmptyState(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+6 more)

### Community 43 - "Backlog"
Cohesion: 0.25
Nodes (7): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility, Shipped recently

### Community 44 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 45 - "CLAUDE.md"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

### Community 46 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 47 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 48 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

## Knowledge Gaps
- **15 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `../../tsconfig.base.json` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 416 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Calendar.tsx`, `PipelineEditor.tsx`, `Settings.tsx`, `Studio.tsx`, `ui/index.ts`, `lib/api.ts`, `queries.ts`, `RunLog.tsx`, `AgentsSection.tsx`, `Review.tsx`, `RunStage.tsx`, `web/package.json`, `Button`, `Today.tsx`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ref_vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.06004543979227524 - nodes in this community are weakly interconnected._
- **Why does `hono` connect `views.ts` to `access.ts`, `api/package.json`, `routes/api.ts`, `setup.ts`, `agent.ts`, `server.ts`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `PipelineEditor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0558641975308642 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `ui/index.ts` to `PipelineEditor.tsx`, `Settings.tsx`, `react`, `lib/api.ts`, `queries.ts`, `RunLog.tsx`, `AgentsSection.tsx`, `Review.tsx`, `RunStage.tsx`, `Button`, `Today.tsx`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06708595387840671 - nodes in this community are weakly interconnected._