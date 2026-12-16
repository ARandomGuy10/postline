# Pipelines

A project's pipeline is the list of steps a research run works through, plus
when it starts on its own. A project can have up to 10 pipelines, for example
"Posts" for text and image posts and "Reels" for short videos. Each has its own
id, name, steps and schedule, runs on its own (two pipelines of a project may
run at the same time, one run per pipeline at a time) and shares the project's
settings, accounts and score bar. Saves from before several pipelines read as
one pipeline with id `main`. Each step is a short prompt plus the tools Claude
may use for it. A run turns the steps that are on into one numbered plan and a
single Claude session follows it in order.

This page is written for people and for agents. To have Claude build a
pipeline for you, point it at this file (or at `GET /api/pipeline/schema`),
describe what you want, and paste the JSON it gives you into
Make > Recipes > ... > Paste a pipeline. Postline checks it before saving.

## Where settings live

- **Project settings** hold what more than one step reads, or what describes
  the brand: what it is, audience, persona and voice, themes, accounts and their
  limits, guardrails (banned claims, links, hashtags, currencies) and visual
  style. Steps read these; they never copy them. In prompts they are named
  `rules.about`, `rules.audience`, `rules.persona`, `rules.tone`,
  `rules.themes`, `rules.banned`, `rules.links`, `rules.hashtags`,
  `rules.currencies`, `rules.visuals`.
- **A step** holds only what that step uses: searches and sites for Web
  research, drafts per run and format mix for Write drafts, and so on.
- **The score bar** is the project's `scoreThreshold`, edited on the Score step.

## Rules Postline enforces

- `review` (Your review) and `schedule` (Schedule) are always present and on,
  and review comes before schedule. Nothing posts without the owner. A recipe
  whose `makes` isn't `post` (see "What a recipe makes") keeps Your review and
  has no Schedule step at all: what it makes stays in Postline.
- `review`, `schedule` and `score` appear at most once.
- At most 20 steps; step ids are unique, lowercase letters, digits and dashes.
- A run won't start while a step needs filling in: Web research or Trend scan
  with no themes in project settings, Watch accounts with no handles, From a
  link with no link, Your own step (`custom`) with no instructions, or a format mix that
  doesn't add up to the drafts per run.
- Warnings don't stop a run. Today there are two: a check step that rewrites
  drafts (Guardrail check `rules`, Fact check `facts`, Slop check `slop`,
  Second opinion `critic`) placed after Score, since its fixes wouldn't be
  scored (every template puts these checks before Score); and, when the
  workspace's engine is the API key (`anthropic`), every step that searches or
  reads the web (Web research, Trend scan, Watch accounts, From a link, Fact
  check, or any step given the `search` or `read` tool): "Needs the computer or
  routines engine". The API-key engine has no web search, so the run still works
  but those steps get no fresh research. A warning, not a blocker, so switching
  engine never stops scheduled runs. `POST /api/pipeline/validate`
  and `GET /api/projects/{id}/pipeline` return them as `warnings`, next to `problems`.
