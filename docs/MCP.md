# Driving Postline from your own agent (MCP)

Postline runs an MCP server on `POST /mcp`, so Claude (the phone app, claude.ai, Claude Desktop, Claude Code, any MCP client) can run the app for you: projects, settings, accounts, pipelines, runs, drafts, notes and review. Approving and scheduling stay a click in the app.

The main use: Postline as a social media manager in your pocket. Add it to Claude once, then from the Claude phone app (typing or voice): "add a note: shipped dark mode today", "what's waiting for me?", "make Tuesday's post shorter", "never use emojis on LinkedIn". It uses your own Claude plan, not an API key.

## Connect the Claude app (phone, web, desktop)

1. In Claude on the web or desktop: Settings > Connectors > **Add custom connector**. Name it Postline and paste `https://<your-postline>/mcp` (Settings > Agents > Connect shows it with a copy button).
2. Click **Connect**. A Postline page opens (behind your normal login) asking "Let Claude run Postline?". Click **Allow**.
3. That's it. Connectors sync across your Claude apps, so it's on your phone too. It shows in Settings > Agents as a connected app; revoke it there.

Claude Code signs in the same way: `claude mcp add --transport http postline https://<your-postline>/mcp`, then `/mcp` to sign in.

### Let Claude's servers reach Postline (Cloudflare Access)

Your Postline sits behind Cloudflare Access, which shows a login page to anything without your browser session. Claude's servers have no browser, so four paths must skip that login. You add them as a second, small Access application next to your main one. About 3 minutes, done once.

1. Zero Trust > **Access controls > Applications > Create new application > Self-hosted and private** > Continue.
2. Under **Public hostnames**, click **Switch to custom input** and type your address with the path, one per row (**Add public hostname** for each new row):
   - `<your-host>/mcp`
   - `<your-host>/.well-known/*`
   - `<your-host>/oauth/register`
   - `<your-host>/oauth/token`

   `<your-host>` is your Postline address without `https://`, such as `postline.you.workers.dev`. On a `workers.dev` address you must use custom input: the domain list only shows domains you own.
3. Under **Access policies**, click **Create new policy**: name it `postline-sign-in-paths`, Action **Bypass**, Include **Everyone**, Save policy. It's attached to the app straight away.
4. Click **Create**. The Preview at the bottom should show Everyone > your Bypass policy > the four addresses.

Don't change your main Postline application. `/oauth/authorize` and the rest of the app stay behind your login: that's where you click Allow, so only you can approve a connection.

Gotchas:
- Use a new application, not "Public path overrides" on your main one. If your main app protects the Worker as a **Workers** destination, overrides need a public hostname there, and the dashboard errors when you add one.
- A Bypass policy made on the Policies page doesn't show up in an app form that was already open. Create it from inside the app form (step 3), or reload the form.

### Is it safe that anyone can reach /mcp?

Yes. The Bypass only removes Cloudflare's login page in front of those four paths; Postline itself still demands a key:

