# Driving Postline from your own agent (MCP)

Postline runs an MCP server on `POST /mcp`, so your own Claude (Claude Code, Claude Desktop, any MCP client) can run the app: projects, settings, accounts, pipelines, runs, drafts and review. Approving and scheduling stay a click in the app.

## Why do I need a token?

Your Postline sits behind a login (Cloudflare Access), so only you can open it. That login happens in a browser. An agent such as Claude Code has no browser to log in with, so it needs a key of its own to prove it's working for you. That key is the agent token.

A separate key, instead of sharing your login, keeps you safe in two ways:

- **It can do less than you.** An agent token can't approve or schedule posts, see or change keys, connect the scheduler or turn on sending. If an agent is tricked by something it reads (a web page, a comment), it still can't make anything go public.
- **You can cut it off on its own.** Revoke one token in Settings > Agents and only that agent loses access. Your own login, other agents and your pipeline runs keep working.

Make one token per place you use it ("Claude Code on my Mac", "Claude Desktop"), so you can see which one was last used and revoke just that one.

### Can I connect without a token?

Not yet. Sign in with OAuth is planned: you'd add Postline as a connector and click "Allow" once in a browser, like connecting Notion or Gmail. That will also make it work in claude.ai and the Claude apps, not only Claude Code. Until then, the token is a one-time copy and paste.

### Is the token safe to keep?

Treat it like a password. Postline stores only a fingerprint of it (a SHA-256 hash), so it's shown once and can't be read back, even by someone with your database. If it leaks, revoke it and make a new one.

## Connect

1. Settings > Agents > New token. Name it after where you'll use it. The token is shown once.
2. Paste the command it shows into a terminal:

   ```sh
   claude mcp add --transport http postline https://<your-postline>/mcp --header "Authorization: Bearer plk_..."
   ```

   Other clients: the sheet also gives an `.mcp.json` block (`type: http`, `url`, `headers`).
3. If Cloudflare Access protects your install (it should), add an Access policy that lets `/mcp` through:
   Zero Trust > Access > Applications > add a self-hosted application for `<your-host>/mcp` with one policy, action **Bypass**, include **Everyone**.
   The Worker still checks the agent token on every call; without a valid token `/mcp` answers 401.
   (Alternative without a bypass: an Access service token, sent as `CF-Access-Client-Id` / `CF-Access-Client-Secret` headers next to the bearer token.)

Revoke a token in Settings > Agents; it stops working on the next call.

## What an agent can and can't do

Agent tokens are a third kind of caller, next to you in the browser (`me`) and runs (`routine`):

| | You (browser) | Agent token | Run token |
| --- | --- | --- | --- |
| `/api` (the app) | yes | yes, minus the rows below | no |
| `/mcp` | no | yes | no |
| `/agent` (runs report back) | no | no | yes |
| Approve, schedule, unschedule (`approved`, `scheduled`, `posted`) | yes | **no** (403 `owner_only`) | no |
| Connect the scheduler, turn on sending, set or delete keys | yes | **no** | no |
| Make, list or revoke agent tokens | yes | **no** | no |

An agent acts as you otherwise; stage changes it makes are recorded with `post_events.via = 'agent:<token name>'`, and runs it starts have `requested_by = 'agent:<token name>'`.

Only a SHA-256 of each token is stored (`agent_tokens`, migration 0009).

## Tools

Every tool is a thin wrapper over one `/api` route, so the same validation and rules apply. Grouped as in the app:

- Overview: `get_today`, `get_setup_status`, `get_activity`, `get_studio`, `rename_workspace`, `complete_setup`
- Projects: `list_projects`, `get_project`, `create_project`, `update_project` (merges `rules` key by key), `archive_project`
- Accounts: `list_accounts`, `add_account`, `update_account`, `remove_account`, `list_scheduler_channels`, `match_scheduler_channels`
- Pipeline: `get_pipeline_schema`, `get_pipeline`, `validate_pipeline`, `save_pipeline` (see `docs/PIPELINE.md`)
- Runs: `start_run` (`count: 1` is a test run), `retry_run`, `list_runs`, `get_run`
- Posts: `list_posts`, `get_post`, `edit_post`, `move_post` (send to review, send back with a note, reject, restore)
- Notes: `list_notes`, `add_note`, `update_note` (edit, archive, put back as new), `delete_note`. Tell your Claude "add a note to Postline: shipped X today, the tricky part was Y" and the next run builds a post on it
- Skills: `list_skills`, `get_skill`, `add_skill` (SKILL.md text, a link, or fields; `preview: true` to check first), `update_skill`, `delete_skill` (refused while a step uses it). Put a skill's id in a step's `cfg.skillIds` and save the pipeline
- Settings: `get_settings`, `set_ai_engine`

The same token also works on the REST API (`Authorization: Bearer plk_...` on `/api/*`), for scripts.

## Protocol

Streamable HTTP, JSON responses only, no streams and no sessions (fits a Worker without Durable Objects). Speaks the stateless `2026-07-28` revision (`server/discover`, version in `_meta`, `resultType`) and the older `initialize` handshake (`2025-11-25` back to `2024-11-05`). Code: `apps/api/src/mcp/`.

## Not built yet

- OAuth, so claude.ai and the Claude apps can add Postline as a connector without pasting a token.
- Creating drafts directly from an agent (today an agent starts a run; the pipeline writes the drafts).
- Pipeline history, so an agent's pipeline change can be undone.
