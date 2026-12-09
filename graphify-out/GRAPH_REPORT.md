# Graph Report - postline  (2026-12-09)

## Corpus Check
- 183 files · ~93,115 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 47 file(s) not represented in the graph (top: .css 42, .example 2, .jsonc 2)

## Summary
- 1247 nodes · 3561 edges · 63 communities (51 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 38 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `791aa645`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PipelineEditor.tsx
- ref_vitest
- Scheduler
- Settings.tsx
- queries.ts
- react
- web/package.json
- ui/index.ts
- routes/api.ts
- 0001_init.sql
- api/package.json
- ApiError
- server.ts
- Studio.tsx
- package.json
- Icon
- setup.ts
- agent.ts
- Button
- lib/api.ts
- Review.tsx
- views.ts
- RunLog.tsx
- ai-engine.ts
- access.ts
- main.tsx
- RunStage.tsx
- sphere.ts
- config.ts
- postline-runner.mjs
- stages.ts
- runView.ts
- routine-client.ts
- shared/package.json
- compilerOptions
- cron.ts
- Pipelines
- Driving Postline from your own agent (MCP)
- deploy-live.mjs
- Engine
- createSymbiote
- web/tsconfig.json
- coverage.ts
- guard.mjs
- api/tsconfig.json
- runClaude
- Postline runner
- CLAUDE.md
- shared/tsconfig.json
- Ponytail
- check-css.mjs
- create.md
- rescore.md
- Routines
- session-start.sh
- README.md

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 72 edges
2. `Button` - 58 edges
3. `react` - 49 edges
4. `ApiError` - 42 edges
5. `useOverlayParam()` - 30 edges
6. `PipelineEditor()` - 29 edges
7. `Review()` - 28 edges
8. `Sk()` - 27 edges
9. `toast()` - 27 edges
10. `useProject()` - 26 edges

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

## Communities (63 total, 12 thin omitted)

### Community 0 - "PipelineEditor.tsx"
Cohesion: 0.06
Nodes (68): runPayload(), withDraftCount(), fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName() (+60 more)

### Community 1 - "ref_vitest"
Cohesion: 0.08
Nodes (29): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, asRoutine(), rules, call(), NWT (+21 more)

### Community 2 - "Scheduler"
Cohesion: 0.06
Nodes (34): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), postizBase(), PostizScheduler (+26 more)

### Community 3 - "Settings.tsx"
Cohesion: 0.07
Nodes (49): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+41 more)

### Community 4 - "queries.ts"
Cohesion: 0.13
Nodes (36): AccountsEditor(), AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), KEY_HELP (+28 more)

### Community 5 - "react"
Cohesion: 0.15
Nodes (30): NAV, Overlays(), ProjectSwitcher(), Shell(), FORMAT_ICON, PostCard(), SendBackSheet(), Kbd() (+22 more)

### Community 6 - "web/package.json"
Cohesion: 0.05
Nodes (37): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+29 more)

### Community 7 - "ui/index.ts"
Cohesion: 0.12
Nodes (26): ButtonProps, IconButtonProps, Coverage(), dayNum(), platformName(), PLATFORMS, IconName, ICONS (+18 more)

### Community 8 - "routes/api.ts"
Cohesion: 0.10
Nodes (30): addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus, updateNote() (+22 more)

### Community 9 - "0001_init.sql"
Cohesion: 0.10
Nodes (30): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+22 more)

### Community 10 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 11 - "ApiError"
Cohesion: 0.15
Nodes (28): createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail(), PostEdit (+20 more)

### Community 12 - "server.ts"
Cohesion: 0.09
Nodes (28): apiFor(), capabilities, handle(), mountMcp(), PROTOCOL_VERSIONS, rpcError(), RpcRequest, rpcResult() (+20 more)

