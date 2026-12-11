# Graph Report - postline  (2026-12-11)

## Corpus Check
- 215 files · ~213,187 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1602 nodes · 4520 edges · 85 communities (72 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d4e16e53`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- call
- web/package.json
- rules.ts
- Button
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- react
- Postline features
- package.json
- ref_vitest
- access.ts
- runs.ts
- Shell.tsx
- lib/media.ts
- RunLog.tsx
- stages.ts
- checks.ts
- db/skills.ts
- sphere.ts
- lib/api.ts
- postline-runner.mjs
- shared/src/index.ts
- src/skills.ts
- pipeline.ts
- Studio.tsx
- pipeline-run.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- outbox.ts
- AgentsSection.tsx
- README.md
- rules.ts
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- db/skills.ts
- queries.ts
- web/tsconfig.json
- Backlog
- coverage.ts
- ref_vitest
- guard.mjs
- api/tsconfig.json
- RunStage.tsx
- 2026-12-04
- Postline runner
- Keeping hosted SaaS cheap
- shared/tsconfig.json
- cron.ts
- Ponytail
- ApiError
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- routes/api.ts
- Today.tsx
- log
- tools.ts
- oauth.test.ts
- Credits
- api/test/pipeline.test.ts
- coverage.ts
- media.test.ts
- src/skills.ts
- manual-posts.test.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 82 edges
2. `Button` - 69 edges
3. `ApiError` - 58 edges
4. `react` - 51 edges
5. `toast()` - 36 edges
6. `PipelineEditor()` - 34 edges
7. `call()` - 31 edges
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

## Communities (85 total, 13 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.11
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.08
Nodes (37): themeItems(), AngleDial(), snap(), Accent, ACCENTS, angleVars(), Appearance, applyAppearance() (+29 more)

### Community 2 - "call"
Cohesion: 0.16
Nodes (14): call(), MediaJson, PNG, usage(), addNote(), json(), list(), Note (+6 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (37): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+29 more)

### Community 4 - "rules.ts"
Cohesion: 0.20
Nodes (8): currency, Format, FORMATS, platformLimitsSchema, PROJECT_ACCENTS, ProjectAccent, projectRulesSchema, shortText

### Community 5 - "Button"
Cohesion: 0.14
Nodes (25): ProjectForm(), WorkspaceForm(), SetupGate(), Button, BrandMark(), Sk(), StepBars(), useProjects() (+17 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (40): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+32 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.17
Nodes (25): FoldRow(), ProgressBar(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags(), Post, useEditPost() (+17 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.10
Nodes (34): ButtonProps, IconButtonProps, AccentPicker(), MiniApp(), SceneTiles(), Swatch, Switch(), SwitchRow() (+26 more)

### Community 10 - "config.ts"
Cohesion: 0.10
Nodes (25): approvedNeedingMedia(), deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, aiReady(), envRoutine(), PublicConfig (+17 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.08
Nodes (28): AGENT_TOKEN_PREFIX, AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients() (+20 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.10
Nodes (28): accountExists(), accountInProject(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug() (+20 more)

### Community 14 - "react"
Cohesion: 0.22
Nodes (16): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+8 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.11
Nodes (19): createScheduledRun(), startRun(), getSetting(), publicSettings(), putSetting(), SettingRow, asRoutine(), rules (+11 more)

### Community 18 - "access.ts"
Cohesion: 0.18
Nodes (17): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+9 more)

### Community 19 - "runs.ts"
Cohesion: 0.10
Nodes (22): addRunEvents(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns(), MAX_RUN_EVENTS, RunEvent (+14 more)

### Community 20 - "Shell.tsx"
Cohesion: 0.19
Nodes (22): NAV, Overlays(), ProjectSwitcher(), Shell(), Composer(), FILTERS, NoteRow(), NotesPanel() (+14 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (55): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), listPostMedia(), mediaByToken(), mediaIds(), MediaRow (+47 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.19
Nodes (17): RetryRun(), RunPanel(), Drawer(), Frame(), FullView(), OverlayProps, useModal(), Run (+9 more)

### Community 23 - "stages.ts"
Cohesion: 0.11
Nodes (23): EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, PostRow, Sendable (+15 more)

### Community 24 - "checks.ts"
Cohesion: 0.19
Nodes (14): checksFor(), Account, Shipped recently, Tools, guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME (+6 more)

### Community 25 - "db/skills.ts"
Cohesion: 0.18
Nodes (16): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), skillLookup() (+8 more)

### Community 26 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 27 - "lib/api.ts"
Cohesion: 0.08
Nodes (40): AiFields(), AiForm(), KINDS, OPTIONS, seenLabel(), ChannelMatcher(), label(), Row() (+32 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "shared/src/index.ts"
Cohesion: 0.31
Nodes (6): lines(), ProjectDraft, Tone, toneOf(), TONES, ProjectRules

### Community 30 - "src/skills.ts"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (36): TOOL_ICON, BELOW, compilePlan(), DEFAULT_PIPELINE, defaultStepBrief(), FRESH, HOOKS, isDue() (+28 more)

### Community 32 - "Studio.tsx"
Cohesion: 0.12
Nodes (25): AgentLine(), AgentNode, DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), ProjectSettings() (+17 more)

### Community 33 - "pipeline-run.ts"
Cohesion: 0.15
Nodes (23): Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun(), firstOn() (+15 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.12
Nodes (16): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, 7. Optional extras, Let runs reach Postline (routines or the runner) (+8 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "outbox.ts"
Cohesion: 0.13
Nodes (17): ownerOnly(), postsInScheduler(), sendablePosts(), setSendError(), workspacesWith(), K, OutboxResult, runOutbox() (+9 more)

### Community 38 - "AgentsSection.tsx"
Cohesion: 0.20
Nodes (15): SettingGroup(), CopyField(), EmptyState(), UsageMeter(), AgentToken, AgentsSection(), ConnectSheet(), KEY (+7 more)

### Community 40 - "rules.ts"
Cohesion: 0.17
Nodes (12): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+4 more)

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
Cohesion: 0.13
Nodes (19): ICON, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE, deriveRun() (+11 more)

### Community 47 - "queries.ts"
Cohesion: 0.13
Nodes (36): SECTIONS, AddSkillSheet(), SkillRow(), SkillSheet(), StepSkills(), FORMAT_ICON, PostCard(), SendBackSheet() (+28 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 51 - "ref_vitest"
Cohesion: 0.40
Nodes (5): escape(), PATTERNS, PHRASE_RES, SLOP_PHRASES, SlopFlag

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 54 - "RunStage.tsx"
Cohesion: 0.36
Nodes (5): createSymbiote(), followPointer(), grab(), simulate(), snap()

### Community 55 - "2026-12-04"
Cohesion: 0.20
Nodes (9): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`), Scheduler is pluggable (differs from the spec) (+1 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Keeping hosted SaaS cheap"
Cohesion: 0.18
Nodes (7): MediaStore, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "cron.ts"
Cohesion: 0.13
Nodes (19): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), createRunSince(), timeOutStaleRuns(), Env (+11 more)

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.08
Nodes (50): createPost(), editPost(), getPost(), setScore(), transition(), agentContext(), projectBy(), claimLocalRun() (+42 more)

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
Nodes (23): addNote(), deleteNote(), freshNotes(), getNote(), listNotes(), markNotesUsed(), NoteRow, notesForPost() (+15 more)

### Community 74 - "Today.tsx"
Cohesion: 0.14
Nodes (23): AgentIsland(), SHORT, WHAT, Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot() (+15 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "tools.ts"
Cohesion: 0.20
Nodes (8): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, PLATFORMS

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "api/test/pipeline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, Out, pipeline, save()

### Community 80 - "coverage.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "media.test.ts"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, StepType, BUILTIN, BUILTIN_SKILLS, humanName(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 542 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11153846153846154 - nodes in this community are weakly interconnected._
- **Why does `needsMedia()` connect `checks.ts` to `routes/api.ts`, `PostDrawer.tsx`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08048780487804878 - nodes in this community are weakly interconnected._
- **Why does `Driving Postline from your own agent (MCP)` connect `rules.ts` to `checks.ts`, `README.md`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._