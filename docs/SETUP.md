# Setting up Postline

Postline runs in your own Cloudflare account. At single-user size it fits in Cloudflare's free tier, and it doesn't use R2 or any other paid product. Plan on about 30 minutes the first time.

## What you need

- A **Cloudflare account** (free). Login uses Cloudflare Zero Trust's free plan, which asks for a card on file but doesn't charge at one user.
- **Node 22** and **git** on your computer.
- A **scheduler** account: Buffer (free plan works) or Postiz (hosted or self-hosted), with an API key. You can add it later; until then approved posts wait in Postline.
- **Claude**: a Claude plan with Claude Code on your computer. Postline runs it through the runner (`runner/README.md`), on the plan you already pay for. Cloud routines or an Anthropic API key also work, from Settings > Scheduler and AI > Claude > Advanced.

## 1. Get the code

```sh
git clone <your Postline repo> postline
cd postline
npm install
npx wrangler login
```

## 2. Create the database

```sh
npx wrangler d1 create postline
```

Copy `apps/api/wrangler.jsonc` over `apps/api/wrangler.live.jsonc` (the file in the repo holds another install's ids) and in the copy:

- set `database_id` to the id the command printed;
- optionally set `DISPLAY_TZ` to your time zone, for example `Europe/London`. It is only the starting value: setup takes your device's zone, and Settings > Projects > Workspace changes it;
- set `SCHEDULER` to `buffer` or `postiz` (you can change the scheduler in the app later; for self-hosted Postiz also set `SCHEDULER_URL`).

## 3. Set the secrets

```sh
cd apps/api
openssl rand -base64 32 | npx wrangler secret put SETTINGS_KEY --config wrangler.live.jsonc
npx wrangler secret put OWNER_EMAIL --config wrangler.live.jsonc   # the email you log in with
cd ../..
```

`SETTINGS_KEY` encrypts the keys you paste into the app. Keep a copy somewhere safe: without it, saved keys can't be read and must be pasted again.

## 4. Deploy

```sh
npm run deploy:live
```

This builds the dashboard, applies database migrations and deploys the Worker. It stops before changing anything if a new migration would delete data and isn't listed in `apps/api/migrations/approved-destructive.txt`. Note the address it prints, such as `https://postline.<you>.workers.dev`.

## 5. Turn on the login

The Worker refuses every request until Cloudflare Access is set up, so nobody else can open your Postline.

1. Cloudflare dashboard > **Zero Trust**. Pick a team name if asked (free plan).
2. **Access > Applications > Add an application > Self-hosted.** Domain: your Worker address. Add a policy: action **Allow**, include **Emails** = your email.
3. Copy the application's **AUD tag**, and your team domain from **Settings** (`https://<team>.cloudflareaccess.com`).
4. Put them in `wrangler.live.jsonc` as `ACCESS_AUD` and `ACCESS_TEAM_DOMAIN`, then run `npm run deploy:live` again.

Open your Postline address, log in with the one-time code Access emails you, and the setup screen starts.

## 6. Finish setup in the app

The setup screen asks for your first project, its themes and accounts, your scheduler key and how Claude should run. Anything you skip shows as a to-do on Today. See [FEATURES.md](FEATURES.md#getting-started).

## 7. Optional extras

### Let runs reach Postline (routines or the runner)

Claude routines and the runner on your computer talk to `/agent` with a Cloudflare Access **service token**:

1. Zero Trust > Access > **Service auth** > Create service token. Copy the Client ID and Secret (the secret is shown once).
2. Your Postline application > Policies > add a policy with action **Service Auth**, include **Service Token** = that token.
3. Set the Worker variable `ROUTINE_ACCESS_CLIENT_ID` to the Client ID (in `vars` in `wrangler.live.jsonc`) and deploy.

Then follow `routines/README.md` (claude.ai routines), or for your computer run `npm run runner:setup` in the Postline folder: it checks Claude Code, installs ffmpeg, yt-dlp and Whisper after asking, and writes `runner/.env` with Postline's address and the token. Start the runner with `npm run runner` (`runner/README.md` has the details).

### Let your own agent in (MCP)

To talk to Postline from the Claude app on your phone (about 5 minutes, once):

1. Cloudflare: add a second Access application with a **Bypass** policy for four paths on your address: `/mcp`, `/.well-known/*`, `/oauth/register`, `/oauth/token`. Exact clicks and gotchas: [MCP.md, "Let Claude's servers reach Postline"](MCP.md#let-claudes-servers-reach-postline-cloudflare-access). Leave your main application alone.
2. Postline: Settings > Agents > **Connect**, copy the address.
3. Claude (web or desktop): Settings > Connectors > **Add custom connector**, name it Postline, paste the address, **Connect**, then **Allow** on the Postline page. It shows up in the Claude phone app too.

Postline still checks a key on every call, and only you can hand one out (the Allow page stays behind your login). Why that's safe and how to check it: [MCP.md](MCP.md#is-it-safe-that-anyone-can-reach-mcp).

### Capture from your phone

**Android:** open Postline in Chrome, menu > **Add to Home screen** (Install). Postline now shows in the share sheet: share a reel, a link or text to it and the capture sheet opens with it filled in. Long-press the icon for **Catch an idea**.

**iPhone:** Safari can't put a web app in the share sheet, so a Shortcut does it (about 5 minutes, once):

1. Cloudflare: in the second Access application from "Let your own agent in" (the Bypass one), add the path `/api/capture`. Postline still demands a key there.
2. Postline: Settings > Agents > **Connect**, make a key named "iPhone", copy it (`plk_...`).
3. iPhone: Shortcuts > **+** > name it **Send to Postline**. In its details, turn on **Show in Share Sheet** and pick Text, URLs, Images.
4. Add **Get Contents of URL**: URL `https://<your Postline address>/api/capture`, Method **POST**, Headers `Authorization` = `Bearer plk_...` (your key), Request Body **JSON** with `text` = **Shortcut Input**, `source` = `shortcut`, and optionally `project` = your project's slug (without it, ideas go to your first project).
5. Optional: add **Show Notification** "Saved to Postline".

Share anything to **Send to Postline**. Links are read later by the runner on your computer (`runner/README.md`). For a photo, put **Resize Image** (width 1280) and **Base64 Encode** before the request and send `photo` = `data:image/jpeg;base64,` plus the encoded text.

### Catalogue your own footage (Library)

The Library is made by the runner on your computer (step 7, "Let runs reach Postline", with the local engine). It needs **ffmpeg** there, and Whisper for what's said in videos (optional; without it clips are described from their pictures). `npm run runner:setup` installs both, after asking (Homebrew on a Mac, winget on Windows, apt on Linux). The Library says so when the runner reports ffmpeg missing. Then open **Library > Add a folder** and type the folder's path, like `~/Movies/Footage`. Files never leave your computer; Postline stores a description and a small picture per file. Runner settings: `POSTLINE_LIBRARY_BATCH` (files per batch, 24), `POSTLINE_WHISPER` (`whisper`, or `off`), `POSTLINE_WHISPER_MODEL` (`base`), `POSTLINE_WHISPER_MAX_MINUTES` (10), `POSTLINE_DESCRIBE_MINUTES` (10).

### Store images and video

Pipelines save images and video onto drafts in a Cloudflare R2 bucket. Postline keeps itself inside R2's free tier (10 GB stored, 1M uploads and 10M reads a month): it counts every upload and read and refuses before the share you set in Settings > Media (90% by default). Use a bucket only Postline uses, since it can only count its own traffic.

1. Cloudflare dashboard > **R2 Object Storage** > enable R2 (Cloudflare asks for a payment method even for the free tier; Postline's limit keeps you at $0).
2. `npx wrangler r2 bucket create postline-media`
3. In `wrangler.live.jsonc`, uncomment the `r2_buckets` line (binding `MEDIA`) and deploy.
4. Zero Trust > Access > Applications > your Bypass application (step 7, MCP) > add the path `/media/*`. Your scheduler downloads files from there without a login; each file's address carries a random 128-bit key, so it can't be guessed.
5. Settings > **Media** should now show usage instead of "Media storage is off".

### Switch on sending

Settings > Scheduler and AI > **Send approved posts automatically**. From then on the hourly job sends what you approve into your scheduler's queue. This makes posts public, so check your scheduler's posting times first. On Buffer's free plan keep **Most posts to keep in the scheduler** at 10 (the default): Buffer holds only 10 scheduled posts per channel, and Postline holds the rest until there's room.

## Updating

```sh
git pull
npm install
npm run deploy:live
```

After an update that changes the runner (the release notes or `docs/FEATURES.md` say so, like the Claude chat), also update the computer that runs it: `git pull` in its Postline folder, then stop the runner (Ctrl+C) and start it again with `npm run runner`.

To deploy on every push instead, connect the repo in Cloudflare > Workers > your Worker > Settings > **Builds**, with build command `npm ci` and deploy command `npm run deploy:live`.

## Running it locally (for development)

```sh
npm install
cp apps/api/.dev.vars.example apps/api/.dev.vars   # then set SETTINGS_KEY in it
npm run db:migrate:local
npm run db:seed:local    # optional: two demo projects and posts
npm run dev:api          # Worker on :8787
npm run dev:web          # dashboard on :5173
```

Locally there's no Access login: the dashboard sends `x-dev-actor: me`, and you can call the API with `curl -H 'x-dev-actor: me' http://localhost:8787/api/projects`. See [COMMANDS.md](COMMANDS.md) for everything else.

## Troubleshooting

| What you see | Why | Fix |
| --- | --- | --- |
| Every page answers 401 or 403 | Access isn't set up, or `OWNER_EMAIL`, `ACCESS_AUD` or `ACCESS_TEAM_DOMAIN` don't match | Check step 5 and the secret, redeploy |
| Deploy stops at "destructive migration" | A new migration deletes data | Read it; if it's fine, add its file name to `approved-destructive.txt` |
| "Run Claude on your computer" stays on Home | No engine set up | Settings > Scheduler and AI > Claude, then start the runner |
| Runs stay "requested" | Runner engine picked but the runner isn't running | Start the runner, or pick another engine |
| Approved posts don't move | Sending is off, or the account isn't matched to a scheduler channel | Today says which; Settings > Scheduler and AI |
| Images don't reach the scheduler, or Settings > Media says off | No `MEDIA` bucket bound, or `/media/*` isn't in the Bypass application | Store images and video (step 7) |
| Agents get a login page | `/mcp` is behind Access | Add the Bypass application (step 7) |
| Claude says it couldn't reach the MCP server, or the connector won't sign in | `/.well-known/*`, `/oauth/register` or `/oauth/token` are behind Access | Add them to the Bypass application (step 7) |
| Connecting Claude never asked for the Cloudflare email code | You were already logged in (Access sessions last a week) | Normal. To test the full flow, open the logout links in MCP.md, then reconnect |
