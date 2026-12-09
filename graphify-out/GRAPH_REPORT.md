# Graph Report - postline  (2026-12-09)

## Corpus Check
- 171 files · ~82,289 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 45 file(s) not represented in the graph (top: .css 40, .example 2, .jsonc 2)

## Summary
- 1153 nodes · 3279 edges · 57 communities (46 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 34 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7e488d07`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ref_vitest
- PipelineEditor.tsx
- theme.ts
- agent.ts
- Button
- ui/index.ts
- lib/api.ts
- config.ts
- AiForm.tsx
- api/package.json
- cron.ts
- postline-runner.mjs
- AccountsEditor.tsx
- package.json
- 0001_init.sql
- runs.ts
- ai-engine.ts
- pipeline.ts
- sphere.ts
- setup.ts
- pipeline-run.ts
- runView.ts
- src/score.ts
- RunStage.tsx
- ProjectSettings.tsx
- stages.ts
- shared/package.json
- compilerOptions
- shared/src/index.ts
- web/package.json
- Setup.tsx
- api/test/pipeline.test.ts
- scheduler/index.ts
- shared/test/pipeline.test.ts
- Engine
- web/tsconfig.json
- coverage.ts
- api/tsconfig.json
- Postline runner
- createSymbiote
- RunLog.tsx
- Backlog
- shared/tsconfig.json
- Ponytail
- create.md
- rescore.md
- Misc.tsx
- Routines
- session-start.sh
- README.md

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 69 edges
2. `Button` - 51 edges
3. `react` - 47 edges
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

## Communities (57 total, 11 thin omitted)

### Community 0 - "ref_vitest"
Cohesion: 0.11
Nodes (19): createScheduledRun(), startRun(), deleteSetting(), publicSettings(), putSetting(), SettingRow, asRoutine(), rules (+11 more)

### Community 1 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (31): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+23 more)

### Community 2 - "theme.ts"
Cohesion: 0.07
Nodes (44): themeItems(), AngleDial(), snap(), SettingGroup(), tabPanelProps(), Accent, ACCENTS, angleVars() (+36 more)

### Community 3 - "agent.ts"
Cohesion: 0.08
Nodes (34): AccessClaims, actorFromClaims(), keySet(), requireActor(), resolveActor(), workspaceFor(), claimLocalRun(), AppEnv (+26 more)

### Community 4 - "Button"
Cohesion: 0.06
Nodes (95): AgentIsland(), SHORT, WHAT, AgentLine(), AgentNode, CalendarGhost(), CalendarWeek(), Day() (+87 more)

### Community 5 - "ui/index.ts"
Cohesion: 0.13
Nodes (25): ProjectSwitcher(), ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch, Icon() (+17 more)

### Community 6 - "lib/api.ts"
Cohesion: 0.10
Nodes (22): ChannelMatcher(), label(), Row(), Select(), Account, Activity, ActivityRun, AiEngine (+14 more)

### Community 7 - "config.ts"
Cohesion: 0.16
Nodes (19): settingsFor(), AI_ENGINES, AiEngine, aiReady(), envRoutine(), PublicConfig, putSecret(), readInventory() (+11 more)

### Community 8 - "AiForm.tsx"
Cohesion: 0.25
Nodes (16): AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), KEY_HELP, OPTIONS, SchedulerFields() (+8 more)

### Community 9 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 10 - "cron.ts"
Cohesion: 0.31
Nodes (10): cron(), startScheduledRuns(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns(), workspacesWith(), runOutboxes() (+2 more)

### Community 11 - "postline-runner.mjs"
Cohesion: 0.05
Nodes (43): score(), API, Pipelines, Rules Postline enforces, Shape, Step types, Templates, Tools (+35 more)

### Community 12 - "AccountsEditor.tsx"
Cohesion: 0.33
Nodes (7): AccountsEditor(), IconButton, TextInput(), IconTiles(), PLATFORM_INFO, Tone, TONES

### Community 13 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 14 - "0001_init.sql"
Cohesion: 0.13
Nodes (26): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+18 more)

### Community 15 - "runs.ts"
Cohesion: 0.12
Nodes (17): addRunEvents(), getRun(), MAX_RUN_EVENTS, RunEvent, RunEventType, RunPost, RunRow, updateRun() (+9 more)

### Community 16 - "ai-engine.ts"
Cohesion: 0.11
Nodes (43): createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail(), PostEdit (+35 more)

### Community 17 - "pipeline.ts"
Cohesion: 0.13
Nodes (20): BELOW, FRESH, HOOKS, legacySchema, runToolset, short, STEP_TOOLS, StepConfig (+12 more)

### Community 18 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 19 - "setup.ts"
Cohesion: 0.07
Nodes (39): accountExists(), accountInProject(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount() (+31 more)

### Community 20 - "pipeline-run.ts"
Cohesion: 0.36
Nodes (9): runPayload(), withDraftCount(), compilePlan(), draftsPerRun(), firstOn(), pipelineProblems(), runSteps(), standingFocus() (+1 more)

### Community 21 - "runView.ts"
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 22 - "src/score.ts"
Cohesion: 0.18
Nodes (10): RULE_FAIL_CAP, ruleCheckSchema, SCORE_KEYS, SCORE_WEIGHTS, ScoreInput, scoreInputSchema, ScoreKey, scorePartSchema (+2 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 24 - "ProjectSettings.tsx"
Cohesion: 0.17
Nodes (25): PanelHead(), StepPanel(), TriggerPanel(), ProjectSettings(), Section(), SECTIONS, NamePicker(), StepTools() (+17 more)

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
Nodes (10): currency, defaultProjectRules(), Format, FORMATS, platformLimitsSchema, PLATFORMS, PROJECT_ACCENTS, ProjectAccent (+2 more)

### Community 29 - "web/package.json"
Cohesion: 0.05
Nodes (39): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+31 more)

### Community 30 - "Setup.tsx"
Cohesion: 0.25
Nodes (14): WorkspaceForm(), BrandMark(), StepBars(), useSetup(), Done(), firstOpen(), Head(), HOW (+6 more)

### Community 31 - "api/test/pipeline.test.ts"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, pipeline, save(), Project, DEFAULT_PIPELINE, Pipeline

### Community 32 - "scheduler/index.ts"
Cohesion: 0.06
Nodes (34): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+26 more)

### Community 33 - "shared/test/pipeline.test.ts"
Cohesion: 0.38
Nodes (6): isDue(), localSlot(), nextRun(), pipelineSchema, TEMPLATES, on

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

### Community 42 - "RunLog.tsx"
Cohesion: 0.20
Nodes (17): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+9 more)

### Community 43 - "Backlog"
Cohesion: 0.25
Nodes (7): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility, Shipped recently

### Community 44 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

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
Cohesion: 0.15
Nodes (16): FORMAT_ICON, PostCard(), Coverage(), dayNum(), platformName(), PLATFORMS, accentVar(), PAGE_SIZES (+8 more)

## Knowledge Gaps
- **15 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `../../tsconfig.base.json` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 396 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ref_vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.11313131313131314 - nodes in this community are weakly interconnected._
- **Should `PipelineEditor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10695187165775401 - nodes in this community are weakly interconnected._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07358156028368794 - nodes in this community are weakly interconnected._
- **Should `agent.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07822410147991543 - nodes in this community are weakly interconnected._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.05754838709677419 - nodes in this community are weakly interconnected._
- **Should `ui/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13205128205128205 - nodes in this community are weakly interconnected._