# Graph Report - pl-main  (2026-12-09)

## Corpus Check
- 169 files · ~78,788 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 46 file(s) not represented in the graph (top: .css 40, (none) 2, .example 2)

## Summary
- 1125 nodes · 3191 edges · 60 communities (49 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 29 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dc719bf6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ref_vitest
- PipelineEditor.tsx
- theme.ts
- views.ts
- Studio.tsx
- ui/index.ts
- lib/api.ts
- Button
- AiForm.tsx
- api/package.json
- outbox.ts
- postline-runner.mjs
- PostDrawer.tsx
- package.json
- 0001_init.sql
- routes/api.ts
- posts.ts
- queries.ts
- sphere.ts
- setup.ts
- Sk
- RunLog.tsx
- src/score.ts
- RunStage.tsx
- ProjectSettings.tsx
- stages.ts
- shared/package.json
- compilerOptions
- shared/src/index.ts
- web/package.json
- Button
- format.ts
- scheduler/index.ts
- Calendar.tsx
- Pipelines
- Shell.tsx
- Engine
- web/tsconfig.json
- coverage.ts
- api/tsconfig.json
- Postline runner
- createSymbiote
- IconButton
- Backlog
- shared/tsconfig.json
- CLAUDE.md
- Ponytail
- create.md
- rescore.md
- Misc.tsx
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
- `Sell-ready checklist (self-hosted)` --references--> `SetupGate()`  [INFERRED]
  docs/PRODUCT.md → apps/web/src/components/SetupGate.tsx
- `UI rules (check every screen before showing it)` --references--> `FoldRow()`  [INFERRED]
  CLAUDE.md → apps/web/src/components/ui/Misc.tsx
- `Layout` --references--> `computeScore()`  [INFERRED]
  CLAUDE.md → packages/shared/src/score.ts

## Import Cycles
- None detected.

## Communities (60 total, 11 thin omitted)

### Community 0 - "ref_vitest"
Cohesion: 0.05
Nodes (52): createScheduledRun(), RunRow, startRun(), deleteSetting(), getSetting(), publicSettings(), putSetting(), SettingRow (+44 more)

### Community 1 - "PipelineEditor.tsx"
Cohesion: 0.06
Nodes (66): ProjectRow, runPayload(), withDraftCount(), fixed(), insertStep(), moveStep(), newId(), orderOk() (+58 more)

### Community 2 - "theme.ts"
Cohesion: 0.09
Nodes (35): themeItems(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance(), darkQuery(), DEFAULT_APPEARANCE (+27 more)

### Community 3 - "views.ts"
Cohesion: 0.09
Nodes (27): AccessClaims, actorFromClaims(), keySet(), requireActor(), resolveActor(), workspaceFor(), AppEnv, DEFAULT_WORKSPACE (+19 more)

### Community 4 - "Studio.tsx"
Cohesion: 0.14
Nodes (23): AgentLine(), AgentNode, EmptyState(), SectionLabel(), Sk(), SkLines(), StatTile(), StatTiles() (+15 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.11
Nodes (32): AngleDial(), snap(), ButtonProps, IconButtonProps, Kbd(), AccentPicker(), MiniApp(), SceneTiles() (+24 more)

### Community 6 - "lib/api.ts"
Cohesion: 0.13
Nodes (19): ChannelMatcher(), label(), Row(), Account, Activity, ActivityRun, api, ApiError (+11 more)

### Community 7 - "Button"
Cohesion: 0.23
Nodes (18): FORMAT_ICON, PostCard(), SendBackSheet(), SearchBox(), Pager(), Sheet(), ScoreBar(), useProject() (+10 more)

### Community 8 - "AiForm.tsx"
Cohesion: 0.20
Nodes (19): AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), KEY_HELP, OPTIONS, SchedulerFields() (+11 more)

### Community 9 - "api/package.json"
Cohesion: 0.07
Nodes (29): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+21 more)

### Community 10 - "outbox.ts"
Cohesion: 0.15
Nodes (19): cron(), startScheduledRuns(), postsInScheduler(), sendablePosts(), setSendError(), daysCovered(), scheduledProjects(), createRunSince() (+11 more)

### Community 11 - "postline-runner.mjs"
Cohesion: 0.08
Nodes (19): API, claudeArgs(), clip(), headers, here, log(), PROMPTS, redact() (+11 more)

### Community 12 - "PostDrawer.tsx"
Cohesion: 0.20
Nodes (18): PasteSheet(), RetryRun(), Field(), TextArea(), TextAreaProps, TextField(), TextInput(), TextInputProps (+10 more)

### Community 13 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 14 - "0001_init.sql"
Cohesion: 0.13
Nodes (26): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+18 more)

