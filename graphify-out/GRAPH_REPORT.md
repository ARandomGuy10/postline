# Graph Report - postline  (2026-12-11)

## Corpus Check
- 217 files · ~219,444 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1628 nodes · 4605 edges · 88 communities (76 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 57 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `32065c52`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- ApiError
- web/package.json
- agent.ts
- api/test/skills.test.ts
- PipelineEditor.tsx
- shared/src/index.ts
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- main.tsx
- Postline features
- package.json
- ref_vitest
- access.ts
- cron.ts
- cron.ts
- lib/media.ts
- RunLog.tsx
- toast
- rules.ts
- routes/api.ts
- Shell.tsx
- Setup.tsx
- postline-runner.mjs
- ProjectSettings.tsx
- apply-migrations.ts
- pipeline.ts
- PipelineSwitcher.tsx
- ulid
- Setting up Postline
- shared/package.json
- compilerOptions
- runs.ts
- shared/src/index.ts
- README.md
- lib/api.ts
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- runView.ts
- Button
- web/tsconfig.json
- Backlog
- ref_vitest
- Board.tsx
- guard.mjs
- api/tsconfig.json
- shared/test/pipeline.test.ts
- AgentsSection.tsx
- Postline runner
- Hard rules
- shared/tsconfig.json
- tools.ts
- Ponytail
- agent.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- StepTools.tsx
- Studio.tsx
- log
- MediaSection.tsx
- coverage.ts
- Credits
- schedulerFor
- CLAUDE.md
- 2026-12-04
- apply-migrations.ts
- manual-posts.test.ts
- stepTools
- pipelineWarnings
- compilePlan

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 82 edges
2. `Button` - 69 edges
3. `ApiError` - 58 edges
4. `react` - 51 edges
5. `toast()` - 36 edges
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
- `Scheduler is pluggable (differs from the spec)` --references--> `Scheduler`  [INFERRED]
  docs/VERIFIED.md → apps/api/src/scheduler/types.ts
- `UI rules (check every screen before showing it)` --references--> `FoldRow()`  [INFERRED]
  CLAUDE.md → apps/web/src/components/ui/Misc.tsx

## Import Cycles
- None detected.

## Communities (88 total, 12 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.15
Nodes (11): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), postizBase(), PostizScheduler (+3 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (38): AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance(), darkQuery() (+30 more)

### Community 2 - "ApiError"
Cohesion: 0.24
Nodes (8): asRoutine(), call(), addNote(), json(), list(), Note, post(), setupState()

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (37): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+29 more)

### Community 4 - "agent.ts"
Cohesion: 0.14
Nodes (16): getMedia(), claimLocalRun(), removeMediaById(), parse(), plain(), plainText(), AGENT_POST_FIELDS, hits (+8 more)

### Community 5 - "api/test/skills.test.ts"
Cohesion: 0.47
Nodes (4): add(), json(), savePipeline(), SkillOut

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.09
Nodes (40): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+32 more)

### Community 7 - "shared/src/index.ts"
Cohesion: 0.15
Nodes (28): ProgressBar(), LIMITS, PlatformPreview(), postText(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+20 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.11
Nodes (25): ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch, Switch(), IconName (+17 more)

### Community 10 - "config.ts"
Cohesion: 0.11
Nodes (34): postsInScheduler(), sendablePosts(), setSendError(), deleteSetting(), getSetting(), putSetting(), SettingRow, settingsFor() (+26 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.12
Nodes (10): AGENT_TOKEN_PREFIX, LOOPBACK, origin(), protectedResource(), registration, resourceUrl(), RFC-9728, RFC-7591 (+2 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (29): accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+21 more)

### Community 14 - "main.tsx"
Cohesion: 0.15
Nodes (17): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+9 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.18
Nodes (6): MAX_RUN_EVENTS, NWT, WS, at, post(), configured

### Community 18 - "access.ts"
Cohesion: 0.10
Nodes (27): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+19 more)

### Community 19 - "cron.ts"
Cohesion: 0.09
Nodes (37): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), daysCovered(), ProjectRow (+29 more)

### Community 20 - "cron.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (53): countPostMedia(), deleteMediaRow(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+45 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.22
Nodes (15): RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), fmtTime(), useRun() (+7 more)

### Community 23 - "toast"
Cohesion: 0.14
Nodes (25): AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), KEY_HELP (+17 more)

### Community 24 - "rules.ts"
Cohesion: 0.07
Nodes (34): checksFor(), Shipped recently, Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access) (+26 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.20
Nodes (18): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), themeItems() (+10 more)

