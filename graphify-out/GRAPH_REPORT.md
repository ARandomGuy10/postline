# Graph Report - postline  (2026-12-11)

## Corpus Check
- 212 files · ~210,095 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1593 nodes · 4479 edges · 88 communities (76 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e7d508c6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Scheduler
- Settings.tsx
- react
- web/package.json
- tools.ts
- StepSkills.tsx
- PipelineEditor.tsx
- Review.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- Calendar.tsx
- Postline features
- package.json
- ref_vitest
- access.ts
- cron.ts
- lib/api.ts
- lib/media.ts
- RunLog.tsx
- stages.ts
- pipeline-run.ts
- routes/api.ts
- RunStage.tsx
- outbox.ts
- postline-runner.mjs
- runner-offline.test.ts
- src/skills.ts
- pipeline.ts
- lib/api.ts
- ai-engine.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- sphere.ts
- api/test/skills.test.ts
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- db/skills.ts
- StepTools.tsx
- web/tsconfig.json
- Backlog
- coverage.ts
- slop.ts
- guard.mjs
- api/tsconfig.json
- runView.ts
- 2026-12-04
- Postline runner
- How Postline is sold
- shared/tsconfig.json
- src/skills.ts
- Ponytail
- agent.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- cron.ts
- Studio.tsx
- log
- db/skills.ts
- api/src/index.ts
- Credits
- call
- runner-offline.test.ts
- Postline
- views.ts
- oauth.test.ts
- api/test/pipeline.test.ts
- coverage.ts
- media.test.ts
- 7. Optional extras

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 81 edges
2. `Button` - 69 edges
3. `ApiError` - 55 edges
4. `react` - 51 edges
5. `toast()` - 36 edges
6. `PipelineEditor()` - 34 edges
7. `call()` - 31 edges
8. `useOverlayParam()` - 30 edges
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

## Communities (88 total, 12 thin omitted)

### Community 0 - "Scheduler"
Cohesion: 0.14
Nodes (13): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+5 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (44): themeItems(), AngleDial(), snap(), SettingGroup(), Accent, ACCENTS, angleVars(), Appearance (+36 more)

### Community 2 - "react"
Cohesion: 0.22
Nodes (20): FILTERS, NotesPanel(), FORMAT_ICON, PostCard(), SendBackSheet(), SearchBox(), EmptyState(), Pager() (+12 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (37): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+29 more)

### Community 4 - "tools.ts"
Cohesion: 0.11
Nodes (17): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, currency (+9 more)

### Community 5 - "StepSkills.tsx"
Cohesion: 0.27
Nodes (12): LibrarySheet(), TemplatesSheet(), AddSkillSheet(), SkillRow(), SkillSheet(), StepSkills(), TextInput(), Sheet() (+4 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.12
Nodes (33): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HandoffField() (+25 more)

### Community 7 - "Review.tsx"
Cohesion: 0.17
Nodes (23): PlatformPreview(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, keys, useEditPost(), usePost() (+15 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.10
Nodes (35): ButtonProps, IconButton, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch, TextAreaProps (+27 more)

### Community 10 - "config.ts"
Cohesion: 0.14
Nodes (23): deleteSetting(), getSetting(), settingsFor(), anthropicComplete(), completeFor(), AI_ENGINES, AiEngine, envRoutine() (+15 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (27): agentTokenFor(), AgentTokenRow, createAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient() (+19 more)

### Community 12 - "api/package.json"
Cohesion: 0.07
Nodes (29): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+21 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (30): listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), AccountRow, archiveProject(), createAccount(), createProject() (+22 more)

### Community 14 - "Calendar.tsx"
Cohesion: 0.22
Nodes (16): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+8 more)

### Community 15 - "Postline features"
Cohesion: 0.06
Nodes (36): Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Every day (+28 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.13
Nodes (12): publicSettings(), putSetting(), SettingRow, asRoutine(), rules, NWT, seedPost(), WS (+4 more)

### Community 18 - "access.ts"
Cohesion: 0.19
Nodes (16): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+8 more)

### Community 19 - "cron.ts"
Cohesion: 0.10
Nodes (24): addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+16 more)

### Community 20 - "lib/api.ts"
Cohesion: 0.17
Nodes (22): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), NoteRow() (+14 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (52): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+44 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.16
Nodes (14): RetryRun(), RunPanel(), Run, RunEvent, RunPost, fmtTime(), useRetryRun(), events (+6 more)

### Community 23 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 24 - "pipeline-run.ts"
Cohesion: 0.23
Nodes (15): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun() (+7 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.09
Nodes (24): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+16 more)

### Community 26 - "RunStage.tsx"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 27 - "outbox.ts"
Cohesion: 0.10
Nodes (20): ownerOnly(), postsInScheduler(), sendablePosts(), setSendError(), workspacesWith(), K, OutboxResult, runOutbox() (+12 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "runner-offline.test.ts"
Cohesion: 0.15
Nodes (21): TriggerPanel(), NamePicker(), StepTools(), TOOL_ICON, lines(), ProjectDraft, ProjectForm(), Field() (+13 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.18
Nodes (19): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+11 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (39): BriefEditor(), BELOW, BRIEF_FROM_SETTINGS, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS (+31 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.07
Nodes (50): ProjectSettings(), Section(), SECTIONS, AiFields(), AiForm(), KINDS, OPTIONS, seenLabel() (+42 more)

### Community 33 - "ai-engine.ts"
Cohesion: 0.11
Nodes (23): markNotesUsed(), agentContext(), runWithEngine(), cap(), cleanScore(), DEFAULT_MODEL, draftOut, DraftResult (+15 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "sphere.ts"
Cohesion: 0.14
Nodes (24): AccountsEditor(), WorkspaceForm(), SetupGate(), Button, BrandMark(), Sk(), StepBars(), useProjects() (+16 more)

### Community 38 - "api/test/skills.test.ts"
Cohesion: 0.40
Nodes (10): Composer(), CopyField(), FoldRow(), toast(), AgentsSection(), ConnectSheet(), KEY, NewTokenSheet() (+2 more)

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.15
Nodes (13): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+5 more)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Pieces, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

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

### Community 46 - "db/skills.ts"
Cohesion: 0.21
Nodes (15): ICON, buildRail(), classify(), clip(), COARSE, deriveRun(), host(), ItemKind (+7 more)

### Community 47 - "StepTools.tsx"
Cohesion: 0.23
Nodes (11): DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), DISPLAY_TZ, fmtDayTime(), useCreatePipeline() (+3 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 51 - "slop.ts"
Cohesion: 0.33
Nodes (6): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, slopBrief(), SlopFlag

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "runView.ts"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 55 - "2026-12-04"
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "How Postline is sold"
Cohesion: 0.33
Nodes (5): runs(), Data, How Postline is sold, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "src/skills.ts"
Cohesion: 0.13
Nodes (15): Pipeline, STEP_TYPES, StepType, BUILTIN, BUILTIN_SKILLS, humanName(), parseSkillMd(), RUN_SKILLS_CHARS_MAX (+7 more)

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "agent.ts"
Cohesion: 0.13
Nodes (28): createPost(), EDIT_COLUMNS, editPost(), getPost(), NewPost, PostEdit, PostRow, Sendable (+20 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "cron.ts"
Cohesion: 0.23
Nodes (14): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects() (+6 more)

### Community 74 - "Studio.tsx"
Cohesion: 0.10
Nodes (33): AgentLine(), AgentNode, Coverage(), dayNum(), platformName(), PLATFORMS, accentVar(), ProjectDot() (+25 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 77 - "api/src/index.ts"
Cohesion: 0.14
Nodes (12): Env, app, agent, api, oauth, oauthApi, setup, views (+4 more)

### Community 79 - "call"
Cohesion: 0.23
Nodes (11): call(), addNote(), json(), list(), Note, post(), setupState(), add() (+3 more)

### Community 80 - "runner-offline.test.ts"
Cohesion: 0.15
Nodes (11): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, needs(), pipeline (+3 more)

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 82 - "views.ts"
Cohesion: 0.19
Nodes (10): runnerQueue, aiReady(), fallbackReady(), schedulerReady(), runnerProblem, Acc, HORIZON_DAYS, ProjectRow (+2 more)

### Community 83 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 84 - "api/test/pipeline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, Out, pipeline, save()

### Community 85 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 86 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

### Community 87 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 542 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Scheduler` be split into smaller, more focused modules?**
  _Cohesion score 0.1431451612903226 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06972789115646258 - nodes in this community are weakly interconnected._
- **Why does `Step types` connect `Pipelines` to `RunStage.tsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._