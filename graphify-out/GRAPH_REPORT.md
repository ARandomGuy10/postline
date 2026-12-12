# Graph Report - postline  (2026-12-12)

## Corpus Check
- 230 files · ~242,462 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 51 file(s) not represented in the graph (top: .css 46, .example 2, .jsonc 2)

## Summary
- 1739 nodes · 5005 edges · 91 communities (78 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 69 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `caf16063`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Scheduler
- Settings.tsx
- lib/api.ts
- web/package.json
- db/skills.ts
- stepTools
- PipelineEditor.tsx
- sphere.ts
- 0001_init.sql
- ui/index.ts
- Changelog
- ulid
- api/package.json
- setup.ts
- Calendar.tsx
- Postline features
- package.json
- ref_vitest
- views.ts
- cron.ts
- agent.ts
- lib/media.ts
- Overlay.tsx
- RunLog.tsx
- shared/src/index.ts
- shared/test/pipeline.test.ts
- react
- Button
- postline-runner.mjs
- lib/api.ts
- ref_cloudflare_workers
- pipeline.ts
- RunStage.tsx
- Results.tsx
- Setting up Postline
- shared/package.json
- compilerOptions
- routes/oauth.ts
- format.ts
- README.md
- stages.ts
- Architecture
- Pipelines
- runner-offline.test.ts
- Commands
- projects.ts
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
- main.tsx
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- dependencies
- Backlog
- Architecture
- oauth.test.ts
- Credits
- 7. Optional extras
- coverage.ts
- topups.test.ts
- src/skills.ts
- manual-posts.test.ts
- Engine
- createSymbiote
- guard.mjs
- devDependencies
- scripts
- 7. Optional extras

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

## Communities (91 total, 13 thin omitted)

### Community 0 - "Scheduler"
Cohesion: 0.05
Nodes (44): COLS, insertMetrics(), latestMetrics(), metricsForPost(), MetricsQuery, metricsReport(), MetricsReportRow, MetricsRow (+36 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.06
Nodes (50): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+42 more)

### Community 2 - "lib/api.ts"
Cohesion: 0.11
Nodes (24): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+16 more)

### Community 3 - "web/package.json"
Cohesion: 0.15
Nodes (12): @postline/shared, vitest, name, private, type, version, lucide-react, sonner (+4 more)

### Community 4 - "db/skills.ts"
Cohesion: 0.18
Nodes (14): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), out(), SkillOut, SkillRow (+6 more)

### Community 5 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.08
Nodes (56): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), BriefEditor(), DAY (+48 more)

### Community 7 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (40): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+32 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.10
Nodes (41): Composer(), FILTERS, NoteRow(), NotesPanel(), NamePicker(), StepTools(), TOOL_ICON, ButtonProps (+33 more)

### Community 10 - "Changelog"
Cohesion: 0.40
Nodes (4): Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard, Milestone 3: routine API (2026-12-04)

### Community 11 - "ulid"
Cohesion: 0.17
Nodes (12): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+4 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.07
Nodes (47): deleteSetting(), getSetting(), putSetting(), SettingRow, settingsFor(), completeSetup(), getWorkspace(), renameWorkspace() (+39 more)

### Community 14 - "Calendar.tsx"
Cohesion: 0.09
Nodes (52): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), FORMAT_ICON (+44 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (39): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+31 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.18
Nodes (6): publicSettings(), SENDS_PER_RUN, seedPost(), WS, postedWithNumbers(), seedOtherWorkspace()

### Community 18 - "views.ts"
Cohesion: 0.08
Nodes (33): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), ownerOnly(), requireActor() (+25 more)

### Community 19 - "cron.ts"
Cohesion: 0.08
Nodes (44): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), startWeeklyReviews(), WEEKLY_SLOT, WeeklyRoute (+36 more)

### Community 20 - "agent.ts"
Cohesion: 0.13
Nodes (34): approvedNeedingMedia(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail() (+26 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (55): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+47 more)

### Community 22 - "Overlay.tsx"
Cohesion: 0.53
Nodes (5): Drawer(), Frame(), FullView(), OverlayProps, useModal()

### Community 23 - "RunLog.tsx"
Cohesion: 0.10
Nodes (30): ICON, RunPanel(), Run, RunEvent, RunPost, fmtTime(), useRun(), buildRail() (+22 more)

### Community 24 - "shared/src/index.ts"
Cohesion: 0.12
Nodes (22): checksFor(), guardrailCheck(), needsMedia(), PLATFORM_NAME, postChecks, RuleCheckResult, currency, defaultProjectRules() (+14 more)

### Community 25 - "shared/test/pipeline.test.ts"
Cohesion: 0.16
Nodes (14): compilePlan(), defaultStepBrief(), NEEDS_WEB, newPipelineId(), pipelineSchema, pipelineSetSchema, runSkillIds(), skillLine() (+6 more)

### Community 26 - "react"
Cohesion: 0.18
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+2 more)

