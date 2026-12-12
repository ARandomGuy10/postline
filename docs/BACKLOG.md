# Backlog

Ideas agreed with Surya but not built yet. Newest decisions first. Move an item out when it ships (and note the PR).

## Next up

**Direction (Surya, 2026-12-10):** build the pipeline engine, not its content. Postline's job is letting each owner build a flexible pipeline (steps, tools, skills, outputs such as posts or videos), because what a pipeline needs differs per project. Built-in skills and templates are starting points, not the product. Judge new items by whether they make pipelines more flexible.

Ranked 2026-12-09 by how much each helps the user plus how much it makes someone buy (each out of 10, estimates). Roadmap pages: "Postline bets by buyer value" (https://claude.ai/artifact/D6UAHrWgBgBmi6B9Piic5y), round 1 by impact vs effort (https://claude.ai/artifact/JEAwzZcYb4bPb76JPNQSQK).

- **Real stuff in, not slop out (18).** Notes inbox and Slop check shipped (see below). Left: Claude asks you one question when a draft has no real detail, and you answer it in Review; voice memos.
- **Phone manager you talk to (18).** Claude app part shipped (see below). Left, so no buyer is locked to one assistant (Surya): ChatGPT (its connectors/apps over the same MCP server and OAuth), a Telegram bot for anyone, editing a post already in the scheduler from the phone, approving from the phone (needs a deliberate owner-only path, not an agent right), CIMD so Claude skips registration, and a listing in the Claude connector directory.
- **Always-on manager (17).** Top-ups that keep N days covered already ship. Left: result check-ins at +24h/+72h, one daily digest, approve from a phone notification. See the always-on proposal.
- **Learns from what lands (16).** Metrics from the scheduler, approved-vs-draft diffs and reject reasons become weekly suggested changes (voice, themes, score weights) shown as a diff you accept. More like this / Less like this on posted posts.
- **Reply co-pilot (16).** Daily list of conversations worth joining and comments on your posts, each with a drafted reply; you send. Needs platform read access and a terms review.
- **Install in one command (15).** Deploy script or button plus built-in passkey login, so buyers skip Cloudflare Access and the terminal.
- **Repurpose anything (15).** Paste a blog, YouTube or podcast link, get a week of posts. Mostly a template plus a link input on runs.
- **Our own scheduler (13, Surya wants it next after the above).** Stop relying on Buffer: post directly through platform APIs as another `Scheduler` adapter, starting with the owner's own accounts (OAuth per platform, token refresh, our own queue and posting times). Bluesky, Mastodon and Threads are free; LinkedIn needs app review; X is pay per use (about $0.015 a plain post, $0.20 with a link, Nov 2026).
- **Make reels (Surya, 2026-12-09).** A pipeline step anyone can add from the library, "Make the reel", after Video script: motion graphics, cuts and export, subtitles, and optional reference clips. Tools Surya picked: Remotion and HyperFrames (graphics; both ship official Claude Code skills), FFmpeg (cuts and export), yt-dlp (download references, only ones the owner has the right to use), and "algrohack" for script and subtitles (not found publicly yet; ask Surya for the link). How it fits:
  - Rendering runs programs, so it depends on the AI engine. The computer runner can do everything (Claude Code with Run code plus the tools' skills). Cloud routines probably can too (check the sandbox limits for installing and rendering first). The API-key engine runs in the Worker and can't render: there the step writes the script and subtitles only, and the editor says rendering needs another engine, the same way it flags steps that aren't ready.
  - The finished video needs somewhere to live so it shows on the draft and goes to the scheduler: media storage shipped (R2 with a free-tier guard); R2 still has to be enabled on the live account.
  - Review needs a video player for reel drafts; the scheduler adapters already send video by URL.
  - Today, without this: install the Remotion and HyperFrames skills on the Mac and pick them in a Video script step under Tools > Skills on your computer, with Run code on. The video stays on the computer.
  - Start with a mockup, then the routine-limits check, then storage.
- **Skills from videos (Surya, 2026-12-10: backlog only).** A generic way to turn any trusted YouTube video, playlist or channel into a skill a step can follow, not a content feature: the computer runner pulls transcripts and on-screen text (yt-dlp captions, local Whisper when there are none; YouTube blocks cloud IPs, so not in the Worker or cloud routines) and writes one skill where every rule cites its video and minute, then imports it through the existing add-skill box (PR 39). Optional self-check: a step can check its output against the skill's rules. Seen in a reel by @jens.heitmann; reference JensHeitmann/youtube-to-agent (MIT, local, no key); trend finder mvanhorn/last30days-skill (check licence). About 2 to 3 days.
- **Ideas from the "EBC Studio" reel (Surya, 2026-12-12: backlog only, to prioritise later).** Seen in @ikevinvu's reel (instagram.com/reel/DgyV5SQBGa2, no public code); summary card in project files `postline/research/reel-ebc-studio/summary.png`. Suggested order 1 to 6:
  1. *Own outlier score (small).* On Results, each post's views ÷ the median of the project's recent posts ("1.3x"), plus "N comments to answer". Uses metrics we already read. Reel watch time and 3-second skip % come from the Instagram API (`ig_reels_avg_watch_time`, `reels_skip_rate`) once we read Instagram directly.
  2. *Outlier research (medium).* The Watch accounts step shows posts "breaking out, at least 2x their usual" (views ÷ that account's median) for Instagram, TikTok and YouTube, with Skip, Save and "Make one like this" (starts a run with it as the reference). Needs the social data source item below for competitor posts.
  3. *Reply co-pilot, the concrete version (medium).* Joins the Reply co-pilot item above: per post, each comment with a drafted reply in the owner's voice (learned from past replies), amber flags such as "Replies to a purchase: promise no delivery dates" or "Emoji only, fine to skip", empty = skip, Hold, Send. Instagram Graph API reads comments and replies on the owner's own media.
  4. *Footage library (medium-large).* Drop a long video, it's cut into short clips (ffmpeg scene cuts), each tagged by a vision model, searchable, with Approved / To review / Never use. Runner-side cutting; needs R2 on the live account.
  5. *Recreate a reference (large).* A saved reference becomes a shot list (shots, length, voice or music); Claude picks a matching own clip per shot by tags and renders on the reference's timing with the brand kit (fonts, word-by-word captions). Part of Make reels; needs 4.
  6. *Reference vs ours in Review.* Two synced players (Play both), Mark final, Feedback into the next render, earlier versions. Needs Make reels.
  - Smaller idea: group the menu by stage (Pre-production: footage, research, saved; Production; Post production: insights; Settings: brand kit).
- **Visual posts (14).** Carousels and quote cards rendered from the theme as images. Media storage is built; needs R2 enabled on the live account.
- **Postline in everyone's assistant (13).** A Claude plugin with a skill (draft posts in my voice, what's waiting), then the same for ChatGPT and others.
- **Other AI engines (Surya, 2026-12-09):** start with Claude, but buyers must be able to bring ChatGPT/Codex and others. Keep every engine and assistant behind the existing interfaces.
- **Things only Surya can do:** switch on Settings > Scheduler > "Send approved posts" (posts publicly); `git pull` on the Mac so the runner gets the step reporting in `routines/create.md`; paste the new `routines/create.md` into the claude.ai create routine.

## Shipped recently

| Merged | PR | What shipped |
| --- | --- | --- |
| 2026-12-12 | 64 | Make and judge in the app: "Start a new Claude session here" on a Claude step draws a "New session" divider, Guardrail and Slop checks pick "Runs in" Postline or Claude ("Runs in Postline" on the step), the run log shows each leg (Make, Checks in Postline, Judge) with how it went and "Try this part again" on a failed one, the live rail shows what Postline's checks found |
| 2026-12-12 | 61 | Make and judge: `step.session "new"` starts a fresh Claude session, `cfg.mode "code"` runs Guardrail and Slop checks in Postline; one run goes leg by leg (`runs.leg`, migration 0018) on every engine, a judge session sees only the run's posts and sources and can't add posts, failing posts go back to draft when no session follows, retry one leg (`retry` with `leg`), routines' 30 fires an hour respected, `judge` template, schema and `validate_pipeline` explain legs |
| 2026-12-12 | 63 | Run cost: `runs.usage_json` (migration 0017) with tokens, Claude Code's cost estimate at API prices, time, turns and model. The runner reads Claude Code's `result` line and sends it to `PUT /agent/runs/:id/usage` (works after the run closed); the API-key engine adds up its calls, failed runs included; routines show minutes only. Folded "Used" row on the run log; `usage_json` on `get_run` / `list_runs` |
| 2026-12-12 | 60 | Top-ups count each pipeline's own posts: `daysCovered` counts posts with that `pipeline_id`, plus older posts (no pipeline recorded) whose format the pipeline's Write drafts mix produces (`draftFormats` in shared) |
| 2026-12-11 | 56 | Pipeline history: last 10 saves per pipeline with who saved them (`me` or `agent:<name>`) and what changed in plain words (`pipeline_versions`, migration 0016), Restore with Undo under Studio > Pipeline > ... > Version history, MCP `list_pipeline_versions` and `restore_pipeline_version` |
| 2026-12-11 | 58 | The hook goes out: one `postText` in shared builds the scheduler's text (hook in front when the body doesn't start with it) for the outbox, the Review preview and the drawer counter; `POST /api/posts` counts the hook against the platform limit |
| 2026-12-11 | 59 | Weekly learnings: Saturday 09:00 cron reviews each project with 5+ measured posts on its engine (API key in the Worker, `routines/weekly.md` for the runner and routines; weekly no longer refused on the API or local engine), `/agent/results` and `/agent/learnings` for routines, skips said on Today, `GET /api/learnings`, MCP `get_learnings`, and "What the writer learned" on Results |
| 2026-12-11 | 55 | Metrics get written: `Scheduler.metrics()` (Buffer `Post.metrics`, Postiz null), the hourly outbox reads sent posts at +24h, +72h and +7d (10 an hour), `posts.pipeline_id` from the run (migration 0015), metrics on `GET /api/posts(/:id)`, `GET /api/metrics` and MCP `get_metrics`, and a real Results screen plus Results in the post drawer |
| 2026-12-11 | 57 | Time zone per workspace: `workspace.timeZone` setting (env `DISPLAY_TZ` is only the fallback) used by the cron's pipeline schedules and Today; Settings > Projects > Workspace card (name + zone), setup takes the device's zone, `PATCH /api/workspace { timeZone }`, MCP `set_time_zone`, the web app formats every date in it |
| 2026-12-11 | 54 | Product facts: `rules.facts` (up to 40 lines) in Project settings and `update_project`; the Draft and Fact check briefs, the API-key engine and the create routine treat them as the only source for claims about the product besides a cited source |
| 2026-12-11 | 50 | Scheduler queue limit: "Most posts to keep in the scheduler" per channel (default 10 on Buffer, whose free plan holds 10; none on Postiz), `PUT /api/settings/queue-limit` (owner only), the outbox checks what went out first, then sends oldest approved first up to the limit; posts that wait get no error |
| 2026-12-11 | 53 | Web steps on the API-key engine: the editor, `validate_pipeline` and `get_pipeline` warn (without blocking) that Web research, Trend scan, Watch accounts, From a link, Fact check and any step with search or read tools need the computer or routines engine, and Settings names the affected pipelines before switching to an API key |
| 2026-12-11 | 51 | Runs never silently go nowhere: Today and `get_today` show "Runs can't start" when the local runner is off while a run waits (10 min) or a schedule is on (24 h); the cron skips scheduled runs for a runner gone a day (logged as a failed run marked `skipped`, pipeline named on Today) instead of queueing runs that time out; optional "If the computer is offline, use routines" (`local.offlineFallback`, off by default); runner no longer maps `weekly` to a missing `weekly.md` |
| 2026-12-11 | PR_A | Create a post by hand: `POST /api/posts` and MCP `create_post` (draft or review only, capped at the account's platform limit, HTML stripped), free guardrail and slop checks stored on the post (`posts.checks_json`, migration 0015) and shown in Review and the drawer, `mediaUrls` through the same function as `add_media`, which now links a public url when media storage is off. Posts that can't send say so: "Needs media: won't be sent" in Review and the drawer, `needs_media` on Today and `get_today`, `needsMedia` on `get_post` |
| 2026-12-11 | 49 | Test runs keep a sendable format (largest-remainder mix scaling, ties to text); every template runs Guardrail, Fact, Slop and Second opinion checks before Score, and the editor warns (without blocking) when one sits after Score |
| 2026-12-10 | 46 | Images and video on posts: R2 behind `MediaStore`, a free-tier guard that counts bytes, writes and reads in D1 (`media_usage`, migration 0013) and refuses before the cap, Settings > Media with usage and a 50/75/90% limit, upload for runs (`/agent/posts/{id}/media`), owner and agents (`/api`, MCP `add_media`...), public `/media/<id>/<token>` with edge cache and ranges, 30-day cleanup of posted files |
| 2026-12-10 | 42 | Phone manager, Claude first: OAuth sign-in for the MCP server (discovery, dynamic registration, PKCE, rotating refresh tokens, migration 0012) so the Claude apps add Postline with one URL and an Allow screen (`/connect/:id`); connected apps are agent tokens (same limits, revoke in Settings > Agents); a social media manager playbook in the server instructions and as MCP prompt `manager` |
| 2026-12-09 | 39 | Skills: every Claude step can follow up to 5 skills, from 6 built-in content skills (hooks, principles, grader, platform rewrite, short video, CTAs) or your own SKILL.md (paste or link, migration 0011). Text goes in the run plan, so it works on every engine. MCP `list_skills`/`add_skill`/... |
| 2026-12-09 | 37 | Slop check: a "Slop check" step (in new pipelines, before Score) and a free built-in check (`packages/shared/src/slop.ts`) that shows "Sounds generic" with the exact words in Review and the post drawer, live while you edit |
| 2026-12-09 | 35 | Notes: Studio > Notes inbox for what you did, saw or think (migration 0010), a "From your notes" step (first in new pipelines, plus a template), runs get unused notes in context and mark the ones a draft used, the post drawer shows them, MCP `add_note`/`list_notes`/`update_note`/`delete_note` |
| 2026-12-09 | 33 | The whole app over MCP: agent tokens (Settings > Agents, revocable, migration 0009), `POST /mcp` with 31 tools, `docs/MCP.md`. Agents can't approve, schedule, set keys or turn on sending |
| 2026-12-09 | 32 | Every Claude step picks its tools: web, files, code, helper agents, your skills and connectors by name. Runner reports what's on the computer, loads your setup only when asked, guard hook blocks posting |
| 2026-12-08 | 28 | Live rail shows the run's own pipeline steps; Claude reports each step it starts (`run_events.step`, migration 0008) |
| 2026-12-08 | 27 | Retry a failed or empty run from its log, with a note for Claude (`POST /api/runs/:id/retry`) |
| 2026-12-08 | 26 | Unschedule (back to Review) and scheduler refusals on Today (`posts.send_error`, migration 0007) |
| 2026-12-08 | 25 | Scheduler outbox: the hourly cron sends approved posts to the scheduler's queue and marks sent ones posted. Off until switched on |
| 2026-12-08 | 24 | Setup leads into the first test run; Today asks to finish the pipeline, then to try it |
| 2026-12-08 | 23 | Pipeline editor (Studio: Live, Pipeline, Project settings), pipeline schema API and `docs/PIPELINE.md` |

## Pipelines

Shipped in the pipeline editor PR: steps you add, remove, reorder and switch off (each a prompt plus tools), a library of 16 step types plus Custom, 4 templates, per-step instructions, the score bar on the Score step, "keep N days covered", a ready check before runs, Test with 1 draft, Copy and Paste as JSON, `GET /api/pipeline/schema` and `docs/PIPELINE.md`.

- **Images onto posts.** Storage and `POST /agent/posts/{id}/media` shipped; a step that makes a picture can attach it. Left: R2 on the live account, and a "Make an image" step in the library that does it by default.
- **Postline tool over MCP.** Point the `postline` step tool at the app's MCP server (`/mcp`, shipped in PR 33) instead of curl.
- **Describe a step.** Type "find what Reddit says about {themes} this week" and Claude writes the step's prompt and picks its tools.
- **Social data source (Monid or similar).** Read-only Reddit, TikTok and YouTube search, posts, comments and transcripts behind an interface, BYO key per workspace. After the editor (Surya, 2026-12-08). Check its terms for resale first.
- **Template picker for a new project** in setup, and "describe the pipeline in a sentence".
- **Several pipelines per project.** For example a "daily tips" pipeline and a "weekly deep dive" pipeline in the same project, each with its own schedule and settings.
- **Notify me step**, once notifications exist.
- **Drag to reschedule on Calendar.** Drag a scheduled post to another slot to change its time (goes through `transition()` and the scheduler adapter, Undo toast). Seen in the agent factory reel, where the calendar move is real.

## Runs and visibility

- **Run log for every engine.** The local runner streams steps (shipped with the run log). The Anthropic API engine should log its steps too; cloud routines only link to their Claude session today.
- **Notify on failed runs** (email or push) instead of only showing them in the dashboard.
- **Step reports from the API-key engine.** Routines and the computer runner report steps; the API-key engine doesn't yet.
- **Send threads and media to the scheduler.** The outbox skips threads and image/video posts without media; they stay approved.
- **Talk to a step (from the agent factory reel, Surya 2026-12-12: backlog only).** In Studio > Live, tap a step to type an instruction for it ("redo the hook on the bike post"); it joins the run as a queued request that step picks up, and its reply shows under the step. Reference: Ty Farrago's content factory gives each station its own Claude Code chat with a "listening" box (`postline/research/content-factory/reel-decoded.png` in project files). Postline should keep one runner claiming jobs, not one open chat per step.
- **Step ETA.** Show "done about 9:40" next to the lit step in the live rail, from that step's past run times (run cost and leg timings already record time).

## AI engines

- **ChatGPT / OpenAI as an engine.** Same runner idea with OpenAI's Codex CLI on the user's ChatGPT plan, plus an OpenAI API key engine. The engine interface and the `/agent` API stay the same.
- **Runner starts with the computer** (launchd on macOS, a service on Windows/Linux), with a one-line installer.
- **Check Anthropic's terms** for automated use of a personal Claude plan before advertising "bring your own subscription".

## Product and selling

- **Built-in login** (passkey or owner password) as an alternative to Cloudflare Access, so buyers don't need a Zero Trust plan or a card on file.
- **Drafts from an agent**: let an agent token write drafts straight into Postline ("draft 3 posts for X") instead of starting a run. Approving stays a click in the app.
- **Enable R2 on the live account** (Surya's click, then uncomment `r2_buckets` in `wrangler.live.jsonc` and add `/media/*` to the Access Bypass app). The code and the free-tier guard are shipped.