### Community 13 - "Studio.tsx"
Cohesion: 0.11
Nodes (27): AgentIsland(), SHORT, WHAT, AgentLine(), AgentNode, Studio, day, DISPLAY_TZ (+19 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 15 - "Icon"
Cohesion: 0.17
Nodes (26): PanelHead(), StepPanel(), TriggerPanel(), ProjectSettings(), Section(), SECTIONS, NamePicker(), StepTools() (+18 more)

### Community 16 - "setup.ts"
Cohesion: 0.12
Nodes (27): accountExists(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount(), listAccounts() (+19 more)

### Community 17 - "agent.ts"
Cohesion: 0.09
Nodes (23): accountInProject(), listProjects(), claimLocalRun(), parse(), plain(), plainText(), AGENT_POST_FIELDS, hits (+15 more)

### Community 18 - "Button"
Cohesion: 0.18
Nodes (24): Composer(), FILTERS, NoteRow(), NotesPanel(), Shared(), RetryRun(), Button, IconButton (+16 more)

### Community 19 - "lib/api.ts"
Cohesion: 0.09
Nodes (23): label(), Row(), LIMITS, Select(), Account, Activity, ActivityRun, AgentToken (+15 more)

### Community 20 - "Review.tsx"
Cohesion: 0.18
Nodes (23): FoldRow(), ProgressBar(), SkLines(), PlatformPreview(), RuleCheck(), ScoreBreakdown(), useAccounts(), useEditPost() (+15 more)

### Community 21 - "views.ts"
Cohesion: 0.12
Nodes (18): AppEnv, DEFAULT_WORKSPACE, Env, app, aiReady(), schedulerReady(), agent, api (+10 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.13
Nodes (19): RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run, RunEvent (+11 more)

### Community 23 - "ai-engine.ts"
Cohesion: 0.14
Nodes (22): freshNotes(), markNotesUsed(), agentContext(), getSetting(), anthropicComplete(), cap(), cleanScore(), Complete (+14 more)

### Community 24 - "access.ts"
Cohesion: 0.15
Nodes (20): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+12 more)

### Community 25 - "main.tsx"
Cohesion: 0.15
Nodes (15): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+7 more)

### Community 26 - "RunStage.tsx"
Cohesion: 0.17
Nodes (19): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+11 more)

### Community 27 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 28 - "config.ts"
Cohesion: 0.17
Nodes (18): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, envRoutine(), PublicConfig, putSecret(), readInventory() (+10 more)

### Community 29 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): BUILTIN, findSkills(), headers, here, installGuard(), log(), mcpList(), okName() (+9 more)

### Community 30 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 31 - "runView.ts"
Cohesion: 0.21
Nodes (15): ICON, buildRail(), classify(), clip(), COARSE, deriveRun(), host(), ItemKind (+7 more)

### Community 32 - "routine-client.ts"
Cohesion: 0.15
Nodes (11): ownerOnly(), RunRow, RoutineKind, credentials(), FireResult, RoutineClient, Changelog, Milestone 1: scaffold (2026-12-04) (+3 more)

### Community 33 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 34 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 35 - "cron.ts"
Cohesion: 0.29
Nodes (10): cron(), startScheduledRuns(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns(), scheduled(), What an agent can and can't do (+2 more)

### Community 36 - "Pipelines"
Cohesion: 0.22
Nodes (9): score(), API, Pipelines, Rules Postline enforces, Shape, Step types, Templates, Where settings live (+1 more)

### Community 37 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.22
Nodes (8): Can I connect without a token?, Connect, Driving Postline from your own agent (MCP), Is the token safe to keep?, Not built yet, Protocol, Tools, Why do I need a token?

### Community 38 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 40 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 41 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 42 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 44 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 45 - "runClaude"
Cohesion: 0.33
Nodes (7): API, claudeArgs(), clip(), mcpName(), redact(), runClaude(), toEvents()

### Community 46 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 47 - "CLAUDE.md"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

### Community 48 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 49 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 50 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 51 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 52 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

## Knowledge Gaps
- **15 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `../../tsconfig.base.json` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 424 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PipelineEditor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06018018018018018 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `ref_vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.07978142076502732 - nodes in this community are weakly interconnected._
- **Should `Scheduler` be split into smaller, more focused modules?**
  _Cohesion score 0.05513784461152882 - nodes in this community are weakly interconnected._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06599326599326599 - nodes in this community are weakly interconnected._