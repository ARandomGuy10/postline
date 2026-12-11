# Graph Report - postline  (2026-12-11)

## Corpus Check
- 215 files · ~214,004 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1607 nodes · 4542 edges · 88 communities (74 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f519fb07`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- ApiError
- web/package.json
- tools.ts
- Icon
- PipelineEditor.tsx
- shared/src/index.ts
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
- cron.ts
- lib/media.ts
- RunLog.tsx
- stages.ts
- Studio.tsx
- routes/api.ts
- sphere.ts
- queries.ts
- postline-runner.mjs
- ProjectSettings.tsx
- RunStage.tsx
- pipeline.ts
- PipelineSwitcher.tsx
- access.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- ApiError
- ref_vitest
- README.md
- Driving Postline from your own agent (MCP)
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- runView.ts
- Button
- web/tsconfig.json
- Backlog
- Engine
- StepTools.tsx
- guard.mjs
- api/tsconfig.json
- createSymbiote
- 2026-12-04
- Postline runner
- How Postline is sold
- shared/tsconfig.json
- Hard rules
- Ponytail
- agent.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- StepTools.tsx
- Studio.tsx
- log
- oauth.test.ts
- coverage.ts
- Credits
- schedulerFor
- CLAUDE.md
- Postline
- apply-migrations.ts
- manual-posts.test.ts
- checks.test.ts
- 7. Optional extras
- apply-migrations.ts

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

## Communities (88 total, 14 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.11
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.07
Nodes (44): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), Swatch, Accent (+36 more)

### Community 2 - "ApiError"
Cohesion: 0.22
Nodes (10): call(), MediaJson, PNG, usage(), addNote(), json(), list(), Note (+2 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "tools.ts"
Cohesion: 0.20
Nodes (8): currency, Format, FORMATS, platformLimitsSchema, PROJECT_ACCENTS, ProjectAccent, projectRulesSchema, shortText

### Community 5 - "Icon"
Cohesion: 0.15
Nodes (22): SetupGate(), BrandMark(), Sk(), StepBars(), useProjects(), useSetup(), queryClient, router (+14 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.10
Nodes (41): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), BriefEditor(), DAY (+33 more)

### Community 7 - "shared/src/index.ts"
Cohesion: 0.16
Nodes (27): ProgressBar(), LIMITS, PlatformPreview(), postText(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+19 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.10
Nodes (39): ProjectSettings(), Section(), SECTIONS, FORMAT_ICON, PostCard(), AccountsEditor(), ButtonProps, IconButton (+31 more)

### Community 10 - "config.ts"
Cohesion: 0.12
Nodes (26): deleteSetting(), getSetting(), settingsFor(), AI_ENGINES, AiEngine, aiEngineOf(), envRoutine(), getSecret() (+18 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.08
Nodes (30): AGENT_TOKEN_PREFIX, AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), addNote(), approveRequest() (+22 more)

### Community 12 - "api/package.json"
Cohesion: 0.07
Nodes (29): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+21 more)

### Community 13 - "setup.ts"
Cohesion: 0.12
Nodes (27): accountExists(), accountPlatform(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount() (+19 more)

### Community 14 - "react"
Cohesion: 0.23
Nodes (15): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+7 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.14
Nodes (11): publicSettings(), putSetting(), SettingRow, asRoutine(), NWT, seedPost(), WS, at (+3 more)

### Community 18 - "access.ts"
Cohesion: 0.07
Nodes (35): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+27 more)

### Community 19 - "runs.ts"
Cohesion: 0.08
Nodes (35): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), addRunEvents(), claimLocalRun(), countRunPosts() (+27 more)

### Community 20 - "cron.ts"
Cohesion: 0.15
Nodes (21): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), Kbd() (+13 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (56): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+48 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.16
Nodes (14): RetryRun(), RunPanel(), Run, RunEvent, RunPost, fmtTime(), useRetryRun(), events (+6 more)

### Community 23 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 24 - "Studio.tsx"
Cohesion: 0.20
Nodes (14): checksFor(), Account, guardrailCheck(), MEDIA_FORMATS, PLATFORM_NAME, postChecks, RuleCheckResult, Platform (+6 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 26 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 27 - "queries.ts"
Cohesion: 0.08
Nodes (44): AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), ChannelMatcher() (+36 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "ProjectSettings.tsx"
Cohesion: 0.36
Nodes (5): ProjectDraft, Tone, toneOf(), TONES, ProjectRules

### Community 30 - "RunStage.tsx"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (38): BELOW, compilePlan(), defaultStepBrief(), emptySteps(), FRESH, HOOKS, isDue(), legacySchema (+30 more)

### Community 32 - "PipelineSwitcher.tsx"
Cohesion: 0.20
Nodes (13): DAY, NewPipelineSheet(), PipelineSwitcher(), Start, whenText(), Project, DISPLAY_TZ, fmtDayTime() (+5 more)

### Community 33 - "access.ts"
Cohesion: 0.28
Nodes (14): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), draftsPerRun() (+6 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "ApiError"
Cohesion: 0.16
Nodes (28): createPost(), EDIT_COLUMNS, editPost(), getPost(), NewPost, PostEdit, PostRow, postsInScheduler() (+20 more)

### Community 38 - "ref_vitest"
Cohesion: 0.23
Nodes (8): asAgent(), rpc(), tool(), add(), json(), savePipeline(), SkillOut, DEFAULT_PIPELINE

### Community 40 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.17
Nodes (12): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+4 more)

### Community 41 - "Architecture"
Cohesion: 0.18
Nodes (10): A research run, end to end, Architecture, Data, MCP server, Pieces, The big picture, The dashboard, The post lifecycle (+2 more)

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
Cohesion: 0.21
Nodes (15): ICON, buildRail(), classify(), clip(), COARSE, deriveRun(), host(), ItemKind (+7 more)

### Community 47 - "Button"
Cohesion: 0.11
Nodes (47): Composer(), FILTERS, NotesPanel(), AddSkillSheet(), SkillRow(), SkillSheet(), StepSkills(), SendBackSheet() (+39 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 51 - "StepTools.tsx"
Cohesion: 0.27
Nodes (9): NamePicker(), StepTools(), TOOL_ICON, Chip(), STEP_TOOLS, StepConfig, StepTool, TOOL_NAME (+1 more)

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

### Community 57 - "How Postline is sold"
Cohesion: 0.50
Nodes (3): How Postline is sold, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Hard rules"
Cohesion: 0.25
Nodes (6): ownerOnly(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it)

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "agent.ts"
Cohesion: 0.07
Nodes (35): freshNotes(), markNotesUsed(), accountInProject(), agentContext(), listProjects(), cap(), cleanScore(), Complete (+27 more)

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
Nodes (21): listPostMedia(), deleteNote(), getNote(), listNotes(), NoteRow, notesForPost(), NoteStatus, updateNote() (+13 more)

### Community 74 - "Studio.tsx"
Cohesion: 0.10
Nodes (36): AgentLine(), AgentNode, NoteRow(), Coverage(), dayNum(), platformName(), PLATFORMS, ProjectDot() (+28 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "oauth.test.ts"
Cohesion: 0.20
Nodes (8): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version, PLATFORMS

### Community 77 - "coverage.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "schedulerFor"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, Out, pipeline, save()

### Community 80 - "CLAUDE.md"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 82 - "apply-migrations.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

### Community 84 - "checks.test.ts"
Cohesion: 0.33
Nodes (5): Shipped recently, Tools, needsMedia(), defaultProjectRules(), rules

### Community 85 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 541 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11153846153846154 - nodes in this community are weakly interconnected._
- **Why does `score()` connect `Pipelines` to `ref_vitest`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.070578231292517 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `Icon` be split into smaller, more focused modules?**
  _Cohesion score 0.1471264367816092 - nodes in this community are weakly interconnected._