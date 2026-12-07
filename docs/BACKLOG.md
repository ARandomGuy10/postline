# Backlog

Ideas agreed with Surya but not built yet. Newest decisions first. Move an item out when it ships (and note the PR).

## Pipelines

- **Simple pipeline per project (next).** A fixed sequence, research > draft > score > owner review > schedule, configured per project: drafts per run, themes and focus, score threshold, which accounts, AI engine, and a schedule (days and time). Runs on its schedule and on "Run research".
- **Flexible pipeline builder.** Users add, remove and reorder steps (for example research > draft > image > second-opinion score > review), like a small n8n or Zapier. Needs a step model and a UI to edit it.
- **Several pipelines per project.** For example a "daily tips" pipeline and a "weekly deep dive" pipeline in the same project, each with its own schedule and settings.
- **Edit the prompts per project.** Let users adjust what each step tells Claude (today `routines/*.md` is shared by all projects).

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
- **MCP server** so a user can drive Postline from any Claude chat ("draft 3 posts for X", "approve the top two").
- **R2 media storage**, once media upload is built (R2 is not enabled on the live account yet).