### Community 15 - "routes/api.ts"
Cohesion: 0.09
Nodes (30): accountInProject(), listProjects(), setPipeline(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents() (+22 more)

### Community 16 - "posts.ts"
Cohesion: 0.13
Nodes (34): createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail(), PostEdit (+26 more)

### Community 17 - "queries.ts"
Cohesion: 0.19
Nodes (14): Post, keys, usePost(), useStudio(), ParsedScore, parseResearch(), parseScore(), Research (+6 more)

### Community 18 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 19 - "setup.ts"
Cohesion: 0.13
Nodes (24): accountExists(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount(), listAccounts() (+16 more)

### Community 20 - "Sk"
Cohesion: 0.18
Nodes (9): SetupGate(), EmptyHero(), Ghost(), queryClient, router, BARS, Results(), ResultsGhost() (+1 more)

### Community 21 - "RunLog.tsx"
Cohesion: 0.11
Nodes (29): ICON, RunPanel(), Run, RunEvent, RunPost, fmtDayTime(), fmtTime(), useRun() (+21 more)

### Community 22 - "src/score.ts"
Cohesion: 0.18
Nodes (10): RULE_FAIL_CAP, ruleCheckSchema, SCORE_KEYS, SCORE_WEIGHTS, ScoreInput, scoreInputSchema, ScoreKey, scorePartSchema (+2 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 24 - "ProjectSettings.tsx"
Cohesion: 0.22
Nodes (16): Shared(), StepPanel(), ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft, ProjectForm() (+8 more)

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
Cohesion: 0.15
Nodes (10): currency, defaultProjectRules(), Format, FORMATS, platformLimitsSchema, PLATFORMS, PROJECT_ACCENTS, ProjectAccent (+2 more)

### Community 29 - "web/package.json"
Cohesion: 0.05
Nodes (37): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+29 more)

### Community 30 - "Button"
Cohesion: 0.26
Nodes (16): AccountsEditor(), WorkspaceForm(), Button, BrandMark(), StepBars(), useSetup(), Done(), firstOpen() (+8 more)

### Community 31 - "format.ts"
Cohesion: 0.27
Nodes (10): AgentIsland(), SHORT, WHAT, day, fmtAgo(), fmtDay(), plural(), time (+2 more)

### Community 32 - "scheduler/index.ts"
Cohesion: 0.07
Nodes (29): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+21 more)

### Community 33 - "Calendar.tsx"
Cohesion: 0.35
Nodes (11): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+3 more)

### Community 34 - "Pipelines"
Cohesion: 0.25
Nodes (8): score(), API, Pipelines, Rules Postline enforces, Shape, Step types, Templates, Where settings live

### Community 35 - "Shell.tsx"
Cohesion: 0.32
Nodes (9): NAV, Overlays(), ProjectSwitcher(), Shell(), useOverlayParam(), useShortcuts(), PostDrawer(), KEYS (+1 more)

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

### Community 41 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 42 - "IconButton"
Cohesion: 0.48
Nodes (6): IconButton, Drawer(), Frame(), FullView(), OverlayProps, useModal()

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

### Community 49 - "Misc.tsx"
Cohesion: 0.20
Nodes (12): Coverage(), dayNum(), platformName(), PLATFORMS, accentVar(), PAGE_SIZES, PageSize, ProgressBar() (+4 more)

## Knowledge Gaps
- **15 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `../../tsconfig.base.json` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 397 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `ui/index.ts` to `PipelineEditor.tsx`, `theme.ts`, `Studio.tsx`, `lib/api.ts`, `Button`, `AiForm.tsx`, `PostDrawer.tsx`, `queries.ts`, `Sk`, `RunLog.tsx`, `RunStage.tsx`, `ProjectSettings.tsx`, `web/package.json`, `Button`, `format.ts`, `Calendar.tsx`, `Shell.tsx`, `IconButton`, `Misc.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ref_vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.05292702485966319 - nodes in this community are weakly interconnected._
- **Why does `hono` connect `views.ts` to `api/package.json`, `setup.ts`, `routes/api.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `PipelineEditor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0594679186228482 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `ui/index.ts` to `PipelineEditor.tsx`, `Calendar.tsx`, `Shell.tsx`, `theme.ts`, `Studio.tsx`, `lib/api.ts`, `Button`, `AiForm.tsx`, `IconButton`, `PostDrawer.tsx`, `Misc.tsx`, `queries.ts`, `RunLog.tsx`, `RunStage.tsx`, `ProjectSettings.tsx`, `Button`, `format.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08819345661450925 - nodes in this community are weakly interconnected._