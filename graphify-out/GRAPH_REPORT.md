# Graph Report - postline  (2026-12-11)

## Corpus Check
- 220 files · ~227,572 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1650 nodes · 4718 edges · 92 communities (80 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 59 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d8b601f6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- outbox.ts
- Settings.tsx
- call
- web/package.json
- db/skills.ts
- pipeline-run.ts
- Button
- queries.ts
- 0001_init.sql
- ui/index.ts
- secrets.ts
- Driving Postline from your own agent (MCP)
- api/package.json
- setup.ts
- Calendar.tsx
- Postline features
- package.json
- ref_vitest
- access.ts
- runs.ts
- posts.ts
- lib/media.ts
- RunLog.tsx
- RunStage.tsx
- server.ts
- Settings.tsx
- format.ts
- AiForm.tsx
- postline-runner.mjs
- PipelineEditor.tsx
- NotesPanel.tsx
- pipeline.ts
- Studio.tsx
- cron.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- agent.ts
- api/test/pipeline.test.ts
- README.md
- StepTools.tsx
- Architecture
- Pipelines
- shared/src/index.ts
- Commands
- deploy-live.mjs
- Setup.tsx
- media.test.ts
- web/tsconfig.json
- Backlog
- rules.ts
- Shell.tsx
- guard.mjs
- api/tsconfig.json
- stages.ts
- lib/api.ts
- Postline runner
- Hard rules
- shared/tsconfig.json
- scripts
- Ponytail
- ApiError
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- checks.ts
- log
- main.tsx
- compilePlan
- Credits
- shared/src/index.ts
- coverage.ts
- rules.ts
- src/skills.ts
- manual-posts.test.ts
- tools.ts
- dependencies
- ChannelMatcher.tsx
- ProjectForm.tsx
- api/test/skills.test.ts
- scripts
- needsMedia

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 82 edges
2. `Button` - 71 edges
3. `ApiError` - 58 edges
4. `react` - 53 edges
5. `toast()` - 39 edges
6. `PipelineEditor()` - 35 edges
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
- `UI rules (check every screen before showing it)` --references--> `FoldRow()`  [INFERRED]
  CLAUDE.md → apps/web/src/components/ui/Misc.tsx

## Import Cycles
- None detected.

## Communities (92 total, 12 thin omitted)

### Community 0 - "outbox.ts"
Cohesion: 0.09
Nodes (24): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+16 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.09
Nodes (27): Accent, ACCENTS, angleVars(), Appearance, applyAppearance(), darkQuery(), DEFAULT_APPEARANCE, get() (+19 more)

### Community 2 - "call"
Cohesion: 0.18
Nodes (11): MAX_RUN_EVENTS, asRoutine(), call(), addNote(), json(), list(), Note, at (+3 more)

### Community 3 - "web/package.json"
Cohesion: 0.11
Nodes (18): devDependencies, @types/react, @types/react-dom, vite, @vitejs/plugin-react, vitest, @postline/shared, vitest (+10 more)

### Community 4 - "db/skills.ts"
Cohesion: 0.22
Nodes (13): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+5 more)

### Community 5 - "pipeline-run.ts"
Cohesion: 0.28
Nodes (12): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), parsePipeline() (+4 more)

### Community 6 - "Button"
Cohesion: 0.13
Nodes (42): Composer(), NotesPanel(), BriefEditor(), HandoffField(), NotesStepBody(), PanelHead(), Shared(), StepPanel() (+34 more)

### Community 7 - "queries.ts"
Cohesion: 0.13
Nodes (41): FORMAT_ICON, PostCard(), SendBackSheet(), ProgressBar(), SkLines(), StageLabel(), NeedsMedia(), RuleCheck() (+33 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.10
Nodes (37): ButtonProps, IconButtonProps, MiniApp(), SceneTiles(), Swatch, Switch(), Coverage(), dayNum() (+29 more)

### Community 10 - "secrets.ts"
Cohesion: 0.13
Nodes (22): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, DEFAULT_QUEUE_LIMIT, envRoutine(), PublicConfig, putSecret() (+14 more)

### Community 11 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.20
Nodes (10): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+2 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (32): AGENT_TOKEN_PREFIX, AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), accountPlatform(), AccountRow (+24 more)

### Community 14 - "Calendar.tsx"
Cohesion: 0.23
Nodes (15): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+7 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.13
Nodes (9): publicSettings(), putSetting(), SettingRow, rules, NWT, seedPost(), WS, configured (+1 more)

### Community 18 - "access.ts"
Cohesion: 0.10
Nodes (28): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+20 more)

### Community 19 - "runs.ts"
Cohesion: 0.11
Nodes (26): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), approvedNeedingMedia(), daysCovered() (+18 more)

### Community 20 - "posts.ts"
Cohesion: 0.13
Nodes (32): createPost(), EDIT_COLUMNS, editPost(), getPost(), listPosts(), NewPost, postDetail(), PostEdit (+24 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.19
Nodes (17): RetryRun(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run, fmtDayTime() (+9 more)

### Community 23 - "RunStage.tsx"
Cohesion: 0.05
Nodes (64): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+56 more)

### Community 24 - "server.ts"
Cohesion: 0.17
Nodes (17): apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS, rpcError() (+9 more)

### Community 25 - "Settings.tsx"
Cohesion: 0.13
Nodes (25): AngleDial(), snap(), AccentPicker(), SettingGroup(), Segmented(), UsageMeter(), Tab, tabPanelProps() (+17 more)

### Community 26 - "format.ts"
Cohesion: 0.19
Nodes (12): AgentIsland(), SHORT, WHAT, SetupGate(), day, displayTz(), makeDay(), makeTime() (+4 more)

### Community 27 - "AiForm.tsx"
Cohesion: 0.21
Nodes (21): AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), KEY_HELP (+13 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (41): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+33 more)

