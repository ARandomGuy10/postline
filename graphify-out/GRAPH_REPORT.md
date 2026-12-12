# Graph Report - postline  (2026-12-11)

## Corpus Check
- 228 files · ~242,025 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 51 file(s) not represented in the graph (top: .css 46, .example 2, .jsonc 2)

## Summary
- 1737 nodes · 4994 edges · 93 communities (80 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 68 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ff5f1546`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Scheduler
- Settings.tsx
- lib/api.ts
- web/package.json
- db/skills.ts
- api/test/pipeline.test.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- ulid
- api/package.json
- setup.ts
- Calendar.tsx
- Postline features
- package.json
- helpers.ts
- views.ts
- cron.ts
- agent.ts
- lib/media.ts
- RunLog.tsx
- sphere.ts
- rules.ts
- RunStage.tsx
- react
- queries.ts
- postline-runner.mjs
- Setup.tsx
- routes/oauth.ts
- pipeline.ts
- Button
- Results.tsx
- Setting up Postline
- shared/package.json
- compilerOptions
- routine-client.ts
- shared/src/index.ts
- README.md
- stages.ts
- Architecture
- Pipelines
- runner-offline.test.ts
- Commands
- AiForm.tsx
- runView.ts
- call
- web/tsconfig.json
- Shell.tsx
- server.ts
- pipelineWarnings
- RunSheet.tsx
- api/tsconfig.json
- shared/test/pipeline.test.ts
- media.test.ts
- Postline runner
- CLAUDE.md
- shared/tsconfig.json
- Postline
- Ponytail
- ai-engine.ts
- ref_vitest
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- topups.test.ts
- Backlog
- MediaStore
- oauth.test.ts
- Credits
- 7. Optional extras
- coverage.ts
- Engine
- src/skills.ts
- manual-posts.test.ts
- createSymbiote
- tools.ts
- guard.mjs
- secrets.ts
- deploy-live.mjs
- mcp.test.ts
- stepTools
- check-css.mjs

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 84 edges
2. `Button` - 71 edges
3. `ApiError` - 58 edges
4. `react` - 55 edges
5. `toast()` - 39 edges
6. `PipelineEditor()` - 35 edges
7. `call()` - 34 edges
8. `SkLines()` - 31 edges
9. `Review()` - 31 edges
10. `useOverlayParam()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `Milestone 1: scaffold (2026-12-04)` --references--> `transition()`  [INFERRED]
  CHANGELOG.md → apps/api/src/db/posts.ts
- `The post lifecycle` --references--> `transition()`  [INFERRED]
  docs/ARCHITECTURE.md → apps/api/src/db/posts.ts
- `Scheduler adapters (`apps/api/src/scheduler/`)` --references--> `createPost()`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/db/posts.ts
- `Next up` --references--> `Scheduler`  [INFERRED]
  docs/BACKLOG.md → apps/api/src/scheduler/types.ts
- `UI rules (check every screen before showing it)` --references--> `FoldRow()`  [INFERRED]
  CLAUDE.md → apps/web/src/components/ui/Misc.tsx

## Import Cycles
- None detected.

## Communities (93 total, 13 thin omitted)

### Community 0 - "Scheduler"
Cohesion: 0.06
Nodes (43): COLS, insertMetrics(), latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow (+35 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (36): AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance(), darkQuery() (+28 more)

### Community 2 - "lib/api.ts"
Cohesion: 0.09
Nodes (25): ChannelMatcher(), label(), Row(), Account, Activity, ActivityRun, AgentToken, ApiError (+17 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "db/skills.ts"
Cohesion: 0.18
Nodes (14): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), out(), SkillOut, SkillRow (+6 more)

### Community 5 - "api/test/pipeline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, Out, pipeline, save()

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.08
Nodes (64): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), BriefEditor(), DAY (+56 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.18
Nodes (24): ProgressBar(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, useEditPost(), usePost() (+16 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.13
Nodes (26): ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch, Switch(), TextAreaProps (+18 more)

### Community 10 - "config.ts"
Cohesion: 0.10
Nodes (36): postsInScheduler(), scheduledPerChannel(), sendablePosts(), setSendError(), deleteSetting(), getSetting(), putSetting(), SettingRow (+28 more)

### Community 11 - "ulid"
Cohesion: 0.13
Nodes (20): agentTokenFor(), AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients() (+12 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.11
Nodes (27): accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+19 more)

### Community 14 - "Calendar.tsx"
Cohesion: 0.28
Nodes (13): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+5 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "helpers.ts"
Cohesion: 0.13
Nodes (7): publicSettings(), SENDS_PER_RUN, asRoutine(), rules, seedPost(), postedWithNumbers(), seedOtherWorkspace()

### Community 18 - "views.ts"
Cohesion: 0.08
Nodes (34): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+26 more)

### Community 19 - "cron.ts"
Cohesion: 0.08
Nodes (42): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+34 more)

### Community 20 - "agent.ts"
Cohesion: 0.12
Nodes (35): getMedia(), approvedNeedingMedia(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost (+27 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (53): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+45 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.17
Nodes (20): RetryRun(), ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal() (+12 more)

### Community 23 - "sphere.ts"
Cohesion: 0.27
Nodes (9): dot3(), DOTS, DR_DOT, nearDots(), OWNER, REGION, SRC_DOT, V3 (+1 more)

### Community 24 - "rules.ts"
Cohesion: 0.08
Nodes (33): checksFor(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+25 more)

### Community 25 - "RunStage.tsx"
Cohesion: 0.13
Nodes (29): Frame, Geo, Pointer, stageGeo(), hex(), mix(), Pal, readPalette() (+21 more)

### Community 26 - "react"
Cohesion: 0.27
Nodes (10): WorkspaceForm(), TextField(), Run, tzCity(), useRetryRun(), clock(), WorkspaceForm(), WorkspaceSection() (+2 more)

### Community 27 - "queries.ts"
Cohesion: 0.16
Nodes (10): SetupGate(), Sk(), api, keys, useSetup(), queryClient, router, Connect() (+2 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.13
Nodes (24): API, BUILTIN, claudeArgs(), clip(), findSkills(), headers, here, installGuard() (+16 more)

### Community 29 - "Setup.tsx"
Cohesion: 0.23
Nodes (17): ProjectForm(), BrandMark(), StepBars(), useAccounts(), useProjects(), NewProjectSheet(), ProjectsSection(), Done() (+9 more)

### Community 30 - "routes/oauth.ts"
Cohesion: 0.12
Nodes (11): LOOPBACK, oauth, oauthApi, origin(), protectedResource(), registration, resourceUrl(), RFC-9728 (+3 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (23): BELOW, BRIEF_FROM_SETTINGS, emptySteps(), FRESH, HOOKS, legacySchema, parsePipeline(), pipelineIdSchema (+15 more)

### Community 32 - "Button"
Cohesion: 0.12
Nodes (36): AgentLine(), AgentNode, Composer(), FILTERS, NoteRow(), NotesPanel(), PipelineSwitcher(), whenText() (+28 more)

### Community 33 - "Results.tsx"
Cohesion: 0.10
Nodes (35): AgentIsland(), SHORT, WHAT, ResultRow(), Coverage(), dayNum(), platformName(), PLATFORMS (+27 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "routine-client.ts"
Cohesion: 0.14
Nodes (12): ownerOnly(), RunRow, scheduled(), RoutineKind, credentials(), FireResult, RoutineClient, Changelog (+4 more)

### Community 38 - "shared/src/index.ts"
Cohesion: 0.16
Nodes (16): factLines(), ProjectSettings(), Section(), SECTIONS, AccountsEditor(), lines(), ProjectDraft, IconTiles() (+8 more)

### Community 40 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 41 - "Architecture"
Cohesion: 0.15
Nodes (12): runs(), A research run, end to end, Architecture, Data, MCP server, Scheduler adapters, The big picture, The dashboard (+4 more)

### Community 42 - "Pipelines"
Cohesion: 0.13
Nodes (14): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Templates, Tools (+6 more)

### Community 43 - "runner-offline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "AiForm.tsx"
Cohesion: 0.18
Nodes (24): AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), KEY_HELP (+16 more)

### Community 46 - "runView.ts"
Cohesion: 0.16
Nodes (16): RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun(), host() (+8 more)

### Community 47 - "call"
Cohesion: 0.23
Nodes (11): call(), addNote(), json(), list(), Note, post(), setupState(), add() (+3 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Shell.tsx"
Cohesion: 0.17
Nodes (24): NAV, Overlays(), ProjectSwitcher(), Shell(), themeItems(), FORMAT_ICON, PostCard(), SendBackSheet() (+16 more)

### Community 50 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 51 - "pipelineWarnings"
Cohesion: 0.33
Nodes (5): 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Scheduler adapters (`apps/api/src/scheduler/`), Verified against current docs, pipelineWarnings()

### Community 52 - "RunSheet.tsx"
Cohesion: 0.24
Nodes (13): SettingGroup(), Segmented(), UsageMeter(), Select(), useStartRun(), RunSheet(), fmtBytes(), fmtCount() (+5 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "shared/test/pipeline.test.ts"
Cohesion: 0.19
Nodes (12): compilePlan(), defaultStepBrief(), NEEDS_WEB, newPipelineId(), pipelineSchema, pipelineSetSchema, runSkillIds(), skillLine() (+4 more)

### Community 55 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "CLAUDE.md"
Cohesion: 0.40
Nodes (3): Code graph (graphify) and ponytail, Commands, UI rules (check every screen before showing it)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ai-engine.ts"
Cohesion: 0.07
Nodes (38): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+30 more)

### Community 62 - "ref_vitest"
Cohesion: 0.18
Nodes (6): MAX_RUN_EVENTS, NWT, WS, at, post(), configured

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.08
Nodes (38): addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus, updateNote() (+30 more)

### Community 74 - "topups.test.ts"
Cohesion: 0.21
Nodes (10): daysCovered(), covered(), local, NOW, off, reels, text, Shipped recently (+2 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "MediaStore"
Cohesion: 0.20
Nodes (6): MediaStore, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, What hosted SaaS adds later (not now)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "createSymbiote"
Cohesion: 0.33
Nodes (6): clamp(), createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 85 - "tools.ts"
Cohesion: 0.20
Nodes (8): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, PROJECT_ACCENTS

### Community 88 - "secrets.ts"
Cohesion: 0.62
Nodes (6): aad(), aesKey(), b64decode(), b64encode(), decryptSetting(), encryptSetting()

### Community 89 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 90 - "mcp.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), rpc(), tool(), DEFAULT_PIPELINE

### Community 91 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 92 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 582 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `score()` connect `Pipelines` to `RunStage.tsx`, `ref_vitest`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Scheduler` be split into smaller, more focused modules?**
  _Cohesion score 0.05548654244306418 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08620689655172414 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._