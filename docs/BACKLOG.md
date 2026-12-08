# Backlog

Ideas agreed with Surya but not built yet. Newest decisions first. Move an item out when it ships (and note the PR).

## Pipelines

Shipped in the pipeline editor PR: steps you add, remove, reorder and switch off (each a prompt plus tools), a library of 16 step types plus Custom, 4 templates, per-step instructions, the score bar on the Score step, "keep N days covered", a ready check before runs, Test with 1 draft, Copy and Paste as JSON, `GET /api/pipeline/schema` and `docs/PIPELINE.md`.

- **Pipeline over MCP.** Tools for an owner's Claude session: get, validate and save a pipeline, update project settings, start a run, read a run. Own token, revocable in Settings; never approve, schedule or post.
- **Describe a step.** Type "find what Reddit says about {themes} this week" and Claude writes the step's prompt and picks its tools.
- **Per-step progress.** Claude reports when each step starts and finishes, so the live rail lights up per step instead of guessing from tool calls.
- **Social data source (Monid or similar).** Read-only Reddit, TikTok and YouTube search, posts, comments and transcripts behind an interface, BYO key per workspace. After the editor (Surya, 2026-12-08). Check its terms for resale first.
- **Template picker for a new project** in setup, and "describe the pipeline in a sentence".
- **Pipeline history.** Keep earlier saves so an agent's change can be undone.
- **Several pipelines per project.** For example a "daily tips" pipeline and a "weekly deep dive" pipeline in the same project, each with its own schedule and settings.
- **Notify me step**, once notifications exist.

## Runs and visibility

- **Run log for every engine.** The local runner streams steps (shipped with the run log). The Anthropic API engine should log its steps too; cloud routines only link to their Claude session today.
- **Retry a failed run** from its log, optionally with a note ("you got a 403 on X, skip it").
- **Notify on failed runs** (email or push) instead of only showing them in the dashboard.
- **Usage per run**: tokens or plan usage, so buyers see what a run costs on their plan.

## AI engines

- **ChatGPT / OpenAI as an engine.** Same runner idea with OpenAI's Codex CLI on the user's ChatGPT plan, plus an OpenAI API key engine. The engine interface and the `/agent` API stay the same.
- **Runner starts with the computer** (launchd on macOS, a service on Windows/Linux), with a one-line installer.
- **Check Anthropic's terms** for automated use of a personal Claude plan before advertising "bring your own subscription".

## Product and selling

- **Built-in login** (passkey or owner password) as an alternative to Cloudflare Access, so buyers don't need a Zero Trust plan or a card on file.
- **MCP server** so a user can drive Postline from any Claude chat ("draft 3 posts for X"). Approving stays a click in the app.
- **R2 media storage**, once media upload is built (R2 is not enabled on the live account yet).
