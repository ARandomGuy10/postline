# Postline runner

Drafts posts with Claude Code on your own computer, on your Claude plan, for the
runs you start with Run research (engine "Claude Code on your computer" in
Settings > Claude). Runs wait in Postline until the runner picks them up, so
your computer needs to be on and the runner running. Scheduled runs keep going
through the cloud routines (see `routines/README.md`).

## One-time setup

1. **Claude Code** installed and signed in with your Claude account (`claude` works in a terminal), and **Node 20 or newer**.
2. **A Cloudflare Access service token**, the same kind the routines use:
   - Cloudflare dashboard > Zero Trust > Access > Service auth > Create service token. Copy the Client ID and Client Secret (the secret is shown once).
   - Zero Trust > Access > Applications > your Postline app > Policies > Add a policy with action **Service Auth** and include **Service Token** = the token you made.
   - Set the Worker variable `ROUTINE_ACCESS_CLIENT_ID` to the Client ID (Workers > postline > Settings > Variables, or `vars` in `apps/api/wrangler.live.jsonc`). Postline accepts only that token on `/agent`.
3. In this repo: **`npm run runner:setup`**. It checks Node and Claude Code, installs what the runner uses after asking (ffmpeg for the Library, yt-dlp for captured reels, Whisper for what's said in clips; with Homebrew on a Mac, winget on Windows, apt on Linux), and writes `runner/.env` with Postline's address and the token from step 2. Run it again any time; it only installs what's missing. `-- --yes` installs without asking, `-- --no-whisper` leaves Whisper out. `POSTLINE_PERMISSION_MODE` in `runner/.env` is `auto` (recommended) or `strict`.

The runner tells Postline which of these it has, every hour; Setup and the Library show what's missing.

## Run it

```sh
npm run runner
```

It checks for work every 20 seconds and logs each run. Ctrl+C stops it after the current run. Settings > Claude shows when the runner last checked in. If it hasn't checked in for a day, scheduled runs are skipped (Today says "Runs can't start") unless you turn on "If the computer is offline, use routines". The Saturday weekly review (`routines/weekly.md`) runs here too when this is your engine.

## What Claude can do

Each run starts `claude -p` in an empty temporary folder with the same prompts as the cloud routines (`routines/create.md`, `routines/rescore.md`) and the tools the pipeline's steps picked in Make (see `docs/PIPELINE.md`, "Tools"): web search, reading pages, files in the run folder, code, helper agents, and your own skills and connectors by name. Bash is always there, since Claude reaches Postline with curl.

- **Sealed by default.** When no step picked a skill or a connector, your own Claude Code settings, hooks, skills and MCP servers stay off (`--setting-sources project --strict-mcp-config`).
- **Your setup when a step asks for it.** When a step picked a skill or connector, the run loads your user settings too (`--setting-sources user,project,local`), so it sees the MCP servers, claude.ai connectors, skills and plugins you use in Claude Code.
- **Guard hook.** The runner writes `.claude/settings.json` in the run folder with a PreToolUse hook (`runner/guard.mjs`) that blocks connectors and skills no step picked, any connector tool that posts, publishes, schedules, sends or messages, and anything but reads on social, scheduler and email connectors.
- **What's on this computer.** At start and every hour the runner sends Postline the names of your connectors (`claude mcp list`) and skills (`~/.claude/skills` and installed plugins), so Make can offer them. Names only.

Permission modes:

- **auto** (default, recommended): `--permission-mode auto`. Claude Code's safety check approves ordinary commands (curl, jq, a short script) and blocks risky ones.
- **strict**: `--permission-mode dontAsk` with only curl, the picked built-in tools and the picked connectors allowed (plus python3, node and jq when a step picked code). Anything else is refused. A personal hook that rewrites commands can break this when your own setup is loaded.

Either way Postline itself only lets the runner write ideas, drafts, scores and run status; it can never approve, schedule or post. A run is stopped after 30 minutes (`POSTLINE_RUN_MINUTES`).

## The Claude chat

The runner also answers the Claude chat in the app (`/`, or the Claude tab on a phone). It asks Postline for chat requests every 5 seconds (`POSTLINE_CHAT_POLL_SECONDS`) in its own loop, so a long run doesn't keep the chat waiting, and does one request at a time:

- Claude Code starts in an empty temporary folder with `routines/chat.md`, the request, where you were in the app (project, screen, open post) and the last few exchanges.
- Its only MCP server is Postline's own `/mcp`, with a token Postline made for that request (15 minutes at most, revoked when the request ends). Its only other tools are web search and reading pages: no shell, no files, none of your own settings, skills or connectors (`--strict-mcp-config --setting-sources project --permission-mode dontAsk`).
- The token is an agent token, so it can't approve, schedule, send, or touch keys and the scheduler.
- While it works, the runner tells the app what Claude is doing ("Editing a post"). Stop in the app ends it. A request is stopped after 10 minutes (`POSTLINE_CHAT_MINUTES`).
- Claude ends with a short reply and up to three next steps; Postline shows each change it made as a card with Undo.

After updating Postline, `git pull` here and restart the runner to get chat. The app says "Update the runner on your Mac" when it sees an older runner.

## The run log

The runner streams what Claude does (searches, pages read, Postline calls, notes, errors, the final result) to Postline as it happens. Open Make > Live, then a run's **Steps**, to watch it live or see why a run failed. The service token is removed from every line before it is sent. If Claude ends without reporting back to Postline, the run is marked failed with Claude's last output, instead of "done".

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

## Reading captured links

When no run is waiting, the runner also reads links you captured (the capture button, the Android share sheet, the iPhone Shortcut, or an agent's `capture_idea`). For each link it starts Claude Code on your plan with `routines/enrich-link.md`, which finds the title, author, length, transcript, the first line (hook), the views and the account's usual views, and sends them back to Postline. Ideas then shows "3.2x usual" next to the link, and runs get the transcript with the idea. One link at a time, at most 10 minutes each (`POSTLINE_ENRICH_MINUTES`). `yt-dlp` (installed by `npm run runner:setup`) gives transcripts and view counts from Instagram, TikTok and YouTube; without it Claude reads what the page shows. Nothing is posted and nothing logs in.

## Cataloguing your footage (Library)

When no run and no link is waiting, the runner scans folders you added under **Library > Add a folder** (`runner/library.mjs`). For each new or changed photo or video it takes stills (three per video, at 15%, 50% and 85%) and a small thumbnail with ffmpeg, reads the length, size and the day it was taken with ffprobe, and transcribes speech with a local Whisper when one is installed (videos up to 10 minutes). Claude Code then looks at the stills on your plan with only file tools, in a temporary folder, and writes a name, a description, tags and a folder for each (`routines/describe-library.md`, 8 files per session). Postline gets that text, the timed lines and the thumbnail; the files and stills never leave this computer, and the stills are deleted after each batch.

- Needs ffmpeg and ffprobe, which `npm run runner:setup` installs. Whisper is optional (also installed by setup on a Mac, or `pip install openai-whisper`); `POSTLINE_WHISPER=off` turns it off.
- 24 files per batch (`POSTLINE_LIBRARY_BATCH`), newest first; runs and links get a turn between batches. A rescan describes only files whose path, size or modified time changed.
- Skips hidden folders, `node_modules` and app libraries (`.photoslibrary`, `.fcpbundle`, `.lrlibrary`). For Apple Photos, export the clips you want to a normal folder first.
- Exact copies (same size and length) are marked as duplicates of the first one.
