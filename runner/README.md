# Postline runner

Drafts posts with Claude Code on your own computer, on your Claude plan, for the
runs you start with Run research (engine "Claude Code on your computer" in
Settings > Claude). Runs wait in Postline until the runner picks them up, so
your computer needs to be on and the runner running. Scheduled runs keep going
through the cloud routines (see `routines/README.md`).

## One-time setup

1. **Claude Code** installed and signed in with your Claude account (`claude` works in a terminal).
2. **Node 20 or newer** (`node -v`).
3. **A Cloudflare Access service token**, the same kind the routines use:
   - Cloudflare dashboard > Zero Trust > Access > Service auth > Create service token. Copy the Client ID and Client Secret (the secret is shown once).
   - Zero Trust > Access > Applications > your Postline app > Policies > Add a policy with action **Service Auth** and include **Service Token** = the token you made.
   - Set the Worker variable `ROUTINE_ACCESS_CLIENT_ID` to the Client ID (Workers > postline > Settings > Variables, or `vars` in `apps/api/wrangler.live.jsonc`). Postline accepts only that token on `/agent`.
4. In this repo: `cp runner/.env.example runner/.env` and fill in `POSTLINE_API`, `CF_ACCESS_CLIENT_ID`, `CF_ACCESS_CLIENT_SECRET`. `runner/.env` is git-ignored.

## Run it

```sh
node --env-file=runner/.env runner/postline-runner.mjs
```

It checks for work every 20 seconds and logs each run. Ctrl+C stops it after the current run. Settings > Claude shows when the runner last checked in.

## What Claude can do

Each run starts `claude -p` in an empty temporary folder with `--permission-mode dontAsk`, allowing only `curl` (to call Postline's `/agent` API), web search and web fetch. It uses the same prompts as the cloud routines (`routines/create.md`, `routines/rescore.md`), so it can only write ideas, drafts and scores; Postline refuses anything else. A run is stopped after 30 minutes (`POSTLINE_RUN_MINUTES`).

## Keep it running (optional, macOS)

Save as `~/Library/LaunchAgents/app.postline.runner.plist`, change the two paths, then `launchctl load ~/Library/LaunchAgents/app.postline.runner.plist`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>app.postline.runner</string>
  <key>WorkingDirectory</key><string>/Users/you/Projects/postline</string>
  <key>ProgramArguments</key><array>
    <string>/bin/zsh</string><string>-lc</string>
    <string>node --env-file=runner/.env runner/postline-runner.mjs</string>
  </array>
  <key>RunAtLoad</key><true/>
  <key>KeepAlive</key><true/>
  <key>StandardOutPath</key><string>/tmp/postline-runner.log</string>
  <key>StandardErrorPath</key><string>/tmp/postline-runner.log</string>
</dict></plist>
```
