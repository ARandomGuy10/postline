# Graph Report - postline  (2026-12-08)

## Corpus Check
- 169 files · ~78,538 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 45 file(s) not represented in the graph (top: .css 40, .example 2, .jsonc 2)

## Summary
- 1123 nodes · 3189 edges · 52 communities (42 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 29 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b47f2293`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ref_vitest
- PipelineEditor.tsx
- theme.ts
- views.ts
- Studio.tsx
- Icon
- lib/api.ts
- Button
- config.ts
- api/package.json
- cron.ts
- postline-runner.mjs
- ai-engine.ts
- package.json
- 0001_init.sql
- runs.ts
- posts.ts
- queries.ts
- agent.ts
- setup.ts
- Sk
- RunStage.tsx
- src/score.ts
- How Postline is sold
- stages.ts
- shared/package.json
- compilerOptions
- shared/src/index.ts
- web/package.json
- 2026-12-04
- Pipelines
- web/tsconfig.json
- coverage.ts
- api/tsconfig.json
- Postline runner
- Backlog
- shared/tsconfig.json
- CLAUDE.md
- Ponytail
- create.md
- rescore.md
- ui/index.ts
- Routines
- session-start.sh
- README.md

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 66 edges
2. `Button` - 51 edges
3. `react` - 46 edges
4. `ApiError` - 41 edges
5. `PipelineEditor()` - 29 edges
6. `useOverlayParam()` - 28 edges
7. `Review()` - 28 edges
8. `Sk()` - 27 edges
9. `useProject()` - 26 edges
10. `Editor()` - 22 edges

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

## Communities (52 total, 10 thin omitted)

### Community 0 - "ref_vitest"
Cohesion: 0.06
Nodes (36): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES (+28 more)

### Community 1 - "PipelineEditor.tsx"
Cohesion: 0.06
Nodes (64): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+56 more)

### Community 2 - "theme.ts"
Cohesion: 0.05
Nodes (60): themeItems(), RetryRun(), ICON, RunPanel(), AngleDial(), snap(), AccentPicker(), MiniApp() (+52 more)

### Community 3 - "views.ts"
Cohesion: 0.10
Nodes (24): AccessClaims, actorFromClaims(), keySet(), requireActor(), resolveActor(), workspaceFor(), AppEnv, DEFAULT_WORKSPACE (+16 more)

### Community 4 - "Studio.tsx"
Cohesion: 0.11
Nodes (26): AgentIsland(), SHORT, WHAT, AgentLine(), AgentNode, Kbd(), Tab, tabPanelProps() (+18 more)

### Community 5 - "Icon"
Cohesion: 0.15
Nodes (22): NAV, Overlays(), ProjectSwitcher(), Shell(), ButtonProps, IconButton, IconButtonProps, Icon() (+14 more)

### Community 6 - "lib/api.ts"
Cohesion: 0.06
Nodes (78): ProjectSettings(), Section(), SECTIONS, AccountsEditor(), AiFields(), AiForm(), KINDS, OPTIONS (+70 more)

### Community 7 - "Button"
Cohesion: 0.28
Nodes (19): PasteSheet(), SendBackSheet(), Button, SearchBox(), EmptyState(), FoldRow(), Pager(), SkLines() (+11 more)

### Community 8 - "config.ts"
Cohesion: 0.18
Nodes (17): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, envRoutine(), K, PublicConfig, putSecret() (+9 more)

### Community 9 - "api/package.json"
Cohesion: 0.06
Nodes (33): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+25 more)

### Community 10 - "cron.ts"
Cohesion: 0.17
Nodes (17): cron(), startScheduledRuns(), daysCovered(), ProjectRow, scheduledProjects(), createRunSince(), startRun(), timeOutStaleRuns() (+9 more)

### Community 11 - "postline-runner.mjs"
Cohesion: 0.08
Nodes (19): API, claudeArgs(), clip(), headers, here, log(), PROMPTS, redact() (+11 more)

### Community 12 - "ai-engine.ts"
Cohesion: 0.17
Nodes (19): agentContext(), runWithEngine(), getSetting(), anthropicComplete(), cap(), cleanScore(), Complete, completeFor() (+11 more)

### Community 13 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 14 - "0001_init.sql"
Cohesion: 0.13
Nodes (26): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+18 more)

### Community 15 - "runs.ts"
Cohesion: 0.12
Nodes (21): addRunEvents(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns(), RunEvent (+13 more)

### Community 16 - "posts.ts"
Cohesion: 0.15
Nodes (27): createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail(), PostEdit (+19 more)

### Community 17 - "queries.ts"
Cohesion: 0.13
Nodes (27): TextArea(), LIMITS, PlatformPreview(), RuleCheck(), ScoreBreakdown(), Select(), toast(), Post (+19 more)

### Community 18 - "agent.ts"
Cohesion: 0.19
Nodes (11): claimLocalRun(), parse(), plain(), plainText(), AGENT_POST_FIELDS, hits, newPost, postPatch (+3 more)

### Community 19 - "setup.ts"
Cohesion: 0.11
Nodes (27): accountExists(), accountInProject(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount() (+19 more)

### Community 20 - "Sk"
Cohesion: 0.14
Nodes (20): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+12 more)

### Community 21 - "RunStage.tsx"
Cohesion: 0.05
Nodes (62): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+54 more)

### Community 22 - "src/score.ts"
Cohesion: 0.18
Nodes (10): RULE_FAIL_CAP, ruleCheckSchema, SCORE_KEYS, SCORE_WEIGHTS, ScoreInput, scoreInputSchema, ScoreKey, scorePartSchema (+2 more)

### Community 23 - "How Postline is sold"
Cohesion: 0.33
Nodes (5): How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 25 - "stages.ts"
Cohesion: 0.17
Nodes (14): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, BOARD_COLUMNS, nextStages(), PRE_SCHEDULER (+6 more)

### Community 26 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 27 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 28 - "shared/src/index.ts"
Cohesion: 0.16
Nodes (11): ulid(), currency, defaultProjectRules(), Format, FORMATS, platformLimitsSchema, PLATFORMS, PROJECT_ACCENTS (+3 more)

### Community 29 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 32 - "2026-12-04"
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 34 - "Pipelines"
Cohesion: 0.25
Nodes (8): score(), API, Pipelines, Rules Postline enforces, Shape, Step types, Templates, Where settings live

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

### Community 43 - "Backlog"
Cohesion: 0.33
Nodes (5): AI engines, Backlog, Pipelines, Product and selling, Runs and visibility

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

### Community 49 - "ui/index.ts"
Cohesion: 0.15
Nodes (23): FORMAT_ICON, PostCard(), Coverage(), dayNum(), platformName(), PLATFORMS, accentVar(), PAGE_SIZES (+15 more)

## Knowledge Gaps
- **15 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `../../tsconfig.base.json` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 395 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `queries.ts` to `PipelineEditor.tsx`, `theme.ts`, `Studio.tsx`, `Icon`, `lib/api.ts`, `Button`, `ui/index.ts`, `Sk`, `RunStage.tsx`, `web/package.json`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ref_vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.05533279871692061 - nodes in this community are weakly interconnected._
- **Why does `hono` connect `views.ts` to `api/package.json`, `agent.ts`, `setup.ts`, `runs.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `PipelineEditor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.061381074168797956 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `Icon` to `PipelineEditor.tsx`, `theme.ts`, `Studio.tsx`, `lib/api.ts`, `Button`, `ui/index.ts`, `queries.ts`, `RunStage.tsx`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05370843989769821 - nodes in this community are weakly interconnected._