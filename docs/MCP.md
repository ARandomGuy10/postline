# Driving Postline from your own agent (MCP)

Postline runs an MCP server on `POST /mcp`, so Claude (the phone app, claude.ai, Claude Desktop, Claude Code, any MCP client) can run the app for you: projects, settings, accounts, pipelines, runs, drafts, notes and review. Approving and scheduling stay a click in the app.

The main use: Postline as a social media manager in your pocket. Add it to Claude once, then from the Claude phone app (typing or voice): "add a note: shipped dark mode today", "what's waiting for me?", "make Tuesday's post shorter", "never use emojis on LinkedIn". It uses your own Claude plan, not an API key.

## Connect the Claude app (phone, web, desktop)

1. In Claude on the web or desktop: Settings > Connectors > **Add custom connector**. Name it Postline and paste `https://<your-postline>/mcp` (Settings > Agents > Connect shows it with a copy button).
2. Click **Connect**. A Postline page opens (behind your normal login) asking "Let Claude run Postline?". Click **Allow**.
3. That's it. Connectors sync across your Claude apps, so it's on your phone too. It shows in Settings > Agents as a connected app; revoke it there.

Claude Code signs in the same way: `claude mcp add --transport http postline https://<your-postline>/mcp`, then `/mcp` to sign in.

### Let Claude's servers reach Postline (Cloudflare Access)

Your Postline sits behind Cloudflare Access, which shows a login page to anything without your browser session. Claude's servers have no browser session, so a few paths must skip Access. Zero Trust > Access > Applications > add a self-hosted application with these paths on your host, one policy, action **Bypass**, include **Everyone**:

- `/mcp`
- `/.well-known/*` (where Claude reads how to sign in)
- `/oauth/register` and `/oauth/token` (Claude registers itself and swaps the one-time code for a token)

Keep `/oauth/authorize` and the rest of the app behind your normal Access login: that's where you click Allow, so only you can approve a connection. The Worker still checks a token on every `/mcp` call; without one it answers 401.

## How the sign-in works

Standard OAuth 2.1, the same as connecting Notion or Gmail to Claude, run by the Worker itself (no extra service):

- Discovery: `/mcp` answers 401 with `WWW-Authenticate: Bearer resource_metadata=".../.well-known/oauth-protected-resource/mcp"`, which points to `/.well-known/oauth-authorization-server`.
- Registration: Claude registers itself at `/oauth/register` (dynamic client registration, public client, PKCE S256 required). Redirects must be https, or http on localhost (Claude Code; any port).
- Allow: `/oauth/authorize` sends you to `/connect/<id>` in the app. Allow is an owner-only call; agents and runs can't answer it. The request lives 10 minutes, the code 5 minutes and works once.
- Tokens: `/oauth/token` gives an access token that lasts an hour and a refresh token that rotates on every use (the old one stops working). Codes and tokens are stored only as SHA-256 hashes.
- A connected app is an agent token like any other (`agent_tokens` with a `client_id`), so it has exactly an agent's rights, below.

Code: `apps/api/src/routes/oauth.ts`, `apps/api/src/db/oauth.ts`, migration 0012.

## Or use a token

For scripts and MCP apps that don't do OAuth. A token is a key of its own for one agent, so you can revoke it alone, and it can do less than you.

1. Settings > Agents > Connect > **Use a token instead**. Name it after where you'll use it. The token is shown once.
2. Paste the command it shows into a terminal:

   ```sh
   claude mcp add --transport http postline https://<your-postline>/mcp --header "Authorization: Bearer plk_..."
   ```

   Other clients: the sheet also gives an `.mcp.json` block (`type: http`, `url`, `headers`). Claude's custom connectors also accept it as a request header.
3. The same Access Bypass for `/mcp` as above. (Alternative without a bypass: an Access service token, sent as `CF-Access-Client-Id` / `CF-Access-Client-Secret` headers next to the bearer token.)

Treat a token like a password. Postline stores only a fingerprint of it (SHA-256), so it can't be read back. Revoke it in Settings > Agents; it stops working on the next call.

## The manager playbook

The server's instructions (sent on connect) tell the assistant to act as your social media manager: short answers fit for a phone or voice, act then report, find "Tuesday's post" by its date, rewrite it following the project's rules, and save lasting preferences ("never use emojis") into the project's rules (`tone`, `banned`, `themes`), which every run reads. The same text is the MCP prompt `manager`, for assistants that list prompts. It's plain text with no Claude-only features, so any MCP assistant can follow it.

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
- Prompts: `manager` (the playbook above)
- Notes: `list_notes`, `add_note`, `update_note` (edit, archive, put back as new), `delete_note`. Tell your Claude "add a note to Postline: shipped X today, the tricky part was Y" and the next run builds a post on it
- Skills: `list_skills`, `get_skill`, `add_skill` (SKILL.md text, a link, or fields; `preview: true` to check first), `update_skill`, `delete_skill` (refused while a step uses it). Put a skill's id in a step's `cfg.skillIds` and save the pipeline
- Settings: `get_settings`, `set_ai_engine`

The same token also works on the REST API (`Authorization: Bearer plk_...` on `/api/*`), for scripts.

## Protocol

Streamable HTTP, JSON responses only, no streams and no sessions (fits a Worker without Durable Objects). Speaks the stateless `2026-07-28` revision (`server/discover`, version in `_meta`, `resultType`) and the older `initialize` handshake (`2025-11-25` back to `2024-11-05`). Code: `apps/api/src/mcp/`.

## Not built yet

- Client ID Metadata Documents (CIMD), so Claude skips registration. Claude falls back to registration today, which works.
- Editing a post already in the scheduler: the owner unschedules it in the app first.
- Creating drafts directly from an agent (today an agent starts a run; the pipeline writes the drafts).
- Pipeline history, so an agent's pipeline change can be undone.
