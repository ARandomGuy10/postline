# Graph Report - postline  (2026-12-12)

## Corpus Check
- 234 files · ~246,873 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 52 file(s) not represented in the graph (top: .css 47, .example 2, .jsonc 2)

## Summary
- 1765 nodes · 5088 edges · 86 communities (73 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fa27cf3b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- Settings.tsx
- server.ts
- web/package.json
- ProjectSettings.tsx
- Calendar.tsx
- PipelineEditor.tsx
- sphere.ts
- 0001_init.sql
- ui/index.ts
- PipelineSwitcher.tsx
- ulid
- api/package.json
- setup.ts
- react
- Postline features
- package.json
- ref_vitest
- views.ts
- cron.ts
- config.ts
- lib/media.ts
- Overlay.tsx
- StepSkills.tsx
- Making Claude work your way
- topups.test.ts
- react
- Button
- postline-runner.mjs
- toast
- ref_cloudflare_workers
- pipeline.ts
- NWT
- Every day
- Setting up Postline
- shared/package.json
- compilerOptions
- RunStage.tsx
- StepTools.tsx
- README.md
- How Postline is sold
- Architecture
- Pipelines
- runner-offline.test.ts
- Commands
- Making it yours
- runView.ts
- call
- web/tsconfig.json
- Shell.tsx
- server.ts
- RunSheet.tsx
- api/tsconfig.json
- Studio.tsx
- Postline runner
- CLAUDE.md
- shared/tsconfig.json
- Postline
- Ponytail
- agent.ts
- main.tsx
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- db/metrics.ts
- Backlog
- oauth.test.ts
- Credits
- api/test/skills.test.ts
- coverage.ts
- ref_vitest
- src/skills.ts
- manual-posts.test.ts
- Engine
- guard.mjs
- RunSheet.tsx
- scripts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 86 edges
2. `Button` - 73 edges
3. `ApiError` - 58 edges
4. `react` - 55 edges
5. `toast()` - 39 edges
6. `PipelineEditor()` - 38 edges
7. `call()` - 34 edges
8. `Sk()` - 31 edges
9. `SkLines()` - 31 edges
10. `Review()` - 31 edges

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

## Communities (86 total, 13 thin omitted)

### Community 0 - "Button"
Cohesion: 0.13
Nodes (26): AccountsEditor(), WorkspaceForm(), Button, BrandMark(), Sk(), StepBars(), Toaster(), api (+18 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (39): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+31 more)

### Community 2 - "server.ts"
Cohesion: 0.05
Nodes (51): checksFor(), apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS (+43 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "ProjectSettings.tsx"
Cohesion: 0.22
Nodes (17): factLines(), ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft, ProjectForm(), Field() (+9 more)

### Community 5 - "Calendar.tsx"
Cohesion: 0.35
Nodes (11): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+3 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (40): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), BriefEditor(), DAY (+32 more)

### Community 7 - "sphere.ts"
Cohesion: 0.14
Nodes (29): LIMITS, PlatformPreview(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, keys (+21 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.06
Nodes (42): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+34 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.09
Nodes (40): NAV, Overlays(), ProjectSwitcher(), Shell(), ButtonProps, IconButtonProps, Kbd(), AccentPicker() (+32 more)

### Community 10 - "PipelineSwitcher.tsx"
Cohesion: 0.26
Nodes (11): DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), TextInput(), displayTz(), useCreatePipeline() (+3 more)

### Community 11 - "ulid"
Cohesion: 0.20
Nodes (10): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+2 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.09
Nodes (33): accountExists(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount() (+25 more)

### Community 14 - "react"
Cohesion: 0.14
Nodes (30): FORMAT_ICON, PostCard(), ResultRow(), SendBackSheet(), EmptyHero(), Ghost(), SearchBox(), Pager() (+22 more)

### Community 15 - "Postline features"
Cohesion: 0.13
Nodes (15): Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Images and video, Postline features, Results (+7 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.09
Nodes (25): addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+17 more)

### Community 18 - "views.ts"
Cohesion: 0.08
Nodes (36): AccessClaims, AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), ownerOnly(), requireActor(), resolveActor() (+28 more)

### Community 19 - "cron.ts"
Cohesion: 0.09
Nodes (36): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+28 more)

### Community 20 - "config.ts"
Cohesion: 0.08
Nodes (40): insertMetrics(), postsDueForMetrics(), postsInScheduler(), scheduledPerChannel(), sendablePosts(), setSendError(), getSetting(), settingsFor() (+32 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.06
Nodes (59): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+51 more)

### Community 22 - "Overlay.tsx"
Cohesion: 0.17
Nodes (19): RetryRun(), ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal() (+11 more)

### Community 23 - "StepSkills.tsx"
Cohesion: 0.29
Nodes (10): AddSkillSheet(), skillNames(), SkillRow(), SkillSheet(), StepSkills(), useAddSkill(), useDeleteSkill(), useSkills() (+2 more)

### Community 24 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Making Claude work your way, Skills, Slop check, Start a run by hand, Step tools, Studio: Live, Studio: Notes (+3 more)

### Community 25 - "topups.test.ts"
Cohesion: 0.20
Nodes (7): local, NOW, off, reels, text, DEFAULT_PIPELINE, writePipelines()

### Community 26 - "react"
Cohesion: 0.20
Nodes (8): local, MONDAY_0830_AMS, Need, Out, pipeline, save(), V, History

### Community 27 - "Button"
Cohesion: 0.05
Nodes (63): PostListQuery, TransitionInput, AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel() (+55 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "toast"
Cohesion: 0.27
Nodes (14): Composer(), FILTERS, NoteRow(), NotesPanel(), IconButton, CopyField(), FoldRow(), toast() (+6 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (51): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), BELOW (+43 more)

### Community 32 - "NWT"
Cohesion: 0.32
Nodes (5): NWT, asAgent(), rpc(), tool(), configured

### Community 33 - "Every day"
Cohesion: 0.25
Nodes (8): Board, Calendar, Every day, Project switcher, Review, Search, The post drawer, Today

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "RunStage.tsx"
Cohesion: 0.05
Nodes (62): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+54 more)

### Community 38 - "StepTools.tsx"
Cohesion: 0.29
Nodes (6): TOOL_ICON, STEP_TOOLS, StepConfig, StepTool, TOOL_NAME, toolRefSchema

### Community 40 - "How Postline is sold"
Cohesion: 0.33
Nodes (5): runs(), Data, How Postline is sold, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, MCP server, Pieces, Scheduler adapters, The big picture, The dashboard, The post lifecycle (+2 more)

### Community 42 - "Pipelines"
Cohesion: 0.13
Nodes (15): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+7 more)