- A test run (`count` smaller than the pipeline's drafts per run) scales the
  format mix by largest remainder, ties going to text: a 3 text / 3 image mix
  tested with 1 draft writes 1 text post, never an image post the project may
  not be able to send.
- Runs can only write research, drafts and scores. Approving, scheduling and
  posting stay with the owner, whatever a step's prompt says.

## History

Postline keeps the last 10 saves of each pipeline (`pipeline_versions`,
migration 0016): when, who saved it (`me`, or `agent:<token name>`) and what it
changed from the save before. A save that changes nothing but the score bar adds
no version. The first save of a pipeline saved before history existed also
keeps how it was before, so that save can be undone too.

- `GET /api/projects/{id}/pipelines/{pipelineId}/versions`: newest first, each
  with `action` (`save`, `restore` or `before`), `savedBy`, `createdAt`,
  `changes` (plain words), `current` and the full `pipeline`.
- `POST /api/projects/{id}/pipelines/{pipelineId}/versions/{versionId}/restore`:
  puts that version back as a new save (action `restore`). A deleted pipeline
  comes back this way if the project has room.
- MCP: `list_pipeline_versions`, `restore_pipeline_version`. In the app:
  Make > Recipes > ... > Version history.

## What a recipe makes (`makes`)

A recipe (the app's word for a pipeline) ends in one kind of thing:

| `makes` | Shown as | Approved ones | Step that makes it |
|---|---|---|---|
| `post` (default) | Posts | go to the scheduler | `draft` (or `video`) |
| `script` | Scripts to film | stay in Postline, ready to film | `script` |
| `clips` | Clip picks | stay in Postline, ready to cut | `clips` (needs the footage Library) |
| `reel` | Reels | stay in Postline for now | `cut` (needs the Library and reel cutting) |

Pipelines saved before this field read as `post`. Every output is a row in
`posts` with `output` set (migration 0020): a run's posts take the run's
`makes` (stored in the run's input), a hand-made one says `output` itself.
Only `output = 'post'` is ever sent: the outbox, coverage, "waiting for a
slot" and `transition()` (which refuses `scheduled` for anything else) all
check it. Scripts are saved as format `video`: hook = the first line said,
body = one spoken line per line, `research.notes` = the shot list. Steps with
`needs` in `GET /api/pipeline/schema` (`cut`) block a run with
"Needs reel cutting ..." until that part ships. Find clips (`clips`) runs
today: it searches the owner's Library with `GET /agent/library` and puts the
picked clips' ids in `libraryIds`. A `custom` step counts
as the making step for any output.

## Shape

```json
{
  "name": "Research to post",
  "template": "basic",
  "schedule": { "enabled": true, "days": ["mon", "thu"], "hour": 8 },
  "keepDays": 7,
  "steps": [
    { "id": "web", "type": "web", "name": "", "on": true, "instructions": "",
      "cfg": { "searches": 6, "fresh": "30d", "prefer": ["reddit.com"], "avoid": [], "focus": "" } },
    { "id": "angles", "type": "angles", "name": "", "on": true, "instructions": "", "cfg": { "count": 6 } },
    { "id": "draft", "type": "draft", "name": "", "on": true, "instructions": "No emojis.",
      "cfg": { "perRun": 6, "mix": { "text": 3, "image": 3, "video": 0 }, "hooks": ["number", "question"] } },
    { "id": "score", "type": "score", "name": "", "on": true, "instructions": "", "cfg": { "below": "rewrite" } },
    { "id": "rules", "type": "rules", "name": "", "on": true, "instructions": "", "cfg": {} },
    { "id": "review", "type": "review", "name": "", "on": true, "instructions": "", "cfg": {} },
    { "id": "schedule", "type": "schedule", "name": "", "on": true, "instructions": "", "cfg": { "spread": "gaps" } }
  ]
}
```

- `schedule`: days (`mon`..`sun`) and hour (0-23) in the workspace's time zone.
- `keepDays`: also start a run when fewer than this many days of posts are
  lined up (waiting for review, approved or scheduled). 0 turns it off. Such
  top-ups run at most twice a day. Each pipeline counts only the posts it
  made, so a video pipeline still tops up while text posts fill the calendar.
  Posts made before Postline recorded the pipeline count for every pipeline
  whose Write drafts step drafts their format (text also covers threads,
  image also covers carousels). Days are posts divided by the project's
  cadence (posts a day times active accounts).
- `name`: the step's own name; empty uses the type's name.
- `instructions`: extra lines for Claude on top of the step's default prompt.
  For `custom`, it is the whole prompt.
- `cfg.brief` (any Claude step but `custom`): the owner's own version of the
  step's prompt. When set it replaces the default prompt (which is built from
  the step's type and settings); leave it out to use the default.
- `cfg.handoff` (any Claude step, up to 300 characters): what the step hands
  to the next one, like "5 questions, each with the thread it came from". The
  plan adds "Hand on to the next step: ..." to that step and "Start from what
  step N handed on." to the next Claude step. This is how a freeform step
  (`custom`, shown as "Your own step") fits anywhere in a pipeline: a run is one
  Claude session, so everything earlier is in its context, and the handoff
  says which part the next step builds on.

## Sessions and checks in Postline ("Make and judge")

By default a run is one Claude session: the Claude that wrote a draft also
checks and scores it. Two optional fields let one pipeline split that up.

- `session: "new"` on a Claude step starts a fresh session there (default
  `"same"`). The Claude steps from one new session to the next are a **leg**.
  A later session gets only this run's post ids (`postIds`), what Postline's
  checks found on them (`postChecks`) and the line the session before handed
  on (`cfg.handoff` of its last step). It reads posts with
  `GET /agent/posts/{id}?view=judge`: text and saved sources, not the research
  notes behind them, so it judges with fresh eyes.
- `cfg.mode: "code"` on a `rules` or `slop` step runs it in Postline itself
  (free, every post of the run, every time): the guardrails a rule can check
  (platform limit, hashtags, links, never-say list, currencies) and the
  built-in slop list. Absent means `"claude"`. Results are stored on each post
  (shown in Review). Failures go to the next session as `postChecks`; with no
  session after the checks, failing posts go back to draft with the failures
  as the note, so the next run rewrites them.
- A later session made only of check steps (`facts`, `critic`, `score`,
  `custom`, `slop`, `rules`) is a **judge**: it edits and scores this run's
  posts and Postline refuses (403) any new post from it.
- Rules (`pipelineProblems`): a code check needs a Claude step before it; the
  next Claude step after a code check must start a new session (Claude can't
  pause mid-session); only a Claude step can start a session; with several
  legs, every step comes before Your review. Code checks after Score don't
  get the "move it above Score" warning: they gate, they don't rewrite.
- A pipeline without either field is one leg and its plan is exactly what it
  was before. `POST /api/pipeline/validate` returns `legs`, how a run would
  split.

Example, "judge the drafts in a separate session" (the `judge` template,
"Make and judge"):

```json
[
  { "id": "notes", "type": "notes", "on": true },
  { "id": "web", "type": "web", "on": true },
  { "id": "angles", "type": "angles", "on": true },
  { "id": "draft", "type": "draft", "on": true },
  { "id": "slop", "type": "slop", "on": true, "cfg": { "mode": "code" } },
  { "id": "rules", "type": "rules", "on": true, "cfg": { "mode": "code" } },
  { "id": "facts", "type": "facts", "on": true, "session": "new" },
  { "id": "score", "type": "score", "on": true, "cfg": { "below": "rewrite" } },
  { "id": "review", "type": "review", "on": true },
  { "id": "schedule", "type": "schedule", "on": true }
]
```

A run of it has three legs: "Make" (notes to draft, no scoring), "Checks in
Postline" (slop and rules as code) and "Judge" (fact check and score, rewrite
once below the bar).

How a run moves: it is one run row (`runs.leg`, migration 0018) with every
leg's plan in `input_json.legs`. When a leg reports done
(`PATCH /agent/runs/{id}` with `leg`), the Worker runs the code legs that
follow, then starts the next Claude leg on the same engine: the runner claims
it, the routine fires again (routines allow 30 fires an hour; when they are
used the run fails on that leg and says so), or the API key is called again
inside the request. The run counts as active (one per pipeline) until its
last leg ends, and the 2-hour pick-up limit counts from the leg's start. A
failed leg can be retried alone, in the same run, from the run log or with
`POST /api/runs/{id}/retry` and `{ "leg": 3 }`; the code checks right before
it run again. The run log shows each leg as a section.

## Step types

| type | who | tools | settings (`cfg`) |
|---|---|---|---|
| `notes` From your notes | Claude | Postline data | |
| `web` Web research | Claude | web search, read pages | `searches` 1-20, `fresh` 7d/30d/1y, `prefer` and `avoid` sites, `focus` |
| `trends` Trend scan | Claude | web search, read pages | |
| `watch` Watch accounts | Claude | web search, read pages | `handles` |
| `source` From a link | Claude | read pages | `url` |
| `angles` Pick angles | Claude | Postline data | `count` 1-20 |
| `calendar` Fill the calendar | Claude | Postline data | |
| `draft` Write drafts | Claude | Postline data | `perRun` 1-12, `mix` {text, image, video} adding up to perRun, `hooks` question/number/contrarian/story |
| `repurpose` Repurpose | Claude | Postline data | |
| `visual` Visual brief | Claude | none | |
| `video` Video script | Claude | none | |
| `slop` Slop check | Claude, or Postline with `mode` code | none | `mode` code/claude |
| `score` Score | Claude | Postline data | `below` drop/rewrite/show |
| `rules` Guardrail check | Claude, or Postline with `mode` code | none | `mode` code/claude |
| `facts` Fact check | Claude | web search, read pages | reads `rules.facts` (Project settings > Product facts) as sources |
| `critic` Second opinion | Claude | none | |
| `review` Your review | You | | |
| `schedule` Schedule | Postline | | `spread` next/daily/gaps |
| `script` Write scripts | Claude | Postline data | `perRun` 1-12, `seconds` 10-180, `style` talking/voiceover |
| `clips` Find clips | Claude | Postline data | needs the footage Library |
| `cut` Cut the reel | your computer (runner, ffmpeg) | | needs the Library and reel cutting |
| `custom` Your own step | Claude | search, read, postline until changed | `handoff` |

## Your notes

Notes are the owner's raw material: a line about something they did, saw or think, with an optional link. Add them in the Ideas tab, over MCP (`add_note`) or with `POST /api/notes`. A run gets the project's unused notes as `context.notes` (newest 30). The `notes` step builds posts on them; when a draft uses notes, the run sends their ids as `noteIds` with `POST /agent/posts`, and they move from New to Used. The post drawer shows the notes a post came from.

## Tools

Any Claude step can change its tools with `cfg.tools`; without it the step
uses its type's tools from the table above. A run is one Claude Code session,
so it gets every tool any step that is on picked, and the plan tells Claude
which step uses which.

| tool | what Claude gets on the owner's computer |
|---|---|
| `search` | WebSearch |
| `read` | WebFetch |
| `postline` | curl to Postline's `/agent` API (always there) |
| `files` | Read, Write, Edit, Glob, Grep in the run's own empty folder |
| `code` | Bash for scripts (always there; in strict mode adds python3, node, jq) |
| `agents` | Agent (helper subagents) |
| `skills` | Skill, limited to the names in `cfg.skills` |
| `connectors` | the owner's MCP servers and claude.ai connectors, limited to the names in `cfg.connectors` |

- `cfg.skills` and `cfg.connectors`: up to 20 names each, as Claude Code shows
  them (`marketing:draft-content`, `claude.ai Notion`). Letters, numbers,
  spaces and `. : @ / + -` only. A step with `skills` or `connectors` on and no
  names isn't ready to run.
- The runner reports the skills and connectors it finds on the computer
  (`PUT /agent/runner/inventory`, shown as `ai.inventory` in
  `GET /api/settings`), so the editor can offer them.
- A guard hook (`runner/guard.mjs`) blocks any connector or skill no step
  picked, any connector tool that posts, publishes, schedules, sends or
  messages, and anything but reads on social, scheduler and email
  connectors. Approving and scheduling stay with the owner.
- Cloud routines use the connectors attached to the routine in claude.ai; the
  plan names the ones a step picked. The Anthropic API key engine has no tools
  beyond what Postline gives it.

## Skills (`cfg.skillIds`)

Any Claude step can follow up to 5 Postline skills: written know-how such as
how to write a hook or grade a post. Unlike `cfg.skills` (Claude Code skills on
the owner's computer, by name), these are stored in Postline and their text
goes into the run plan, so they work on every engine: API key, routines and
the runner.

- Built-in ids: `principles` (Attention principles), `hooks` (Hook writer),
  `grader` (Post grader), `repurpose` (Platform rewrite), `short-video` (Short
  video script), `cta` (Calls to action). Text in
  `packages/shared/src/skills.ts`; `GET /api/pipeline/schema` lists them and
  the ones suggested per step type.
- The owner's own: `POST /api/skills` with `{ "text": "<SKILL.md>" }`,
  `{ "url": "https://github.com/.../SKILL.md" }` (GitHub page links become raw
  links; 64 KB at most) or `{ "name", "description", "body" }`. Add
  `"preview": true` to parse without saving. Name and description come from
  the front matter. Body at most 12,000 characters, HTML stripped. Also
  `GET /api/skills`, `GET|PATCH|DELETE /api/skills/{id}`. Delete is refused
  (409) while a step uses the skill; a pipeline naming a missing skill isn't
  ready to run.
- In the plan, each step line says `(follow skills: Hook writer, ...)` and the
  skills' text follows the steps once each (40,000 characters per run at
  most; later ones are named but left out). The plan tells Claude a skill
  never overrides the steps, the writing rules or the API rules, so a skill
  that asks to post, schedule or message anyone is ignored, and the API
  refuses those anyway.
- New projects' Write drafts step starts with `hooks` and `principles`; the
  Repurpose template's Repurpose step with `repurpose`. Saved pipelines don't
  change.

## Templates

`basic` (Research to post), `notes` (From your notes), `trends` (Trend
jacking), `repurpose` (Repurpose a link), `evergreen` (Evergreen series) and
`judge` (Make and judge: one session writes, Postline checks, a fresh session
judges). They make posts. Prebuilt recipes that make something else:
`scripts` (Write me scripts, `makes: script`), `clips` (Pick clips for a
script, `makes: clips`) and `reel` (Cut a reel from my footage, `makes: reel`);
the last two show what they still need. `POST /api/projects/{id}/pipelines`
takes `makes` to override (an `empty` start with `makes: script` has only
Your review). Every new project starts from
`basic`. The full list with steps is in `GET /api/pipeline/schema`.

## API

- `GET /api/pipeline/schema`: JSON Schema, step types, templates.
- `GET /api/projects`: each project with its `pipelines` (and `pipeline`, the first).
- `PUT /api/projects/{id}/pipeline` with `{ "pipeline": {...}, "scoreThreshold": 70 }`
  saves the pipeline whose `id` matches (`main` when left out); a new id adds a
  pipeline. A 400 lists what's wrong.
- `POST /api/projects/{id}/pipelines` with `{ "name": "Reels", "template": "trends" }`
  or `{ "name": "Reels", "copyOf": "main" }` adds a pipeline, with its schedule off.
  `"template": "empty"` starts with only Your review and Schedule, to build step by step.
- `DELETE /api/projects/{id}/pipelines/{pipelineId}` removes one. Removing the last leaves the project with none (`pipelines: []`); runs then return 409 `no_pipeline` until you create one.
- `POST /api/runs` with `{ "kind": "create", "projectId": "...", "pipelineId": "reels", "count": 1 }`
  starts a test run with one draft; leave `count` out for the pipeline's own and
  `pipelineId` out for the first pipeline.

These sit behind your Cloudflare Access login. Runs use a separate token that
can't change pipelines.
