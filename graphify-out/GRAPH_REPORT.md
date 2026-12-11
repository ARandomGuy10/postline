# Graph Report - postline  (2026-12-11)

## Corpus Check
- 217 files · ~224,518 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1630 nodes · 4613 edges · 93 communities (76 shown, 17 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `231f2ff0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- theme.ts
- main.tsx
- web/package.json
- runView.ts
- shared/src/index.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- CLAUDE.md
- Postline features
- package.json
- helpers.ts
- access.ts
- runs.ts
- apply-migrations.ts
- lib/media.ts
- RunLog.tsx
- stages.ts
- rules.ts
- db/skills.ts
- agent.ts
- queries.ts
- postline-runner.mjs
- lib/api.ts
- apply-migrations.ts
- pipeline.ts
- Studio.tsx
- cron.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- Hard rules
- cron.ts
- README.md
- views.ts
- Architecture
- Pipelines
- Studio.tsx
- Commands
- deploy-live.mjs
- db/skills.ts
- Button
- web/tsconfig.json
- Backlog
- PipelineSwitcher.tsx
- 7. Optional extras
- guard.mjs
- api/tsconfig.json
- Making Claude work your way
- 2026-12-04
- Postline runner
- MediaStore
- shared/tsconfig.json
- api/src/index.ts
- Ponytail
- posts.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- StepTools.tsx
- Today.tsx
- log
- scripts
- oauth.test.ts
- Credits
- coverage.ts
- apply-migrations.ts
- Postline
- src/skills.ts
- manual-posts.test.ts
- PostizScheduler
- Engine
- createSymbiote
- Every day
- Shell.tsx
- MediaSection.tsx
- Scheduler
- Where posts go

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 82 edges
2. `Button` - 69 edges
3. `ApiError` - 58 edges
4. `react` - 52 edges
5. `toast()` - 37 edges
6. `PipelineEditor()` - 34 edges
7. `call()` - 33 edges
8. `Review()` - 31 edges
9. `useOverlayParam()` - 30 edges
10. `Sk()` - 29 edges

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

## Communities (93 total, 17 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.17
Nodes (13): requireScheduler(), BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare() (+5 more)

### Community 1 - "theme.ts"
Cohesion: 0.09
Nodes (34): themeItems(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance(), darkQuery(), DEFAULT_APPEARANCE (+26 more)

### Community 2 - "main.tsx"
Cohesion: 0.21
Nodes (12): asRoutine(), call(), addNote(), json(), list(), Note, post(), setupState() (+4 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "runView.ts"
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (38): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+30 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.15
Nodes (27): ProgressBar(), LIMITS, PlatformPreview(), postText(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+19 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.11
Nodes (33): ProjectSwitcher(), Shell(), AngleDial(), snap(), ButtonProps, IconButtonProps, AccentPicker(), MiniApp() (+25 more)

### Community 10 - "config.ts"
Cohesion: 0.13
Nodes (23): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, aiReady(), DEFAULT_QUEUE_LIMIT, envRoutine(), PublicConfig (+15 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (24): sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest(), getClient() (+16 more)

### Community 12 - "api/package.json"
Cohesion: 0.10
Nodes (20): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+12 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (32): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), accountPlatform(), AccountRow, archiveProject() (+24 more)

### Community 14 - "CLAUDE.md"
Cohesion: 0.16
Nodes (29): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+21 more)

### Community 15 - "Postline features"
Cohesion: 0.14
Nodes (14): Appearance, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP), Getting started, Keyboard, Making it yours (+6 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "helpers.ts"
Cohesion: 0.13
Nodes (10): MAX_RUN_EVENTS, NWT, seedPost(), WS, MediaJson, PNG, usage(), at (+2 more)

### Community 18 - "access.ts"
Cohesion: 0.18
Nodes (17): AccessClaims, actorFromClaims(), AGENT_TOKEN_PREFIX, agentFrom(), Caller, keySet(), requireActor(), resolveActor() (+9 more)

### Community 19 - "runs.ts"
Cohesion: 0.08
Nodes (31): addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+23 more)

### Community 20 - "apply-migrations.ts"
Cohesion: 0.15
Nodes (17): PostListQuery, PostRow, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS (+9 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.19
Nodes (17): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+9 more)

### Community 23 - "stages.ts"
Cohesion: 0.18
Nodes (15): EDIT_COLUMNS, NewPost, PostEdit, postsInScheduler(), scheduledPerChannel(), Sendable, sendablePosts(), setSendError() (+7 more)

### Community 24 - "rules.ts"
Cohesion: 0.06
Nodes (38): scheduled(), checksFor(), ProjectDraft, Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp? (+30 more)

### Community 25 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 26 - "agent.ts"
Cohesion: 0.15
Nodes (14): accountInProject(), listProjects(), K, parse(), plain(), plainText(), AGENT_POST_FIELDS, hits (+6 more)

### Community 27 - "queries.ts"
Cohesion: 0.09
Nodes (45): AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), KEY_HELP, OPTIONS, SchedulerFields() (+37 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "lib/api.ts"
Cohesion: 0.08
Nodes (30): FORMAT_ICON, ChannelMatcher(), label(), Row(), lines(), ScoreBar(), Select(), Account (+22 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (37): BELOW, compilePlan(), defaultStepBrief(), FRESH, HOOKS, isDue(), legacySchema, localSlot() (+29 more)

### Community 32 - "Studio.tsx"
Cohesion: 0.13
Nodes (20): AgentLine(), AgentNode, whenText(), Studio, useStartRun(), useStudio(), RunSheet(), Actions (+12 more)

### Community 33 - "cron.ts"
Cohesion: 0.27
Nodes (13): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), parsePipeline() (+5 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "Hard rules"
Cohesion: 0.25
Nodes (6): ownerOnly(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it)

### Community 38 - "cron.ts"
Cohesion: 0.14
Nodes (19): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects() (+11 more)

### Community 40 - "views.ts"
Cohesion: 0.19
Nodes (10): approvedNeedingMedia(), runnerQueue, fallbackReady(), runnerProblem, Acc, HORIZON_DAYS, ProjectRow, projectsFor() (+2 more)

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Pieces, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.20
Nodes (10): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+2 more)

### Community 43 - "Studio.tsx"
Cohesion: 0.11
Nodes (24): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+16 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.22
Nodes (6): Tools, approvedFile, blocked, listing, MIGRATIONS, read()

### Community 46 - "db/skills.ts"
Cohesion: 0.11
Nodes (38): clamp(), Frame, Geo, Pointer, stageGeo(), hex(), mix(), Pal (+30 more)

### Community 47 - "Button"
Cohesion: 0.12
Nodes (50): Composer(), FILTERS, NoteRow(), NotesPanel(), BriefEditor(), HandoffField(), StepPanel(), ProjectSettings() (+42 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.15
Nodes (9): MediaStore, Media storage, AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility (+1 more)

### Community 50 - "PipelineSwitcher.tsx"
Cohesion: 0.22
Nodes (12): DAY, NewPipelineSheet(), PipelineSwitcher(), Start, Project, DISPLAY_TZ, fmtDayTime(), useCreatePipeline() (+4 more)

### Community 51 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "Making Claude work your way"
Cohesion: 0.18
Nodes (11): Add a post you wrote, Making Claude work your way, Skills, Slop check, Start a run by hand, Step tools, Studio: Live, Studio: Notes (+3 more)

### Community 55 - "2026-12-04"
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "MediaStore"
Cohesion: 0.25
Nodes (7): runs(), Data, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "api/src/index.ts"
Cohesion: 0.15
Nodes (12): Env, app, agent, api, oauth, oauthApi, setup, views (+4 more)

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "posts.ts"
Cohesion: 0.11
Nodes (38): markNotesUsed(), createPost(), editPost(), getPost(), setScore(), transition(), agentContext(), runWithEngine() (+30 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "StepTools.tsx"
Cohesion: 0.10
Nodes (22): listPostMedia(), addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost() (+14 more)

### Community 74 - "Today.tsx"
Cohesion: 0.14
Nodes (22): AgentIsland(), SHORT, WHAT, Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot() (+14 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, cf-typegen, db:migrate:local, db:migrate:remote, db:seed:local, deploy, dev, test (+1 more)

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "coverage.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+2 more)

### Community 80 - "apply-migrations.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 86 - "createSymbiote"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 88 - "Every day"
Cohesion: 0.25
Nodes (8): Board, Calendar, Every day, Project switcher, Review, Search, The post drawer, Today

### Community 89 - "Shell.tsx"
Cohesion: 0.43
Nodes (5): NAV, Overlays(), Kbd(), KEYS, ShortcutsSheet()

### Community 90 - "MediaSection.tsx"
Cohesion: 0.48
Nodes (6): SettingGroup(), UsageMeter(), fmtBytes(), fmtCount(), KEY, MediaSection()

### Community 92 - "Where posts go"
Cohesion: 0.50
Nodes (4): Images and video, Scheduler outbox, Unschedule, Where posts go

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 549 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0915915915915916 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `runView.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13 - nodes in this community are weakly interconnected._
- **Should `PipelineEditor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0951219512195122 - nodes in this community are weakly interconnected._