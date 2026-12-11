# Graph Report - postline  (2026-12-11)

## Corpus Check
- 217 files · ~225,335 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 49 file(s) not represented in the graph (top: .css 44, .example 2, .jsonc 2)

## Summary
- 1635 nodes · 4635 edges · 85 communities (71 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 57 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ed2d7c77`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduler/index.ts
- theme.ts
- main.tsx
- web/package.json
- runView.ts
- posts.ts
- PipelineEditor.tsx
- PostDrawer.tsx
- 0001_init.sql
- ui/index.ts
- config.ts
- routes/oauth.ts
- api/package.json
- setup.ts
- Calendar.tsx
- Postline features
- package.json
- settings.ts
- access.ts
- cron.ts
- apply-migrations.ts
- lib/media.ts
- RunLog.tsx
- stages.ts
- server.ts
- db/skills.ts
- agent.ts
- queries.ts
- postline-runner.mjs
- pipeline-run.ts
- ref_cloudflare_workers
- pipeline.ts
- Studio.tsx
- MediaStore
- Setting up Postline
- shared/package.json
- compilerOptions
- Hard rules
- shared/src/index.ts
- README.md
- lib/api.ts
- Architecture
- Pipelines
- runner-offline.test.ts
- Commands
- deploy-live.mjs
- db/skills.ts
- StepSkills.tsx
- web/tsconfig.json
- Backlog
- ref_vitest
- 7. Optional extras
- guard.mjs
- api/tsconfig.json
- main.tsx
- toast
- Postline runner
- Driving Postline from your own agent (MCP)
- shared/tsconfig.json
- Postline
- Ponytail
- posts.ts
- check-css.mjs
- create.md
- rescore.md
- session-start.sh
- StepTools.tsx
- Today.tsx
- log
- media.test.ts
- oauth.test.ts
- Credits
- 7. Optional extras
- apply-migrations.ts
- Changelog
- src/skills.ts
- manual-posts.test.ts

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
- `UI rules (check every screen before showing it)` --references--> `FoldRow()`  [INFERRED]
  CLAUDE.md → apps/web/src/components/ui/Misc.tsx

## Import Cycles
- None detected.

## Communities (85 total, 14 thin omitted)

### Community 0 - "scheduler/index.ts"
Cohesion: 0.09
Nodes (24): BufferScheduler, Gql, MutationResult, PLATFORM_ALIASES, schedulerError(), toPlatform(), bare(), matchByHandle() (+16 more)

### Community 1 - "theme.ts"
Cohesion: 0.07
Nodes (50): themeItems(), AngleDial(), snap(), AccentPicker(), SettingGroup(), UsageMeter(), Tab, tabPanelProps() (+42 more)

### Community 2 - "main.tsx"
Cohesion: 0.23
Nodes (11): call(), addNote(), json(), list(), Note, post(), setupState(), add() (+3 more)

### Community 3 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @floating-ui/react, @fontsource-variable/geist, @fontsource-variable/instrument-sans, lucide-react, @postline/shared, react, react-dom (+30 more)

### Community 4 - "runView.ts"
Cohesion: 0.19
Nodes (11): parse(), plain(), plainText(), AGENT_POST_FIELDS, hits, newPost, postPatch, research (+3 more)

### Community 5 - "posts.ts"
Cohesion: 0.10
Nodes (26): EDIT_COLUMNS, listPosts(), NewPost, postDetail(), PostEdit, PostListQuery, postsInScheduler(), scheduledPerChannel() (+18 more)

### Community 6 - "PipelineEditor.tsx"
Cohesion: 0.08
Nodes (46): fixed(), insertStep(), moveStep(), newId(), orderOk(), stepName(), DAY, HOOKS (+38 more)

### Community 7 - "PostDrawer.tsx"
Cohesion: 0.17
Nodes (25): ProgressBar(), LIMITS, PlatformPreview(), postText(), NeedsMedia(), RuleCheck(), ScoreBreakdown(), SlopFlags() (+17 more)

### Community 8 - "0001_init.sql"
Cohesion: 0.07
Nodes (38): idx_accounts_project, idx_events_post, idx_learnings_project, idx_media_post, idx_metrics_post, idx_posts_project_stage, idx_posts_scheduler, idx_posts_stage_updated (+30 more)

### Community 9 - "ui/index.ts"
Cohesion: 0.10
Nodes (36): NoteRow(), NotesPanel(), NamePicker(), StepTools(), TOOL_ICON, ButtonProps, IconButtonProps, MiniApp() (+28 more)

### Community 10 - "config.ts"
Cohesion: 0.14
Nodes (21): deleteSetting(), settingsFor(), AI_ENGINES, AiEngine, aiEngineOf(), DEFAULT_QUEUE_LIMIT, envRoutine(), PublicConfig (+13 more)

### Community 11 - "routes/oauth.ts"
Cohesion: 0.09
Nodes (24): AGENT_TOKEN_PREFIX, sha256Hex(), approveRequest(), countClients(), createAppToken(), createClient(), createRequest(), denyRequest() (+16 more)

### Community 12 - "api/package.json"
Cohesion: 0.06
Nodes (30): dependencies, @anthropic-ai/sdk, hono, jose, @postline/shared, zod, devDependencies, @cloudflare/vitest-plugin (+22 more)

### Community 13 - "setup.ts"
Cohesion: 0.09
Nodes (34): AgentTokenRow, createAgentToken(), listAgentTokens(), revokeAgentToken(), accountExists(), accountInProject(), accountPlatform(), AccountRow (+26 more)

### Community 14 - "Calendar.tsx"
Cohesion: 0.35
Nodes (11): CalendarGhost(), CalendarWeek(), Day(), dayFmt, postTime(), sameDay(), timeFmt, weekStart() (+3 more)

### Community 15 - "Postline features"
Cohesion: 0.05
Nodes (37): Add a post you wrote, Appearance, Board, Calendar, Choosing how Claude runs, Coming next, Contents, Driving Postline from your own agent (MCP) (+29 more)

### Community 16 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, typescript, typescript-eslint, vitest, engines (+22 more)

### Community 17 - "settings.ts"
Cohesion: 0.20
Nodes (8): startRun(), publicSettings(), putSetting(), SettingRow, NWT, WS, configured, Milestone 3: routine API (2026-12-04)

### Community 18 - "access.ts"
Cohesion: 0.08
Nodes (35): AccessClaims, actorFromClaims(), agentFrom(), Caller, keySet(), requireActor(), resolveActor(), resolveCaller() (+27 more)

### Community 19 - "cron.ts"
Cohesion: 0.18
Nodes (18): cron(), Route, routeFor(), seenDay(), startScheduledRuns(), pruneOAuth(), daysCovered(), scheduledProjects() (+10 more)

### Community 20 - "apply-migrations.ts"
Cohesion: 0.18
Nodes (14): TransitionInput, PostEvent, Actor, ACTORS, AGENT_FORBIDDEN, BOARD_COLUMNS, checkTransition(), nextStages() (+6 more)

### Community 21 - "lib/media.ts"
Cohesion: 0.08
Nodes (54): countPostMedia(), deleteMediaRow(), getMedia(), insertMedia(), mediaByToken(), mediaIds(), MediaRow, monthOf() (+46 more)

### Community 22 - "RunLog.tsx"
Cohesion: 0.21
Nodes (15): RetryRun(), RunPanel(), Drawer(), Run, fmtDayTime(), fmtTime(), keys, useRetryRun() (+7 more)

### Community 23 - "stages.ts"
Cohesion: 0.18
Nodes (23): AiFields(), AiForm(), KINDS, listText(), OPTIONS, seenLabel(), useWebPipelines(), KEY_HELP (+15 more)

### Community 24 - "server.ts"
Cohesion: 0.05
Nodes (51): checksFor(), apiFor(), capabilities, handle(), MANAGER_PROMPT, mountMcp(), PROMPTS, PROTOCOL_VERSIONS (+43 more)

### Community 25 - "db/skills.ts"
Cohesion: 0.18
Nodes (15): addSkill(), builtin(), countSkills(), deleteSkill(), getSkill(), listSkills(), out(), SkillOut (+7 more)

### Community 26 - "agent.ts"
Cohesion: 0.19
Nodes (16): AgentIsland(), SHORT, WHAT, NAV, Overlays(), ProjectSwitcher(), Shell(), Kbd() (+8 more)

### Community 27 - "queries.ts"
Cohesion: 0.18
Nodes (23): AccountsEditor(), WorkspaceForm(), SetupGate(), Button, BrandMark(), Sk(), IconTiles(), StepBars() (+15 more)

### Community 28 - "postline-runner.mjs"
Cohesion: 0.16
Nodes (16): API, BUILTIN, claudeArgs(), clip(), headers, here, installGuard(), mcpName() (+8 more)

### Community 29 - "pipeline-run.ts"
Cohesion: 0.27
Nodes (13): skillLookup(), Mix, runPayload(), scaleMix(), withDraftCount(), pipelineOut(), projectOut(), parsePipeline() (+5 more)

### Community 31 - "pipeline.ts"
Cohesion: 0.09
Nodes (36): BELOW, BRIEF_FROM_SETTINGS, compilePlan(), emptySteps(), FRESH, HOOKS, isDue(), legacySchema (+28 more)

### Community 32 - "Studio.tsx"
Cohesion: 0.15
Nodes (20): AgentLine(), AgentNode, useStartRun(), useStudio(), RunSheet(), Actions, AgentView, describe() (+12 more)

### Community 33 - "MediaStore"
Cohesion: 0.20
Nodes (6): MediaStore, Media storage, How Postline is sold, Keeping hosted SaaS cheap, Self-hosted: what the buyer does, What hosted SaaS adds later (not now)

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
Cohesion: 0.11
Nodes (24): ownerOnly(), addRunEvents(), claimLocalRun(), countRunPosts(), getRun(), listRunEvents(), listRunPosts(), listRuns() (+16 more)

### Community 38 - "shared/src/index.ts"
Cohesion: 0.15
Nodes (10): asAgent(), rpc(), tool(), local, MONDAY_0830_AMS, Need, Out, pipeline (+2 more)

### Community 40 - "lib/api.ts"
Cohesion: 0.07
Nodes (41): ChannelMatcher(), label(), Row(), lines(), ProjectDraft, ProjectForm(), dayNum(), platformName() (+33 more)

### Community 41 - "Architecture"
Cohesion: 0.15
Nodes (12): runs(), A research run, end to end, Architecture, Data, MCP server, Scheduler adapters, The big picture, The dashboard (+4 more)

### Community 42 - "Pipelines"
Cohesion: 0.18
Nodes (12): score(), API, Pipelines, Rules Postline enforces, Shape, Skills (`cfg.skillIds`), Step types, Templates (+4 more)

### Community 43 - "runner-offline.test.ts"
Cohesion: 0.25
Nodes (6): local, MONDAY_0830_AMS, Need, needs(), pipeline, withRoutine

### Community 44 - "Commands"
Cohesion: 0.22
Nodes (9): Agents (MCP), Calling the API locally, Checks one at a time, Code graph (for contributors and Claude sessions), Commands, Database (D1), Deploying, Everyday (+1 more)

### Community 45 - "deploy-live.mjs"
Cohesion: 0.29
Nodes (4): approvedFile, blocked, listing, MIGRATIONS

### Community 46 - "db/skills.ts"
Cohesion: 0.05
Nodes (64): clamp(), Engine, Frame, Geo, Pointer, stageGeo(), hex(), mix() (+56 more)

### Community 47 - "StepSkills.tsx"
Cohesion: 0.17
Nodes (23): BriefEditor(), HandoffField(), StepPanel(), ProjectSettings(), Section(), SECTIONS, AddSkillSheet(), skillNames() (+15 more)

### Community 48 - "web/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, jsx, lib, types, extends, include, ../../tsconfig.base.json

### Community 49 - "Backlog"
Cohesion: 0.29
Nodes (6): AI engines, Backlog, Next up, Pipelines, Product and selling, Runs and visibility

### Community 50 - "ref_vitest"
Cohesion: 0.20
Nodes (6): createScheduledRun(), seedPost(), at, post(), seedOtherWorkspace(), ulid()

### Community 51 - "7. Optional extras"
Cohesion: 0.23
Nodes (17): FORMAT_ICON, PostCard(), EmptyHero(), Ghost(), SkLines(), ScoreBar(), Post, useOverlayParam() (+9 more)

### Community 53 - "api/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, extends, include, ../../tsconfig.base.json

### Community 55 - "toast"
Cohesion: 0.24
Nodes (15): Composer(), FILTERS, IconButton, CopyField(), FoldRow(), toast(), Note, NoteStatus (+7 more)

### Community 56 - "Postline runner"
Cohesion: 0.29
Nodes (6): Keep it running (optional, macOS), One-time setup, Postline runner, Run it, The run log, What Claude can do

### Community 57 - "Driving Postline from your own agent (MCP)"
Cohesion: 0.17
Nodes (12): scheduled(), Check that it needs sign-in, Connect the Claude app (phone, web, desktop), Driving Postline from your own agent (MCP), How the sign-in works, Is it safe that anyone can reach /mcp?, Let Claude's servers reach Postline (Cloudflare Access), Not built yet (+4 more)

### Community 58 - "shared/tsconfig.json"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, extends, include, ../../tsconfig.base.json

### Community 59 - "Postline"
Cohesion: 0.33
Nodes (6): Contributing, Documentation, Get started, Postline, Stack, What it does

### Community 60 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 61 - "posts.ts"
Cohesion: 0.08
Nodes (37): freshNotes(), createPost(), editPost(), getPost(), PostRow, setScore(), agentContext(), cap() (+29 more)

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
Nodes (21): listPostMedia(), addNote(), deleteNote(), getNote(), listNotes(), markNotesUsed(), NoteRow, notesForPost() (+13 more)

### Community 74 - "Today.tsx"
Cohesion: 0.23
Nodes (14): Coverage(), EmptyState(), ProjectDot(), SectionLabel(), StatTile(), StatTiles(), day, fmtAgo() (+6 more)

### Community 75 - "log"
Cohesion: 0.29
Nodes (8): findSkills(), log(), mcpList(), okName(), parseMcpList(), reportInventory(), skillMeta(), skillsIn()

### Community 76 - "media.test.ts"
Cohesion: 0.40
Nodes (3): MediaJson, PNG, usage()

### Community 77 - "oauth.test.ts"
Cohesion: 0.44
Nodes (8): redirectMatches(), authorize(), connect(), fetchApp(), mcp(), register(), s256(), token()

### Community 79 - "7. Optional extras"
Cohesion: 0.40
Nodes (5): 7. Optional extras, Let runs reach Postline (routines or the runner), Let your own agent in (MCP), Store images and video, Switch on sending

### Community 80 - "apply-migrations.ts"
Cohesion: 0.36
Nodes (6): addDays(), computeCoverage(), CoverageDay, CoverageInput, CoverageResult, base

### Community 81 - "Changelog"
Cohesion: 0.50
Nodes (3): Changelog, Milestone 1: scaffold (2026-12-04), Milestone 2: dashboard

### Community 82 - "src/skills.ts"
Cohesion: 0.14
Nodes (14): STEP_TYPES, BUILTIN, BUILTIN_SKILLS, humanName(), isBuiltinSkillId(), parseSkillMd(), RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX (+6 more)

### Community 83 - "manual-posts.test.ts"
Cohesion: 0.47
Nodes (4): asAgent(), create(), json(), Out

## Knowledge Gaps
- **20 isolated node(s):** `@postline/shared`, `zod`, `@cloudflare/workers-types`, `wrangler`, `RFC-9728` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 548 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `score()` connect `Pipelines` to `settings.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **What connects `@postline/shared`, `zod`, `@cloudflare/workers-types` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `scheduler/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08668076109936575 - nodes in this community are weakly interconnected._
- **Why does `read()` connect `Pipelines` to `deploy-live.mjs`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `theme.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06558441558441558 - nodes in this community are weakly interconnected._
- **Should `web/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `posts.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10416666666666667 - nodes in this community are weakly interconnected._