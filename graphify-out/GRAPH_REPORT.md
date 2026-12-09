# Graph Report - postline  (2026-12-09)

## Corpus Check
- 197 files · ~163,447 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 47 file(s) not represented in the graph (top: .css 42, .example 2, .jsonc 2)

## Summary
- 1406 nodes · 3904 edges · 74 communities (63 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3ce100be`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- cron.ts
- web/package.json
- server.ts
- Button
- PipelineEditor.tsx
- Review.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- posts.ts
- api/package.json
- setup.ts
- main.tsx
- Postline features
- package.json
- ref_vitest
- access.ts
- ApiError
- Shell.tsx
- RunStage.tsx
- RunLog.tsx
- runView.ts
- Studio.tsx
- routes/api.ts
- sphere.ts
- StepPanel
- postline-runner.mjs
- views.ts
- StepSkills.tsx
- pipeline.ts
- lib/api.ts
- agent.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- ai-engine.ts
- CalendarWeek.tsx
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- queries.ts
- Commands
- deploy-live.mjs
- db/skills.ts
- Engine
- web/tsconfig.json
- Backlog
- coverage.ts
- slop.ts
- guard.mjs
- api/tsconfig.json
- createSymbiote
- 2026-12-04
- Postline runner
- How Postline is sold
- shared/tsconfig.json
- Postline
- Ponytail
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- log
- Credits

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 76 edges
2. `Button` - 64 edges
3. `react` - 50 edges
4. `ApiError` - 44 edges
5. `PipelineEditor()` - 30 edges
6. `toast()` - 30 edges
7. `useOverlayParam()` - 30 edges
8. `Review()` - 29 edges
9. `Sk()` - 27 edges
10. `IconButton` - 26 edges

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

## Communities (74 total, 11 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.09
Nodes (21): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+13 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (40): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+32 more)

### Community 2 - "cron.ts"
Cohesion: 0.24
Nodes (15): cron(), startScheduledRuns(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns(), skillLookup(), runPayload() (+7 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "server.ts"
Cohesion: 0.06
Nodes (43): PostListQuery, TransitionInput, apiFor(), capabilities, handle(), mountMcp(), PROTOCOL_VERSIONS, rpcError() (+35 more)

### Community 5 - "Button"
Cohesion: 0.17
Nodes (32): Composer(), FILTERS, NoteRow(), NotesPanel(), PasteSheet(), Button, IconButton, CopyField() (+24 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.12
Nodes (27): insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS, HOURS (+19 more)

### Community 7 - "Review.tsx"
Cohesion: 0.15
Nodes (22): LIMITS, PlatformPreview(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Media, Post, usePost() (+14 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.09
Nodes (32): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+24 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.11
Nodes (29): AccountsEditor(), Row(), ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch (+21 more)

### Community 10 - "config.ts"
Cohesion: 0.13
Nodes (25): deleteSetting(), getSetting(), SettingRow, settingsFor(), anthropicComplete(), completeFor(), AI_ENGINES, AiEngine (+17 more)

### Community 11 - "posts.ts"
Cohesion: 0.16
Nodes (22): createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail(), PostEdit (+14 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.12
Nodes (27): accountExists(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount(), listAccounts() (+19 more)

### Community 14 - "main.tsx"
Cohesion: 0.15
Nodes (22): CalendarGhost(), weekStart(), SetupGate(), EmptyHero(), Ghost(), Toaster(), useOverlayParam(), useProject() (+14 more)

### Community 15 - "Postline features"
Cohesion: 0.06
Nodes (35): Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day (+27 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.08
Nodes (32): MAX_RUN_EVENTS, publicSettings(), putSetting(), asRoutine(), rules, call(), NWT, seedPost() (+24 more)

### Community 18 - "access.ts"
Cohesion: 0.11
Nodes (26): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+18 more)

### Community 19 - "ApiError"
Cohesion: 0.09
Nodes (27): ownerOnly(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+19 more)

### Community 20 - "Shell.tsx"
Cohesion: 0.22
Nodes (12): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), Kbd() (+4 more)

### Community 21 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.20
Nodes (15): ICON, RunPanel(), day, DISPLAY_TZ, fmtDayTime(), fmtTime(), time, useRun() (+7 more)

### Community 23 - "runView.ts"
Cohesion: 0.15
Nodes (17): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+9 more)

### Community 24 - "Studio.tsx"
Cohesion: 0.10
Nodes (33): AgentLine(), AgentNode, Coverage(), dayNum(), platformName(), PLATFORMS, SectionLabel(), Sk() (+25 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.11
Nodes (22): addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), markNotesUsed(), NoteRow, notesForPost() (+14 more)

### Community 26 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 27 - "StepPanel"
Cohesion: 0.15
Nodes (23): fixed(), NotesStepBody(), PanelHead(), Shared(), StepPanel(), TriggerPanel(), ProjectSettings(), skillNames() (+15 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "views.ts"
Cohesion: 0.15
Nodes (12): app, aiReady(), schedulerReady(), agent, api, setup, Acc, HORIZON_DAYS (+4 more)

### Community 30 - "StepSkills.tsx"
Cohesion: 0.11
Nodes (23): AddSkillSheet(), SkillRow(), SkillSheet(), StepSkills(), SkillItem, useAddSkill(), useDeleteSkill(), useSkills() (+15 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.12
Nodes (29): BriefEditor(), BELOW, compilePlan(), defaultStepBrief(), FRESH, HOOKS, isDue(), legacySchema (+21 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.06
Nodes (65): Section(), SECTIONS, AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher() (+57 more)

### Community 33 - "agent.ts"
Cohesion: 0.17
Nodes (12): accountInProject(), listProjects(), parse(), plain(), plainText(), AGENT_POST_FIELDS, hits, newPost (+4 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.13
Nodes (15): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+7 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "ai-engine.ts"
Cohesion: 0.12
Nodes (25): setScore(), agentContext(), cap(), cleanScore(), Complete, DEFAULT_MODEL, draftOut, DraftResult (+17 more)

### Community 38 - "CalendarWeek.tsx"
Cohesion: 0.25
Nodes (12): CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, FORMAT_ICON, PostCard() (+4 more)

### Community 39 - "README.md"
Cohesion: 0.20
Nodes (6): 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Scheduler adapters (`apps/api/src/scheduler/`), Verified against current docs, Routines, Running them on your own computer instead

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (10): scheduled(), Can I connect without a token?, Connect, Driving Postline from your own agent (MCP), Is the token safe to keep?, Not built yet, Protocol, Tools (+2 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard, The post lifecycle (+2 more)

### Community 42 - "Pipelines"
Cohesion: 0.20
Nodes (10): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+2 more)

### Community 43 - "queries.ts"
Cohesion: 0.26
Nodes (7): RetryRun(), SendBackSheet(), TextField(), keys, useEditPost(), useRetryRun(), react

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 46 - "db/skills.ts"
Cohesion: 0.19
Nodes (14): builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut, SkillRow (+6 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.25
Nodes (7): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility, Shipped recently

### Community 50 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 51 - "slop.ts"
Cohesion: 0.33
Nodes (6): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, slopBrief(), SlopFlag

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 55 - "2026-12-04"
Cohesion: 0.33
Nodes (6): 2026-12-04, Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler is pluggable (differs from the spec)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "How Postline is sold"
Cohesion: 0.33
Nodes (5): How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

## Knowledge Gaps
- **15 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `../../tsconfig.base.json` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 494 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08503401360544217 - nodes in this community are weakly interconnected._
- **Why does `react` connect `queries.ts` to `lib/api.ts`, `Settings.tsx`, `web/package.json`, `Button`, `CalendarWeek.tsx`, `PipelineEditor.tsx`, `Review.tsx`, `ui/index.ts`, `main.tsx`, `Shell.tsx`, `RunStage.tsx`, `RunLog.tsx`, `Studio.tsx`, `StepPanel`, `StepSkills.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07822410147991543 - nodes in this community are weakly interconnected._
- **Why does `Step types` connect `Pipelines` to `sphere.ts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._