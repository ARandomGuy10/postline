# Graph Report - postline  (2026-12-11)

## Corpus Check
- 215 files · ~213,223 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1591 nodes · 4411 edges · 88 communities (73 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6bb5dea1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- Settings.tsx
- call
- web/package.json
- rules.ts
- StepTools.tsx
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
- routes/api.ts
- sphere.ts
- queries.ts
- postline-runner.mjs
- shared/src/index.ts
- src/skills.ts
- pipeline.ts
- lib/api.ts
- agent.ts
- Setting up Postline
- shared/package.json
- compilerOptions
- outbox.ts
- Button
- README.md
- rules.ts
- Architecture
- Pipelines
- server.ts
- Commands
- deploy-live.mjs
- db/skills.ts
- StepSkills.tsx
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
- Hard rules
- Ponytail
- ApiError
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- notes.ts
- Studio.tsx
- log
- tools.ts
- oauth.test.ts
- Credits
- api/test/pipeline.test.ts
- coverage.ts
- media.test.ts
- media.test.ts
- 7. Optional extras
- mcp.test.ts
- apply-migrations.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 82 edges
2. `Button` - 69 edges
3. `ApiError` - 56 edges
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

## Communities (88 total, 15 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.13
Nodes (14): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+6 more)

### Community 1 - "Settings.tsx"
Cohesion: 0.06
Nodes (52): themeItems(), AngleDial(), snap(), AccentPicker(), MiniApp(), SceneTiles(), SettingGroup(), Swatch (+44 more)

