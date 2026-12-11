# Graph Report - postline  (2026-12-11)

## Corpus Check
- 210 files · ~204,655 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1572 nodes · 4416 edges · 76 communities (64 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `73548b45`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- outbox.ts
- Settings.tsx
- queries.ts
- web/package.json
- tools.ts
- Icon
- PipelineEditor.tsx
- Review.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- main.tsx
- Postline features
- package.json
- shared/src/index.ts
- access.ts
- runs.ts
- react
- lib/media.ts
- RunLog.tsx
- posts.ts
- Studio.tsx
- routes/api.ts
- sphere.ts
- AiForm.tsx
- postline-runner.mjs
- ProjectSettings.tsx
- RunStage.tsx
- pipeline.ts
- lib/api.ts
- ulid
- Setting up Postline
- shared/package.json
- compilerOptions
- Button
- toast
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- runView.ts
- PipelineSwitcher.tsx
- web/tsconfig.json
- Backlog
- Engine
- slop.ts
- guard.mjs
- api/tsconfig.json
- createSymbiote
- 2026-12-04
- Postline runner
- MediaStore
- shared/tsconfig.json
- Ponytail
- agent.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- Today.tsx
- log
- Credits
- Postline

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 81 edges
2. `Button` - 69 edges
3. `ApiError` - 55 edges
4. `react` - 51 edges
5. `toast()` - 36 edges
6. `PipelineEditor()` - 34 edges
7. `useOverlayParam()` - 30 edges
8. `call()` - 29 edges
9. `Sk()` - 29 edges
10. `Review()` - 29 edges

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

## Communities (76 total, 12 thin omitted)

### Community 0 - "outbox.ts"
Cohesion: 0.09
Nodes (24): postsInScheduler(), sendablePosts(), setSendError(), workspacesWith(), OutboxResult, runOutbox(), runOutboxes(), requireScheduler() (+16 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (45): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+37 more)

### Community 2 - "queries.ts"
Cohesion: 0.18
Nodes (20): SendBackSheet(), EmptyHero(), Ghost(), EmptyState(), SkLines(), useProject(), keys, useAccounts() (+12 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "tools.ts"
Cohesion: 0.12
Nodes (16): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, currency (+8 more)

### Community 5 - "Icon"
Cohesion: 0.14
Nodes (32): Composer(), FILTERS, NoteRow(), NotesPanel(), LibrarySheet(), PasteSheet(), AddSkillSheet(), SkillRow() (+24 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (36): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), BriefEditor(), DAY (+28 more)

### Community 7 - "Review.tsx"
Cohesion: 0.16
Nodes (24): LIMITS, PlatformPreview(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Media, Post, useEditPost() (+16 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.14
Nodes (23): FORMAT_ICON, PostCard(), ButtonProps, IconButtonProps, IconName, ICONS, accentVar(), PAGE_SIZES (+15 more)

### Community 10 - "config.ts"
Cohesion: 0.15
Nodes (22): deleteSetting(), getSetting(), settingsFor(), AI_ENGINES, AiEngine, envRoutine(), getSecret(), K (+14 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (15): AGENT_TOKEN_PREFIX, denyRequest(), getClient(), OAuthClientRow, LOOPBACK, oauth, oauthApi, origin() (+7 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.11
Nodes (27): accountExists(), accountInProject(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount() (+19 more)

### Community 14 - "main.tsx"
Cohesion: 0.16
Nodes (16): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+8 more)

### Community 15 - "Postline features"
Cohesion: 0.06
Nodes (36): Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day (+28 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "shared/src/index.ts"
Cohesion: 0.05
Nodes (50): publicSettings(), putSetting(), SettingRow, redirectMatches(), asRoutine(), rules, call(), NWT (+42 more)

### Community 18 - "access.ts"
Cohesion: 0.09
Nodes (32): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+24 more)

### Community 19 - "runs.ts"
Cohesion: 0.08
Nodes (26): ownerOnly(), addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts() (+18 more)

### Community 20 - "react"
Cohesion: 0.19
Nodes (15): NAV, Overlays(), ProjectSwitcher(), Shell(), Kbd(), IconLink(), clearAnchor(), Menu() (+7 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (47): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+39 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.16
Nodes (13): RetryRun(), RunPanel(), Run, RunEvent, RunPost, fmtTime(), events, opts (+5 more)

### Community 23 - "posts.ts"
Cohesion: 0.05
Nodes (40): EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow, Sendable (+32 more)

### Community 24 - "Studio.tsx"
Cohesion: 0.14
Nodes (24): AgentLine(), AgentNode, tabPanelProps(), Tabs(), useOverlayParam(), useStartRun(), useStudio(), RunSheet() (+16 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.06
Nodes (48): addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+40 more)

### Community 26 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 27 - "AiForm.tsx"
Cohesion: 0.17
Nodes (22): AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), KEY_HELP, OPTIONS, SchedulerFields() (+14 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "ProjectSettings.tsx"
Cohesion: 0.20
Nodes (18): TriggerPanel(), ProjectSettings(), Section(), SECTIONS, lines(), ProjectDraft, ProjectForm(), Field() (+10 more)

### Community 30 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.07
Nodes (60): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), createRunSince(), startRun(), timeOutStaleRuns() (+52 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.09
Nodes (25): ChannelMatcher(), label(), Row(), Select(), Account, Activity, ActivityRun, AgentToken (+17 more)

### Community 33 - "ulid"
Cohesion: 0.16
Nodes (17): agentTokenFor(), AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients() (+9 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "Button"
Cohesion: 0.22
Nodes (17): AccountsEditor(), WorkspaceForm(), Button, BrandMark(), StepBars(), Connect(), Done(), firstOpen() (+9 more)

### Community 38 - "toast"
Cohesion: 0.24
Nodes (14): CopyField(), FoldRow(), toast(), AgentsSection(), ConnectSheet(), KEY, NewTokenSheet(), SERVER (+6 more)

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.17
Nodes (12): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+4 more)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, Data, MCP server, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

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
Cohesion: 0.21
Nodes (15): ICON, buildRail(), classify(), clip(), COARSE, deriveRun(), host(), ItemKind (+7 more)

### Community 47 - "PipelineSwitcher.tsx"
Cohesion: 0.24
Nodes (11): DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), DISPLAY_TZ, fmtDayTime(), useCreatePipeline() (+3 more)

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
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "MediaStore"
Cohesion: 0.17
Nodes (8): MediaStore, Media storage, Shipped recently, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "agent.ts"
Cohesion: 0.12
Nodes (39): getMedia(), markNotesUsed(), createPost(), editPost(), getPost(), setScore(), transition(), agentContext() (+31 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 74 - "Today.tsx"
Cohesion: 0.16
Nodes (19): AgentIsland(), SHORT, WHAT, Coverage(), dayNum(), platformName(), PLATFORMS, SectionLabel() (+11 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 535 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `outbox.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09371980676328502 - nodes in this community are weakly interconnected._
- **Why does `Architecture` connect `Architecture` to `outbox.ts`, `MediaStore`, `posts.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07020408163265306 - nodes in this community are weakly interconnected._
- **Why does `Step types` connect `Pipelines` to `sphere.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._