### Community 27 - "Button"
Cohesion: 0.12
Nodes (46): factLines(), ProjectSettings(), Section(), SECTIONS, RetryRun(), AccountsEditor(), AiFields(), AiForm() (+38 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "lib/api.ts"
Cohesion: 0.07
Nodes (39): label(), Row(), lines(), ProjectDraft, ProjectForm(), Segmented(), EmptyState(), Pager() (+31 more)

### Community 30 - "ref_cloudflare_workers"
Cohesion: 0.16
Nodes (6): MAX_RUN_EVENTS, rules, NWT, at, post(), configured

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (25): WorkspaceConfig, BELOW, BRIEF_FROM_SETTINGS, emptySteps(), FRESH, HOOKS, legacySchema, parsePipeline() (+17 more)

### Community 32 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 33 - "Results.tsx"
Cohesion: 0.11
Nodes (36): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+28 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "routes/oauth.ts"
Cohesion: 0.12
Nodes (11): LOOPBACK, oauth, oauthApi, origin(), protectedResource(), registration, resourceUrl(), RFC-9728 (+3 more)

### Community 38 - "format.ts"
Cohesion: 0.20
Nodes (14): SetupGate(), SkLines(), compact, day, makeDay(), makeTime(), setDisplayTz(), time (+6 more)

### Community 40 - "stages.ts"
Cohesion: 0.15
Nodes (16): PostListQuery, PostRow, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS (+8 more)

### Community 41 - "Architecture"
Cohesion: 0.15
Nodes (9): MediaStore, runs(), Data, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted) (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.13
Nodes (15): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+7 more)

### Community 43 - "runner-offline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "projects.ts"
Cohesion: 0.18
Nodes (15): accountExists(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount() (+7 more)

### Community 47 - "call"
Cohesion: 0.24
Nodes (8): asRoutine(), call(), addNote(), json(), list(), Note, post(), setupState()

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Shell.tsx"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 50 - "server.ts"
Cohesion: 0.13
Nodes (20): agentTokenFor(), AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients() (+12 more)

### Community 51 - "pipelineWarnings"
Cohesion: 0.50
Nodes (4): 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Scheduler adapters (`apps/api/src/scheduler/`), pipelineWarnings()

### Community 52 - "RunSheet.tsx"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "shared/test/pipeline.test.ts"
Cohesion: 0.12
Nodes (31): AgentLine(), AgentNode, whenText(), CopyField(), FoldRow(), toast(), fmtAgo(), useStartRun() (+23 more)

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
Cohesion: 0.06
Nodes (49): addLearnings(), LEARNING_MIN_POSTS, LearningRow, listLearnings(), NewLearning, ResultLine, resultsTable(), weekOf() (+41 more)

### Community 62 - "main.tsx"
Cohesion: 0.16
Nodes (7): queryClient, router, Connect(), APP_NAME, @fontsource-variable/geist, @fontsource-variable/instrument-sans, react-dom

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.08
Nodes (39): addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+31 more)

### Community 74 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+3 more)

### Community 75 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 76 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Scheduler adapters, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "7. Optional extras"
Cohesion: 0.38
Nodes (5): add(), json(), savePipeline(), SkillOut, Pipeline

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "topups.test.ts"
Cohesion: 0.19
Nodes (10): daysCovered(), covered(), local, NOW, off, reels, text, Shipped recently (+2 more)

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (15): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), rawSkillUrl(), RUN_SKILLS_CHARS_MAX (+7 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 85 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 86 - "guard.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 88 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @types/react, @types/react-dom, vite, @vitejs/plugin-react, vitest

### Community 89 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, preview, test, typecheck

### Community 90 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 582 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Scheduler` be split into smaller, more focused modules?**
  _Cohesion score 0.05359937402190924 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `RunSheet.tsx`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06363636363636363 - nodes in this community are weakly interconnected._
- **Should `lib/api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `PipelineEditor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0819252432155658 - nodes in this community are weakly interconnected._