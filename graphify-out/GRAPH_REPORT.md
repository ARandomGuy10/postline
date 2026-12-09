# Graph Report - postline  (2026-12-09)

## Corpus Check
- 197 files · ~161,425 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 47 file(s) not represented in the graph (top: .css 42, .example 2, .jsonc 2)

## Summary
- 1402 nodes · 3887 edges · 79 communities (67 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fcdebf6b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- ProjectSettings.tsx
- web/package.json
- server.ts
- Button
- PipelineEditor.tsx
- Icon
- 0001_init.sql
- ui/index.ts
- config.ts
- ApiError
- api/package.json
- setup.ts
- main.tsx
- Postline features
- package.json
- ref_vitest
- access.ts
- runs.ts
- Shell.tsx
- RunStage.tsx
- RunLog.tsx
- runView.ts
- Studio.tsx
- routes/api.ts
- sphere.ts
- StepTools.tsx
- postline-runner.mjs
- stages.ts
- src/skills.ts
- pipeline.ts
- lib/api.ts
- agent.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- ai-engine.ts
- shared/src/index.ts
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- ulid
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
- call
- Postline runner
- How Postline is sold
- shared/tsconfig.json
- Postline
- Ponytail
- Choice.tsx
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- Making Claude work your way
- Every day
- log
- api/test/skills.test.ts
- Changelog
- Credits

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 75 edges
2. `Button` - 62 edges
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
- `Sell-ready checklist (self-hosted)` --references--> `SetupGate()`  [INFERRED]
  docs/PRODUCT.md → apps/web/src/components/SetupGate.tsx

## Import Cycles
- None detected.

## Communities (79 total, 12 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.07
Nodes (31): getSecret(), BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare() (+23 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.09
Nodes (31): themeItems(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance(), darkQuery(), DEFAULT_APPEARANCE (+23 more)

### Community 2 - "ProjectSettings.tsx"
Cohesion: 0.22
Nodes (17): TriggerPanel(), ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft, ProjectForm(), Field() (+9 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "server.ts"
Cohesion: 0.08
Nodes (31): apiFor(), capabilities, handle(), mountMcp(), PROTOCOL_VERSIONS, rpcError(), RpcRequest, rpcResult() (+23 more)

### Community 5 - "Button"
Cohesion: 0.14
Nodes (36): Composer(), FILTERS, NoteRow(), NotesPanel(), PasteSheet(), AddSkillSheet(), SkillRow(), SkillSheet() (+28 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (33): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+25 more)

### Community 7 - "Icon"
Cohesion: 0.17
Nodes (26): Icon(), FoldRow(), ProgressBar(), LIMITS, PlatformPreview(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+18 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.09
Nodes (32): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+24 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.14
Nodes (20): ButtonProps, IconButtonProps, TextAreaProps, TextInputProps, IconName, ICONS, clearAnchor(), MenuItem (+12 more)

### Community 10 - "config.ts"
Cohesion: 0.16
Nodes (19): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, envRoutine(), K, PublicConfig, putSecret() (+11 more)

### Community 11 - "ApiError"
Cohesion: 0.15
Nodes (28): createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail(), PostEdit (+20 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.08
Nodes (40): ownerOnly(), cron(), startScheduledRuns(), agentTokenFor(), AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken() (+32 more)

### Community 14 - "main.tsx"
Cohesion: 0.11
Nodes (33): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+25 more)

### Community 15 - "Postline features"
Cohesion: 0.12
Nodes (17): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+9 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.15
Nodes (5): asRoutine(), rules, NWT, seedPost(), configured

### Community 18 - "access.ts"
Cohesion: 0.08
Nodes (33): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+25 more)

### Community 19 - "runs.ts"
Cohesion: 0.10
Nodes (23): addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns(), MAX_RUN_EVENTS (+15 more)

### Community 20 - "Shell.tsx"
Cohesion: 0.22
Nodes (13): NAV, Overlays(), ProjectSwitcher(), Shell(), Kbd(), IconLink(), Menu(), useRun() (+5 more)

### Community 21 - "RunStage.tsx"
Cohesion: 0.16
Nodes (21): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+13 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.26
Nodes (10): ICON, RunPanel(), FullView(), fmtTime(), ItemKind, RUN_STAGES, setAppearance(), ICON (+2 more)

### Community 23 - "runView.ts"
Cohesion: 0.15
Nodes (17): Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+9 more)

### Community 24 - "Studio.tsx"
Cohesion: 0.08
Nodes (42): AgentIsland(), SHORT, WHAT, AgentLine(), AgentNode, Coverage(), dayNum(), platformName() (+34 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.14
Nodes (17): addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus, updateNote() (+9 more)

### Community 26 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 27 - "StepTools.tsx"
Cohesion: 0.27
Nodes (9): NamePicker(), StepTools(), TOOL_ICON, Chip(), STEP_TOOLS, StepConfig, StepTool, TOOL_NAME (+1 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.11
Nodes (36): ProjectRow, skillLookup(), runPayload(), withDraftCount(), BELOW, compilePlan(), draftsPerRun(), firstOn() (+28 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.07
Nodes (61): AccountsEditor(), AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label() (+53 more)

### Community 33 - "agent.ts"
Cohesion: 0.18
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
Cohesion: 0.11
Nodes (22): freshNotes(), markNotesUsed(), agentContext(), cap(), cleanScore(), Complete, DEFAULT_MODEL, draftOut (+14 more)

### Community 38 - "shared/src/index.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, pipeline, save() (+2 more)

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (10): scheduled(), Can I connect without a token?, Connect, Driving Postline from your own agent (MCP), Is the token safe to keep?, Not built yet, Protocol, Tools (+2 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard, The post lifecycle (+2 more)

### Community 42 - "Pipelines"
Cohesion: 0.20
Nodes (10): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+2 more)

### Community 43 - "ulid"
Cohesion: 0.22
Nodes (8): startRun(), getSetting(), publicSettings(), putSetting(), SettingRow, WS, seedOtherWorkspace(), ulid()

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 46 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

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

### Community 55 - "call"
Cohesion: 0.24
Nodes (10): createScheduledRun(), call(), addNote(), json(), list(), Note, at, post() (+2 more)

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

### Community 61 - "Choice.tsx"
Cohesion: 0.25
Nodes (9): AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), Swatch, AppearanceTab(), LookPreview() (+1 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "Making Claude work your way"
Cohesion: 0.20
Nodes (10): Making Claude work your way, Skills, Slop check, Start a run by hand, Step tools, Studio: Live, Studio: Notes, Studio: Pipeline (+2 more)

### Community 74 - "Every day"
Cohesion: 0.25
Nodes (8): Board, Calendar, Every day, Project switcher, Review, Search, The post drawer, Today

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "api/test/skills.test.ts"
Cohesion: 0.47
Nodes (4): add(), json(), savePipeline(), SkillOut

### Community 77 - "Changelog"
Cohesion: 0.40
Nodes (4): Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard, Milestone 3: routine API (2026-12-04)

## Knowledge Gaps
- **15 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `../../tsconfig.base.json` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 494 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06599326599326599 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ui/index.ts` to `lib/api.ts`, `Settings.tsx`, `ProjectSettings.tsx`, `web/package.json`, `Button`, `PipelineEditor.tsx`, `Icon`, `main.tsx`, `Shell.tsx`, `RunStage.tsx`, `RunLog.tsx`, `Studio.tsx`, `StepTools.tsx`, `Choice.tsx`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Why does `Postline features` connect `Postline features` to `Making Claude work your way`, `Every day`, `README.md`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._