### Community 43 - "runner-offline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "Making it yours"
Cohesion: 0.40
Nodes (5): Appearance, Keyboard, Making it yours, Phone, Projects

### Community 47 - "call"
Cohesion: 0.27
Nodes (9): call(), addNote(), json(), list(), Note, at, post(), post() (+1 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Shell.tsx"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 50 - "server.ts"
Cohesion: 0.09
Nodes (28): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken() (+20 more)

### Community 52 - "RunSheet.tsx"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Studio.tsx"
Cohesion: 0.10
Nodes (36): AgentIsland(), SHORT, WHAT, AgentLine(), AgentNode, SetupGate(), EmptyState(), SectionLabel() (+28 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "CLAUDE.md"
Cohesion: 0.33
Nodes (4): Code graph (graphify) and ponytail, Commands, Layout, UI rules (check every screen before showing it)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "agent.ts"
Cohesion: 0.06
Nodes (65): addLearnings(), resultsTable(), weekOf(), approvedNeedingMedia(), createPost(), EDIT_COLUMNS, editPost(), getPost() (+57 more)

### Community 62 - "main.tsx"
Cohesion: 0.17
Nodes (8): publicSettings(), putSetting(), SettingRow, Complete, WS, local, postedWithNumbers(), SAT_9

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.07
Nodes (32): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), markNotesUsed(), NoteRow (+24 more)

### Community 74 - "db/metrics.ts"
Cohesion: 0.05
Nodes (45): actorFromClaims(), COLS, latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow (+37 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "api/test/skills.test.ts"
Cohesion: 0.47
Nodes (4): add(), json(), savePipeline(), SkillOut

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "ref_vitest"
Cohesion: 0.17
Nodes (3): asRoutine(), seedPost(), seedOtherWorkspace()

### Community 82 - "src/skills.ts"
Cohesion: 0.09
Nodes (27): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+19 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "Engine"
Cohesion: 0.36
Nodes (7): dayList(), PIPELINE_VERSION_ACTIONS, pipelineChanges(), stepLabel(), when(), STEP_INFO, WEEKDAYS

### Community 86 - "guard.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 88 - "RunSheet.tsx"
Cohesion: 0.20
Nodes (16): SettingGroup(), Segmented(), Select(), tzCity(), RunSheet(), AppearanceTab(), fmtBytes(), fmtCount() (+8 more)

### Community 89 - "scripts"
Cohesion: 0.43
Nodes (6): HistorySheet(), savedByLabel(), what(), PipelineVersion, usePipelineVersions(), Pipeline

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 583 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Postline features` connect `Postline features` to `Making Claude work your way`, `Every day`, `Making it yours`, `README.md`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.13277310924369748 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `RunSheet.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07641196013289037 - nodes in this community are weakly interconnected._
- **Should `server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05310734463276836 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._