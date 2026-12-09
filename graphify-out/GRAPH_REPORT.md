# Graph Report - postline  (2026-12-09)

## Corpus Check
- 185 files · ~94,137 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 47 file(s) not represented in the graph (top: .css 42, .example 2, .jsonc 2)

## Summary
- 1257 nodes · 3588 edges · 59 communities (48 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 38 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `305e7f03`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- pipeline.ts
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
- ai-engine.ts
- Button
- PipelineEditor.tsx
- Review.tsx
- views.ts
- StepTools.tsx
- slop.ts
- access.ts
- main.tsx
- RunStage.tsx
- config.ts
- postline-runner.mjs
- stages.ts
- routine-client.ts
- shared/package.json
- compilerOptions
- runs.ts
- Pipelines
- Driving Postline from your own agent (MCP)
- deploy-live.mjs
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
1. `Icon()` - 73 edges
2. `Button` - 58 edges
3. `react` - 49 edges
4. `ApiError` - 42 edges
5. `useOverlayParam()` - 30 edges
6. `PipelineEditor()` - 29 edges
7. `Review()` - 29 edges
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

## Communities (59 total, 11 thin omitted)

### Community 0 - "pipeline.ts"
Cohesion: 0.11
Nodes (36): runPayload(), withDraftCount(), projectOut(), BELOW, compilePlan(), DEFAULT_PIPELINE, draftsPerRun(), firstOn() (+28 more)

### Community 1 - "ref_vitest"
Cohesion: 0.08
Nodes (28): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, asRoutine(), rules, call(), NWT (+20 more)

### Community 2 - "Scheduler"
Cohesion: 0.06
Nodes (34): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), postizBase(), PostizScheduler (+26 more)

### Community 3 - "Settings.tsx"
Cohesion: 0.06
Nodes (54): themeItems(), RetryRun(), AngleDial(), snap(), AccentPicker(), SettingGroup(), Run, fmtDayTime() (+46 more)

### Community 4 - "queries.ts"
Cohesion: 0.07
Nodes (63): AccountsEditor(), AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label() (+55 more)

### Community 5 - "react"
Cohesion: 0.19
Nodes (22): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), Kbd() (+14 more)

### Community 6 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 7 - "ui/index.ts"
Cohesion: 0.10
Nodes (29): ButtonProps, IconButtonProps, MiniApp(), SceneTiles(), Swatch, TextAreaProps, TextInputProps, IconName (+21 more)

### Community 8 - "routes/api.ts"
Cohesion: 0.09
Nodes (28): addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus, updateNote() (+20 more)

### Community 9 - "0001_init.sql"
Cohesion: 0.10
Nodes (30): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+22 more)

### Community 10 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 11 - "ApiError"
Cohesion: 0.17
Nodes (26): createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail(), PostEdit (+18 more)

### Community 12 - "server.ts"
Cohesion: 0.09
Nodes (28): apiFor(), capabilities, handle(), mountMcp(), PROTOCOL_VERSIONS, rpcError(), RpcRequest, rpcResult() (+20 more)

### Community 13 - "Studio.tsx"
Cohesion: 0.10
Nodes (31): AgentLine(), AgentNode, Coverage(), dayNum(), platformName(), PLATFORMS, SectionLabel(), StatTile() (+23 more)

### Community 14 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 15 - "Icon"
Cohesion: 0.20
Nodes (17): TriggerPanel(), ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft, ProjectForm(), Field() (+9 more)

### Community 16 - "setup.ts"
Cohesion: 0.13
Nodes (25): accountExists(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount(), listAccounts() (+17 more)

### Community 17 - "ai-engine.ts"
Cohesion: 0.10
Nodes (24): freshNotes(), markNotesUsed(), agentContext(), cap(), cleanScore(), Complete, DEFAULT_MODEL, draftOut (+16 more)

### Community 18 - "Button"
Cohesion: 0.18
Nodes (26): Composer(), FILTERS, NoteRow(), NotesPanel(), PasteSheet(), Button, IconButton, CopyField() (+18 more)

### Community 19 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (32): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+24 more)

### Community 20 - "Review.tsx"
Cohesion: 0.14
Nodes (30): FORMAT_ICON, PostCard(), Icon(), StageLabel(), LIMITS, PlatformPreview(), RuleCheck(), ScoreBar() (+22 more)

### Community 21 - "views.ts"
Cohesion: 0.15
Nodes (12): app, aiReady(), schedulerReady(), agent, api, setup, Acc, HORIZON_DAYS (+4 more)

### Community 22 - "StepTools.tsx"
Cohesion: 0.27
Nodes (9): NamePicker(), StepTools(), TOOL_ICON, Chip(), STEP_TOOLS, StepConfig, StepTool, TOOL_NAME (+1 more)

### Community 23 - "slop.ts"
Cohesion: 0.40
Nodes (5): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, SlopFlag

### Community 24 - "access.ts"
Cohesion: 0.14
Nodes (22): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+14 more)

### Community 25 - "main.tsx"
Cohesion: 0.15
Nodes (18): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+10 more)

### Community 26 - "RunStage.tsx"
Cohesion: 0.05
Nodes (65): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+57 more)

### Community 28 - "config.ts"
Cohesion: 0.12
Nodes (28): deleteSetting(), getSetting(), settingsFor(), anthropicComplete(), completeFor(), AI_ENGINES, AiEngine, envRoutine() (+20 more)

### Community 29 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (17): BUILTIN, findSkills(), headers, here, installGuard(), log(), mcpList(), okName() (+9 more)

### Community 30 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 32 - "routine-client.ts"
Cohesion: 0.14
Nodes (13): RunRow, Env, RoutineKind, credentials(), FireResult, RoutineClient, Cloudflare, Env (+5 more)

### Community 33 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 34 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 35 - "runs.ts"
Cohesion: 0.13
Nodes (22): cron(), startScheduledRuns(), daysCovered(), scheduledProjects(), addRunEvents(), claimLocalRun(), countRunPosts(), createRunSince() (+14 more)

### Community 36 - "Pipelines"
Cohesion: 0.22
Nodes (9): score(), API, Pipelines, Rules Postline enforces, Shape, Step types, Templates, Where settings live (+1 more)

### Community 37 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.22
Nodes (8): Can I connect without a token?, Connect, Driving Postline from your own agent (MCP), Is the token safe to keep?, Not built yet, Protocol, Tools, Why do I need a token?

### Community 38 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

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
Cohesion: 0.20
Nodes (8): ownerOnly(), scheduled(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it), What an agent can and can't do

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 427 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `pipeline.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1064102564102564 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `ref_vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.08135593220338982 - nodes in this community are weakly interconnected._
- **Should `Scheduler` be split into smaller, more focused modules?**
  _Cohesion score 0.05513784461152882 - nodes in this community are weakly interconnected._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06271186440677966 - nodes in this community are weakly interconnected._