### Community 27 - "Setup.tsx"
Cohesion: 0.15
Nodes (25): ChannelMatcher(), label(), Row(), SetupGate(), BrandMark(), Sk(), StepBars(), Select() (+17 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "ProjectSettings.tsx"
Cohesion: 0.17
Nodes (19): ProjectSettings(), Section(), SECTIONS, AccountsEditor(), lines(), ProjectDraft, ProjectForm(), WorkspaceForm() (+11 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (28): TOOL_ICON, WorkspaceConfig, BELOW, BRIEF_FROM_SETTINGS, emptySteps(), FRESH, HOOKS, legacySchema (+20 more)

### Community 32 - "PipelineSwitcher.tsx"
Cohesion: 0.15
Nodes (20): AgentLine(), AgentNode, whenText(), Studio, useStartRun(), RunSheet(), Actions, AgentView (+12 more)

### Community 33 - "ulid"
Cohesion: 0.15
Nodes (19): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients(), createAppToken() (+11 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "runs.ts"
Cohesion: 0.11
Nodes (22): addRunEvents(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents(), listRuns(), RunEvent, RunEventType (+14 more)

### Community 38 - "shared/src/index.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, needs(), pipeline (+2 more)

### Community 39 - "README.md"
Cohesion: 0.18
Nodes (8): Contributing, Documentation, Get started, Postline, Stack, What it does, Routines, Running them on your own computer instead

### Community 40 - "lib/api.ts"
Cohesion: 0.12
Nodes (16): RetryRun(), Activity, ActivityRun, ApiError, ConnectRequest, Need, Note, NoteStatus (+8 more)

### Community 41 - "Architecture"
Cohesion: 0.10
Nodes (17): MediaStore, runs(), A research run, end to end, Architecture, Data, MCP server, Media storage, The big picture (+9 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (12): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 46 - "runView.ts"
Cohesion: 0.05
Nodes (63): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+55 more)

### Community 47 - "Button"
Cohesion: 0.15
Nodes (39): Composer(), FILTERS, NoteRow(), NotesPanel(), BriefEditor(), HandoffField(), LibrarySheet(), NotesStepBody() (+31 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.15
Nodes (8): Scheduler, Scheduler adapters, AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 50 - "ref_vitest"
Cohesion: 0.19
Nodes (6): publicSettings(), seedPost(), MediaJson, PNG, usage(), seedOtherWorkspace()

### Community 51 - "Board.tsx"
Cohesion: 0.33
Nodes (10): FORMAT_ICON, PostCard(), SendBackSheet(), SkLines(), ScoreBar(), usePosts(), Board(), Col (+2 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "shared/test/pipeline.test.ts"
Cohesion: 0.20
Nodes (11): defaultStepBrief(), isDue(), localSlot(), NEEDS_WEB, newPipelineId(), pipelineSchema, pipelineSetSchema, stepBrief() (+3 more)

### Community 55 - "AgentsSection.tsx"
Cohesion: 0.36
Nodes (10): CopyField(), FoldRow(), AgentToken, fmtAgo(), AgentsSection(), ConnectSheet(), KEY, NewTokenSheet() (+2 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Hard rules"
Cohesion: 0.22
Nodes (7): ownerOnly(), scheduled(), Code graph (graphify) and ponytail, Commands, Hard rules, UI rules (check every screen before showing it), What an agent can and can't do

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "tools.ts"
Cohesion: 0.22
Nodes (7): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "agent.ts"
Cohesion: 0.08
Nodes (48): markNotesUsed(), approvedNeedingMedia(), createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost (+40 more)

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
Cohesion: 0.11
Nodes (21): addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+13 more)

### Community 74 - "Studio.tsx"
Cohesion: 0.19
Nodes (16): Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot(), SectionLabel(), StatTile(), StatTiles() (+8 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "MediaSection.tsx"
Cohesion: 0.43
Nodes (7): SettingGroup(), Segmented(), UsageMeter(), fmtBytes(), fmtCount(), KEY, MediaSection()

### Community 77 - "coverage.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "schedulerFor"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, Out, pipeline, save()

### Community 80 - "CLAUDE.md"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "2026-12-04"
Cohesion: 0.25
Nodes (7): 2026-12-04, Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler is pluggable (differs from the spec), Verified against current docs

### Community 82 - "apply-migrations.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "stepTools"
Cohesion: 0.80
Nodes (5): runToolset, stepConnectors(), stepSkills(), stepTools(), toolLine()

### Community 85 - "pipelineWarnings"
Cohesion: 0.50
Nodes (4): 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Scheduler adapters (`apps/api/src/scheduler/`), pipelineWarnings()

### Community 86 - "compilePlan"
Cohesion: 0.67
Nodes (4): compilePlan(), runSkillIds(), skillLine(), stepSkillIds()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 548 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07781649245063879 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._
- **Should `agent.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14035087719298245 - nodes in this community are weakly interconnected._
- **Should `PipelineEditor.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09371980676328502 - nodes in this community are weakly interconnected._