### Community 30 - "NotesPanel.tsx"
Cohesion: 0.21
Nodes (20): FILTERS, NoteRow(), ProjectForm(), IconButton, CopyField(), clearAnchor(), Menu(), EmptyState() (+12 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (38): BELOW, BRIEF_FROM_SETTINGS, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue() (+30 more)

### Community 32 - "Studio.tsx"
Cohesion: 0.18
Nodes (15): AgentLine(), AgentNode, useStudio(), Actions, AgentView, describe(), LiveTab(), pipelineName() (+7 more)

### Community 33 - "cron.ts"
Cohesion: 0.15
Nodes (9): MediaStore, runs(), Data, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted) (+1 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "agent.ts"
Cohesion: 0.07
Nodes (34): accountInProject(), listProjects(), addRunEvents(), claimLocalRun(), countRunPosts(), createScheduledRun(), getRun(), listRunEvents() (+26 more)

### Community 38 - "api/test/pipeline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, Out, pipeline, save()

### Community 40 - "StepTools.tsx"
Cohesion: 0.22
Nodes (8): TOOL_ICON, WorkspaceConfig, RunnerInventory, STEP_TOOLS, StepConfig, StepTool, TOOL_NAME, toolRefSchema

### Community 41 - "Architecture"
Cohesion: 0.20
Nodes (9): A research run, end to end, Architecture, MCP server, Pieces, The big picture, The dashboard, The post lifecycle, Who can call what (+1 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (12): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "shared/src/index.ts"
Cohesion: 0.16
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, needs(), pipeline (+2 more)

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 46 - "Setup.tsx"
Cohesion: 0.20
Nodes (17): WorkspaceForm(), BrandMark(), Sk(), StepBars(), SetupState, useSetup(), Connect(), Done() (+9 more)

### Community 47 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 50 - "rules.ts"
Cohesion: 0.10
Nodes (22): sha256Hex(), approveRequest(), countClients(), createAppToken(), denyRequest(), getClient(), MAX_CLIENTS, OAuthClientRow (+14 more)

### Community 51 - "Shell.tsx"
Cohesion: 0.19
Nodes (15): NAV, Overlays(), ProjectSwitcher(), Shell(), themeItems(), Kbd(), IconLink(), MenuItem (+7 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "stages.ts"
Cohesion: 0.15
Nodes (16): PostListQuery, PostRow, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS (+8 more)

### Community 55 - "lib/api.ts"
Cohesion: 0.11
Nodes (16): Activity, ActivityRun, AgentToken, AiEngine, ConnectRequest, Media, Need, Note (+8 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Hard rules"
Cohesion: 0.15
Nodes (11): ownerOnly(), scheduled(), requireScheduler(), schedulerFor(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout (+3 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "scripts"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.09
Nodes (30): freshNotes(), markNotesUsed(), agentContext(), getSetting(), anthropicComplete(), cap(), cleanScore(), Complete (+22 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "routes/api.ts"
Cohesion: 0.10
Nodes (23): listPostMedia(), addNote(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus (+15 more)

### Community 74 - "checks.ts"
Cohesion: 0.20
Nodes (14): checksFor(), guardrailCheck(), MEDIA_FORMATS, PLATFORM_NAME, postChecks, RuleCheckResult, Platform, PLATFORMS (+6 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "main.tsx"
Cohesion: 0.17
Nodes (6): queryClient, router, APP_NAME, @fontsource-variable/geist, @fontsource-variable/instrument-sans, react-dom

### Community 77 - "compilePlan"
Cohesion: 0.54
Nodes (7): authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "shared/src/index.ts"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "rules.ts"
Cohesion: 0.20
Nodes (8): currency, defaultProjectRules(), Format, platformLimitsSchema, ProjectAccent, projectRulesSchema, shortText, rules

### Community 82 - "src/skills.ts"
Cohesion: 0.13
Nodes (16): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, Skill (+8 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "tools.ts"
Cohesion: 0.18
Nodes (9): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, FORMATS (+1 more)

### Community 85 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+3 more)

### Community 86 - "ChannelMatcher.tsx"
Cohesion: 0.32
Nodes (7): ChannelMatcher(), label(), Row(), Account, SchedulerChannel, PLATFORM_INFO, @tanstack/react-query

### Community 88 - "ProjectForm.tsx"
Cohesion: 0.39
Nodes (6): lines(), ProjectDraft, Tone, toneOf(), TONES, ProjectRules

### Community 89 - "api/test/skills.test.ts"
Cohesion: 0.47
Nodes (4): add(), json(), savePipeline(), SkillOut

### Community 90 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, preview, test, typecheck

### Community 91 - "needsMedia"
Cohesion: 0.67
Nodes (3): Shipped recently, Tools, needsMedia()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 549 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `outbox.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08668076109936575 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09359605911330049 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.12580943570767808 - nodes in this community are weakly interconnected._