### Community 2 - "call"
Cohesion: 0.16
Nodes (15): call(), asAgent(), create(), json(), Out, addNote(), json(), list() (+7 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "rules.ts"
Cohesion: 0.18
Nodes (9): currency, Format, FORMATS, platformLimitsSchema, PLATFORMS, PROJECT_ACCENTS, ProjectAccent, projectRulesSchema (+1 more)

### Community 5 - "StepTools.tsx"
Cohesion: 0.27
Nodes (9): NamePicker(), StepTools(), TOOL_ICON, Chip(), STEP_TOOLS, StepConfig, StepTool, TOOL_NAME (+1 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.11
Nodes (36): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+28 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.19
Nodes (25): Icon(), LIMITS, PlatformPreview(), postText(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+17 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.11
Nodes (30): FORMAT_ICON, PostCard(), ButtonProps, IconButtonProps, TextAreaProps, TextInputProps, IconName, ICONS (+22 more)

### Community 10 - "config.ts"
Cohesion: 0.13
Nodes (25): deleteSetting(), getSetting(), settingsFor(), anthropicComplete(), completeFor(), AI_ENGINES, AiEngine, aiReady() (+17 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.08
Nodes (30): AGENT_TOKEN_PREFIX, AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), sha256Hex(), approveRequest(), countClients() (+22 more)

### Community 12 - "api/package.json"
Cohesion: 0.07
Nodes (29): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+21 more)

### Community 13 - "setup.ts"
Cohesion: 0.12
Nodes (25): accountExists(), AccountRow, archiveProject(), createAccount(), createProject(), freeSlug(), getAccount(), listAccounts() (+17 more)

### Community 14 - "react"
Cohesion: 0.13
Nodes (23): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+15 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "ref_vitest"
Cohesion: 0.14
Nodes (12): MAX_RUN_EVENTS, publicSettings(), putSetting(), SettingRow, asRoutine(), NWT, seedPost(), WS (+4 more)

### Community 18 - "access.ts"
Cohesion: 0.08
Nodes (32): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+24 more)

### Community 19 - "runs.ts"
Cohesion: 0.09
Nodes (26): cron(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects(), addRunEvents(), claimLocalRun(), createRunSince() (+18 more)

### Community 20 - "Shell.tsx"
Cohesion: 0.18
Nodes (22): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), Kbd() (+14 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.07
Nodes (56): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+48 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.33
Nodes (11): RetryRun(), RunPanel(), fmtDayTime(), fmtTime(), useRun(), Body(), ICON, KIND (+3 more)

### Community 23 - "stages.ts"
Cohesion: 0.16
Nodes (15): PostListQuery, TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, nextStages() (+7 more)

### Community 24 - "checks.ts"
Cohesion: 0.19
Nodes (14): checksFor(), Account, Shipped recently, Tools, guardrailCheck(), MEDIA_FORMATS, needsMedia(), PLATFORM_NAME (+6 more)

### Community 25 - "routes/api.ts"
Cohesion: 0.08
Nodes (29): addSkill(), builtin(), getSkill(), listSkills(), out(), skillLookup(), SkillOut, SkillRow (+21 more)

### Community 26 - "sphere.ts"
Cohesion: 0.17
Nodes (19): clamp(), hex(), mix(), readPalette(), RGB, toRgb(), WHITE, createReactor() (+11 more)

### Community 27 - "queries.ts"
Cohesion: 0.09
Nodes (52): ProjectSettings(), Section(), SECTIONS, AccountsEditor(), AiFields(), AiForm(), KINDS, OPTIONS (+44 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "shared/src/index.ts"
Cohesion: 0.13
Nodes (21): HandoffField(), DAY, NewPipelineSheet(), Start, lines(), ProjectDraft, ProjectForm(), Field() (+13 more)

### Community 30 - "src/skills.ts"
Cohesion: 0.19
Nodes (18): Frame, Geo, Pointer, stageGeo(), Pal, CREATE, KIND_ICON, Rail() (+10 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.08
Nodes (49): Mix, runPayload(), scaleMix(), withDraftCount(), projectOut(), BriefEditor(), BELOW, compilePlan() (+41 more)

### Community 32 - "lib/api.ts"
Cohesion: 0.11
Nodes (17): Activity, AgentToken, AiEngine, ConnectRequest, Media, Need, Note, NoteStatus (+9 more)

### Community 33 - "agent.ts"
Cohesion: 0.16
Nodes (12): accountInProject(), listProjects(), parse(), plain(), plainText(), AGENT_POST_FIELDS, hits, newPost (+4 more)

### Community 34 - "Setting up Postline"
Cohesion: 0.18
Nodes (11): 1. Get the code, 2. Create the database, 3. Set the secrets, 4. Deploy, 5. Turn on the login, 6. Finish setup in the app, Running it locally (for development), Setting up Postline (+3 more)

### Community 35 - "shared/package.json"
Cohesion: 0.13
Nodes (14): dependencies, zod, devDependencies, exports, zod, main, name, private (+6 more)

### Community 36 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit, noImplicitOverride (+6 more)

### Community 37 - "outbox.ts"
Cohesion: 0.21
Nodes (11): postsInScheduler(), sendablePosts(), setSendError(), workspacesWith(), K, OutboxResult, runOutbox(), runOutboxes() (+3 more)

### Community 38 - "Button"
Cohesion: 0.19
Nodes (26): Composer(), FILTERS, NoteRow(), NotesPanel(), PasteSheet(), Button, IconButton, CopyField() (+18 more)

### Community 40 - "rules.ts"
Cohesion: 0.20
Nodes (10): Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet, Or use a token (+2 more)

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
Nodes (20): ICON, Run, RunEvent, RunPost, buildRail(), classify(), clip(), COARSE (+12 more)

### Community 47 - "StepSkills.tsx"
Cohesion: 0.27
Nodes (11): AddSkillSheet(), SkillRow(), SkillSheet(), StepSkills(), Segmented(), SkillItem, useAddSkill(), useDeleteSkill() (+3 more)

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
Cohesion: 0.18
Nodes (10): 2026-12-04, 2026-12-07, AI engine (`apps/api/src/lib/ai-engine.ts`), Buffer GraphQL API, Claude Code routine fire endpoint, Cloudflare Access JWT, Cloudflare platform, Scheduler adapters (`apps/api/src/scheduler/`) (+2 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Keeping hosted SaaS cheap"
Cohesion: 0.33
Nodes (5): How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, Sell-ready checklist (self-hosted), What hosted SaaS adds later (not now)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Hard rules"
Cohesion: 0.20
Nodes (8): ownerOnly(), scheduled(), Code graph (graphify) and ponytail, Commands, Hard rules, Layout, UI rules (check every screen before showing it), What an agent can and can't do

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "ApiError"
Cohesion: 0.09
Nodes (42): freshNotes(), markNotesUsed(), approvedNeedingMedia(), createPost(), EDIT_COLUMNS, editPost(), getPost(), NewPost (+34 more)

### Community 62 - "check-css.mjs"
Cohesion: 0.40
Nodes (3): ALLOWED, bad, walk()

### Community 63 - "create.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 64 - "rescore.md"
Cohesion: 0.50
Nodes (3): Calling the API, Input, Steps

### Community 73 - "notes.ts"
Cohesion: 0.22
Nodes (6): addNote(), getNote(), NoteRow, NoteStatus, updateNote(), WHERE

### Community 74 - "Studio.tsx"
Cohesion: 0.09
Nodes (35): AgentLine(), AgentNode, PipelineSwitcher(), whenText(), Coverage(), dayNum(), platformName(), PLATFORMS (+27 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "tools.ts"
Cohesion: 0.22
Nodes (7): ApiCall, project, projectOrAll, Tool, TOOL_BY_NAME, TOOLS, version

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

### Community 82 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

### Community 83 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 84 - "mcp.test.ts"
Cohesion: 0.83
Nodes (3): asAgent(), rpc(), tool()

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 551 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipelines` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13277310924369748 - nodes in this community are weakly interconnected._
- **Why does `Step types` connect `Pipelines` to `sphere.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `Settings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06291591046581972 - nodes in this community are weakly interconnected._
- **Why does `Tools` connect `deploy-live.mjs` to `Pipelines`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._