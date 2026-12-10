# Graph Report - postline  (2026-12-10)

## Corpus Check
- 202 files · ~184,553 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 48 file(s) not represented in the graph (top: .css 43, .example 2, .jsonc 2)

## Summary
- 1470 nodes · 4065 edges · 85 communities (73 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f786e343`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- theme.ts
- cron.ts
- web/package.json
- tools.ts
- Button
- PipelineEditor.tsx
- Review.tsx
- 0001_init.sql
- ui/index.ts
- ApiError
- routes/oauth.ts
- api/package.json
- setup.ts
- react
- Postline features
- package.json
- helpers.ts
- access.ts
- env.ts
- Shell.tsx
- posts.ts
- queries.ts
- RunStage.tsx
- Studio.tsx
- routes/api.ts
- pipeline-run.ts
- ref_vitest
- postline-runner.mjs
- views.ts
- src/skills.ts
- pipeline.ts
- lib/api.ts
- agent.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- ai-engine.ts
- Settings.tsx
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- db/skills.ts
- Choice.tsx
- web/tsconfig.json
- Backlog
- coverage.ts
- slop.ts
- guard.mjs
- api/tsconfig.json
- Making Claude work your way
- 2026-12-04
- Postline runner
- How Postline is sold
- shared/tsconfig.json
- Postline
- Ponytail
- stages.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- call
- Today.tsx
- log
- shared/test/pipeline.test.ts
- oauth.test.ts
- Credits
- scripts
- Changelog
- Every day
- apply-migrations.ts
- api/test/pipeline.test.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 79 edges
2. `Button` - 67 edges
3. `react` - 50 edges
4. `ApiError` - 45 edges
5. `PipelineEditor()` - 30 edges
6. `toast()` - 30 edges
7. `useOverlayParam()` - 30 edges
8. `Sk()` - 29 edges
9. `Review()` - 29 edges
10. `call()` - 27 edges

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

## Communities (85 total, 12 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.13
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 1 - "theme.ts"
Cohesion: 0.13
Nodes (23): themeItems(), Accent, angleVars(), applyAppearance(), darkQuery(), DEFAULT_APPEARANCE, get(), Gradient (+15 more)

### Community 2 - "cron.ts"
Cohesion: 0.11
Nodes (22): ownerOnly(), cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns() (+14 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "tools.ts"
Cohesion: 0.12
Nodes (16): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, currency (+8 more)

### Community 5 - "Button"
Cohesion: 0.13
Nodes (41): Composer(), FILTERS, NoteRow(), NotesPanel(), BriefEditor(), NotesStepBody(), PanelHead(), PasteSheet() (+33 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.14
Nodes (27): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+19 more)

### Community 7 - "Review.tsx"
Cohesion: 0.13
Nodes (29): TriggerPanel(), Field(), ProgressBar(), LIMITS, PlatformPreview(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+21 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.08
Nodes (36): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+28 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.13
Nodes (25): ProjectSwitcher(), Shell(), LibrarySheet(), FORMAT_ICON, PostCard(), ButtonProps, IconButtonProps, AccentPicker() (+17 more)

### Community 10 - "ApiError"
Cohesion: 0.33
Nodes (9): ApiError, aad(), aesKey(), b64decode(), b64encode(), decryptSetting(), encryptSetting(), fetchSkillText() (+1 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.10
Nodes (23): sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest(), getClient() (+15 more)

### Community 12 - "api/package.json"
Cohesion: 0.10
Nodes (20): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+12 more)

### Community 13 - "setup.ts"
Cohesion: 0.08
Nodes (41): accountExists(), accountInProject(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount() (+33 more)

### Community 14 - "react"
Cohesion: 0.18
Nodes (20): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+12 more)

### Community 15 - "Postline features"
Cohesion: 0.12
Nodes (17): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+9 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "helpers.ts"
Cohesion: 0.16
Nodes (13): createScheduledRun(), startRun(), publicSettings(), putSetting(), SettingRow, NWT, seedPost(), WS (+5 more)

### Community 18 - "access.ts"
Cohesion: 0.14
Nodes (20): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+12 more)

### Community 19 - "env.ts"
Cohesion: 0.17
Nodes (10): RunRow, Env, RoutineKind, credentials(), FireResult, RoutineClient, Cloudflare, Env (+2 more)

### Community 20 - "Shell.tsx"
Cohesion: 0.19
Nodes (23): AgentIsland(), SHORT, WHAT, NAV, Overlays(), Kbd(), EmptyState(), Pager() (+15 more)

### Community 21 - "posts.ts"
Cohesion: 0.14
Nodes (20): createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail(), PostEdit (+12 more)

### Community 22 - "queries.ts"
Cohesion: 0.17
Nodes (18): RetryRun(), ICON, RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal() (+10 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.05
Nodes (63): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+55 more)

### Community 24 - "Studio.tsx"
Cohesion: 0.16
Nodes (16): AgentLine(), AgentNode, Studio, useStudio(), Actions, AgentView, DAY, describe() (+8 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.09
Nodes (28): addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus, updateNote() (+20 more)

### Community 26 - "pipeline-run.ts"
Cohesion: 0.22
Nodes (17): skillLookup(), runPayload(), withDraftCount(), compilePlan(), draftsPerRun(), firstOn(), pipelineProblems(), runSkillIds() (+9 more)

### Community 27 - "ref_vitest"
Cohesion: 0.17
Nodes (9): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, DEFAULT_PIPELINE (+1 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "views.ts"
Cohesion: 0.15
Nodes (14): AppEnv, app, notFound(), agent, api, oauth, oauthApi, setup (+6 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.10
Nodes (23): TOOL_ICON, WorkspaceConfig, BELOW, BRIEF_FROM_SETTINGS, FRESH, HOOKS, legacySchema, RunnerInventory (+15 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.05
Nodes (79): ProjectSettings(), Section(), SECTIONS, AccountsEditor(), AiFields(), AiForm(), KINDS, OPTIONS (+71 more)

### Community 33 - "agent.ts"
Cohesion: 0.19
Nodes (11): parse(), plain(), plainText(), AGENT_POST_FIELDS, hits, newPost, postPatch, research (+3 more)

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
Cohesion: 0.10
Nodes (30): freshNotes(), markNotesUsed(), setScore(), agentContext(), runWithEngine(), anthropicComplete(), cap(), cleanScore() (+22 more)

### Community 38 - "Settings.tsx"
Cohesion: 0.14
Nodes (16): Tab, tabPanelProps(), Tabs(), ACCENTS, Appearance, GRADIENTS, MODES, PALETTES (+8 more)

### Community 39 - "README.md"
Cohesion: 0.19
Nodes (6): 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Scheduler adapters (`apps/api/src/scheduler/`), Verified against current docs, Routines, Running them on your own computer instead

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.18
Nodes (11): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+3 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard, The post lifecycle (+2 more)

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
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 47 - "Choice.tsx"
Cohesion: 0.25
Nodes (9): AngleDial(), snap(), MiniApp(), SceneTiles(), SettingGroup(), Swatch, AppearanceTab(), LookPreview() (+1 more)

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
Cohesion: 0.40
Nodes (5): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, SlopFlag

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Making Claude work your way"
Cohesion: 0.20
Nodes (10): Making Claude work your way, Skills, Slop check, Start a run by hand, Step tools, Studio: Live, Studio: Notes, Studio: Pipeline (+2 more)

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

### Community 61 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "call"
Cohesion: 0.20
Nodes (11): getSetting(), getSecret(), routineCredentials(), asRoutine(), call(), addNote(), json(), list() (+3 more)

### Community 74 - "Today.tsx"
Cohesion: 0.20
Nodes (16): Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot(), SectionLabel(), StatTile(), StatTiles() (+8 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "shared/test/pipeline.test.ts"
Cohesion: 0.27
Nodes (9): defaultStepBrief(), isDue(), localSlot(), nextRun(), pipelineSchema, stepBrief(), TEMPLATES, slopBrief() (+1 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, cf-typegen, db:migrate:local, db:migrate:remote, db:seed:local, deploy, dev, test (+1 more)

### Community 80 - "Changelog"
Cohesion: 0.40
Nodes (4): Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard, Milestone 3: routine API (2026-12-04)

### Community 81 - "Every day"
Cohesion: 0.25
Nodes (8): Board, Calendar, Every day, Project switcher, Review, Search, The post drawer, Today

### Community 83 - "api/test/pipeline.test.ts"
Cohesion: 0.29
Nodes (5): local, MONDAY_0830_AMS, Need, pipeline, save()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 515 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13277310924369748 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13 - nodes in this community are weakly interconnected._
- **Should `cron.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._