- `/mcp` without a valid token answers 401 and shows nothing.
- A token only exists after someone clicks **Allow** on the Postline page, and that page is behind your Cloudflare login. A stranger gets the Cloudflare email-code page and never sees Allow.
- Registration is open (that's how Claude registers itself), but a registered app can do nothing until you Allow it. Unused registrations are deleted after a day, and at most 500 are kept.
- Even a connected app can't approve, schedule, post or see keys, and you can revoke it in Settings > Agents.

This is how Notion, Gmail and other Claude connectors work too: the address is public and the sign-in is the lock. For an extra lock, limit the Bypass policy to Anthropic's servers (Include **IP ranges** `160.79.104.0/21` instead of Everyone). Then only the Claude apps can sign in; Claude Code on your computer needs a token instead.

### Check that it needs sign-in

- `curl -i -X POST https://<your-host>/mcp` answers `401` with a `www-authenticate` header and no data.
- If you didn't see the Cloudflare email code when connecting, that's because you were already logged in (the Access session lasts a week by default). To see the whole flow, open both logout links, then remove and re-add the connector:
  `https://<your-host>/cdn-cgi/access/logout` and `https://<team>.cloudflareaccess.com/cdn-cgi/access/logout`.
- Revoke the app in Settings > Agents and ask Claude something: it fails and asks you to connect again.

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

The Claude chat in the app uses this same server: the runner on your computer gets a token for each chat request (not listed in Settings > Agents, gone after 15 minutes or when the request ends) and Claude Code calls these tools with it, so the chat has exactly an agent's rights.

## Tools

Every tool is a thin wrapper over one `/api` route, so the same validation and rules apply. Grouped as in the app:

- Overview: `get_today`, `get_setup_status`, `get_activity`, `get_studio`, `get_metrics` (how posted posts did: totals and one row per post, for a project and date range; read only), `get_learnings` (what the weekly review learned, with the posts that show it; read only), `rename_workspace`, `set_time_zone` (the workspace's IANA zone, used by schedules and Home), `set_parts` (switch Ideas, Library, Plan or Learn on or off; Make is always on), `complete_setup`
- Projects: `list_projects`, `get_project`, `create_project`, `update_project` (merges `rules` key by key; `rules.facts` is the list of true product facts drafts may cite), `archive_project`
- Accounts: `list_accounts`, `add_account`, `update_account`, `remove_account`, `list_scheduler_channels`, `match_scheduler_channels`
- Pipeline: `get_pipeline_schema`, `get_pipeline`, `validate_pipeline` (returns blocking `problems` and non-blocking `warnings`, including web steps on the API-key engine, and `legs`: how a run splits into Claude sessions and checks in Postline), `save_pipeline`, `create_pipeline` (`makes`: post, script, clips or reel; `template: "scripts"` writes scripts to film), `delete_pipeline`, `list_pipeline_versions` (last 10 saves: when, who, what changed), `restore_pipeline_version` (puts one back as a new save, so it can be undone too) (see `docs/PIPELINE.md`; "judge the drafts in a separate session" is `session: "new"` on the first judging step, and `cfg.mode: "code"` runs Guardrail and Slop checks in Postline, as in the `judge` template)
- Runs: `start_run` (`count: 1` is a test run, kind `weekly` reviews one project's results and writes 1-3 learnings, `pipeline` picks one of the project's pipelines), `retry_run` (`leg` retries one leg of a run in several sessions), `list_runs`, `get_run` (each run carries `usage_json` when its engine reported it: tokens, Claude Code's cost estimate at API prices, time, turns, model; a run in several sessions adds up its legs)
- Posts: `list_posts` (filter by `output`: post, script, clips, reel; each with `media_count`; posted posts carry their latest `metrics`), `get_post` (with every `metrics` read and `needsMedia`: an image, video or carousel post with no file, which won't be sent), `create_post` (a post written by hand, at `draft` or `review` only; `output: "script"` for a script to film, which never goes to the scheduler, with free guardrail and slop checks returned as `checks`; `mediaUrls` attach files like `add_media`), `edit_post`, `move_post` (send to review, send back with a note, reject, restore), `request_changes` (a post in review back to draft with a note; the next run rewrites it first)
- Prompts: `manager` (the playbook above)
- Notes and ideas: `capture_idea` (an idea or a link into Ideas, like the app's capture button; a link is read later by the runner), `list_notes`, `add_note`, `update_note` (edit, archive, put back as new), `delete_note`. Tell your Claude "add a note to Postline: shipped X today, the tricky part was Y" and the next run builds a post on it
- Library (your own photos and clips): `get_library` (counts, folders, scanned folders, is the runner online), `search_library` (by words, kind, folder, tag, status), `get_library_item` (description, transcript with timestamps, path on your computer), `update_library_item` (approve, never use, edit name, description, tags, folder), `scan_library_folder` (scan again). Adding a folder is yours, in the app. Tell your Claude "find me three calm sunset clips in Postline"
- Skills: `list_skills`, `get_skill`, `add_skill` (SKILL.md text, a link, or fields; `preview: true` to check first), `update_skill`, `delete_skill` (refused while a step uses it). Put a skill's id in a step's `cfg.skillIds` and save the pipeline
- Media: `list_media`, `add_media` (a public https `url`, or base64 `data` + `mime` up to 10 MB; with media storage off, a `url` is linked where it is instead of copied), `delete_media`, `get_media_usage`. Uploads past the owner's free-tier limit are refused with `media_limit`; changing that limit stays in the app
- Settings: `get_settings`, `set_ai_engine` (`offlineFallback: true` lets routines take scheduled runs while the owner's computer is offline). `get_today` lists `runs_cant_start` when the runner is off

The same token also works on the REST API (`Authorization: Bearer plk_...` on `/api/*`), for scripts.

## Protocol

Streamable HTTP, JSON responses only, no streams and no sessions (fits a Worker without Durable Objects). Speaks the stateless `2026-07-28` revision (`server/discover`, version in `_meta`, `resultType`) and the older `initialize` handshake (`2025-11-25` back to `2024-11-05`). Code: `apps/api/src/mcp/`.

## Not built yet

- Client ID Metadata Documents (CIMD), so Claude skips registration. Claude falls back to registration today, which works.
- Editing a post already in the scheduler: the owner unschedules it in the app first.
- Creating drafts directly from an agent (today an agent starts a run; the pipeline writes the drafts).
- Pipeline history, so an agent's pipeline change can be undone.
