# Postline features

Postline is your social media manager that never posts without you. Claude researches, drafts and scores posts for each of your projects. You approve them in a few taps. Approved posts go to your scheduler, which posts them at your usual times.

This guide lists everything that works today, where to find it, and how to use it. Features still being built are at the end, under [Coming next](#coming-next).

Screenshots use the demo data from `npm run db:seed:local` (two example projects).

## Contents

1. [The daily loop in one picture](#the-daily-loop-in-one-picture)
2. [Getting started](#getting-started): welcome and setup
3. [Every day](#every-day): the tabs grouped by phase, quick capture, the Claude chat, Home, Review, Ideas, Library, Plan, the post drawer, search
4. [Making Claude work your way](#making-claude-work-your-way): Make, recipes, slop check, step tools, skills, runs
5. [Where posts go](#where-posts-go): images and video, the scheduler outbox, unschedule and results
6. [Choosing how Claude runs](#choosing-how-claude-runs): API key, cloud routines, your own computer
7. [Driving Postline from your own agent](#driving-postline-from-your-own-agent-mcp)
8. [Making it yours](#making-it-yours): appearance and wallpapers, projects, keyboard, phone
9. [Safety built in](#safety-built-in)
10. [Coming next](#coming-next)

## The daily loop in one picture

```mermaid
flowchart LR
  A[Claude researches] --> B[Claude drafts]
  B --> C[Claude scores and checks]
  C --> D{You review}
  D -- Approve --> E[Scheduler queue]
  D -- Request changes with a note --> B
  D -- Reject --> F[Archived]
  E --> G[Posted]
```

Claude can only ever move a post as far as "ready for review". Approving, scheduling and posting are yours (and the hourly outbox, only after you approve).

---

## Getting started

### Welcome and setup

**Where:** opens by itself the first time you visit, at `/setup`. The app sends you back here until setup is done.

**What it does:** walks you through six short steps: your workspace, **what you'll use Postline for**, your first project (what it is and which themes to post about), your social accounts, your scheduler, and running Claude on your computer. Each key you paste is encrypted before it's saved and can't be read back from the browser.

- **What will you use Postline for:** one card per part of the journey with a switch: Ideas, Library, Plan and post, Learn. Make (recipes) is always on. Parts you switch off leave the menu, and their data stays. With Plan and post off, setup skips the scheduler step. Change it later in **Settings > Workspace > What you use it for**, or have an agent call the MCP tool `set_parts`.
- **Run Claude on your computer:** the only engine setup offers. Claude Code runs on the Claude plan you already have, through the runner, so there is no API key to pay for. The step shows two commands to copy: `npm run runner:setup` (installs ffmpeg, yt-dlp and Whisper after asking, and connects the runner) and `npm run runner`, then lists anything the runner reports missing. Cloud routines and an API key are under **Settings > Scheduler and AI > Claude > Advanced**.

**How to use it:** press Get started and fill in each step. Anything you skip becomes a to-do on Home, so you can finish later. With one project and Claude connected, the last screen takes you straight to that project's recipe so you can try a first run.

| Welcome | Your first project | Done |
| --- | --- | --- |
| ![Welcome](screens/welcome.jpg) | ![Project step](screens/setup-project.jpg) | ![Setup done](screens/setup-done.jpg) |

| What you'll use it for | Your computer | In Settings |
| --- | --- | --- |
| ![Pick your parts](screens/setup-parts.jpg) | ![Run on your computer](screens/setup-runner.jpg) | ![Parts in Settings](screens/settings-parts.jpg) |

---

## Every day

### The tabs

The sidebar follows the creator journey, grouped by phase: **Home**, then **Collect** (Ideas, Library), **Create** (Recipes, Review) and **Grow** (Plan, Learn). Every part except Recipes and Review is optional (switch parts in setup or Settings > Workspace; the sidebar and phone tabs show only what's on, and a phase with nothing left disappears). On wide screens the sidebar shows names and phase headings, with the number of drafts waiting next to Review; on narrower laptops it folds to icons with a thin line between phases.

| Phase | Tab | What it's for | Was |
| --- | --- | --- | --- |
| | **Home** | How long you're covered, what needs you, one button into Review | Today |
| Collect | **Ideas** | Your own raw material: a line about something you did, saw or think | Studio > Notes |
| Collect | **Library** | Your own photos and clips, catalogued on your computer; recipes search it | new |
| Create | **Recipes** | What a run does, step by step, and Live (watch runs). The address is still `/make` | Make |
| Create | **Review** | One draft at a time: approve, edit, request changes or reject | Home > Start review |
| Grow | **Plan** | Calendar and Board, one tab with two views | Board, Calendar |
| Grow | **Learn** | How posts did and what the writer learned | Results |

![Sidebar grouped by phase](screens/sidebar-phases.jpg)

**Catch an idea** under the project switcher (the round **+** on narrower screens, and in the middle of the tab bar on a phone) catches an idea from anywhere. Project settings moved to **Settings > Project**. The API and MCP tools still say "pipeline" where the app says "recipe", and "notes" where it says "ideas". Old links (`/today`, `/board`, `/calendar`, `/studio`, `/results`) still work and land on the new tab.

### Quick capture

**Where:** press `N` on any screen (or tap the round **+**, or open `/capture`). On Android, **Share > Postline**; on iPhone, **Share > Send to Postline** (a Shortcut, set up once: [SETUP.md](SETUP.md#capture-from-your-phone)). Your own agent can capture too (`capture_idea` over MCP).

**What it does:** catches an idea in a few seconds, before it's gone. Type it, **hold to talk** (your browser turns speech into words; no audio is kept or sent), paste a link to a reel or video you want to learn from, or add a photo. It lands in **Ideas** for the project you pick, and the next run can build a post on it.

**Links get read for you.** A link is saved straight away. Later, the runner on your computer reads it with your own Claude plan, never a paid API key: title, author, length, what's said in it, its first line, and its views against that account's usual (like **4.3x usual**). Runs get all of it with the idea. If the runner isn't on, the link waits.

**Photos** are shrunk on your device to a small JPEG (about 150 KB) and kept in the database, so they need no R2 storage and cost nothing.

**How to use it:**
- `N`, write or hold the mic, **Save idea** (or Cmd/Ctrl+Enter). Undo is in the toast.
- With more than one project, tap the project at the top of the sheet; it starts on the one you're in.
- On a phone the sheet comes up from the bottom, with a big **Hold to talk** button.

![Quick capture](screens/capture-sheet.jpg)

![Ideas with a read link and a photo](screens/capture-ideas.jpg)

![Hold to talk on a phone](screens/capture-phone.jpg)

### Claude chat

**Where:** press `/` on any screen, or the sparkle icon in the rail and top right. On a phone, the **Claude** tab. On Home, type into **Ask Claude…** and press Enter.

**What it does:** tell Claude what to do and it does the work in Postline, on your own computer and your own Claude plan (never a paid API key). Each request shows as a task: what you asked in big type, what Claude is doing right now ("Editing a post", "Saving a rule"), then one or two lines of answer and a card for each change it made:

- **Run:** a run it started, with live progress ("Write drafts · step 5 of 9"). **Watch** opens the run log; **Open Review** when its drafts are in.
- **Edited:** a post's text before (struck through) and after. **Open** opens the post, **Undo** puts the old text back.
- **Saved a rule:** something lasting it learned from you ("Avoid: emoji in posts"), saved to the project's settings so every run follows it. **Undo** takes it out.
- **Moved**, **Saved an idea**, **Added a post**, each with Open and Undo.

Under the last answer, **Next** offers a few follow-ups as buttons. Undo refuses when the thing changed again since, so it never overwrites newer work.

**It knows where you are.** The line under the input shows what Claude sees: the project you're in, the screen, and the post you have open, so "make this one shorter" works. It also reads the last few things you said to each other, so "do the same for Sunday" works.

**Hold to talk:** with the input empty, hold the orange mic, talk, let go: it sends. Your browser turns speech into words; no audio is kept or sent to Postline.

**What it can't do:** approve, schedule, send, touch keys or the scheduler. Those stay one tap in the app. It asks before anything that can't be undone (archiving a project, deleting).

**When your computer is off:** the header says **Your Mac is offline** and the chat explains how to start the runner (`npm run runner`). Requests wait up to an hour, then say they weren't picked up. If the runner is too old for chat, it says to `git pull` and restart it. **Stop** ends a request that's still going. **...** > **New chat** clears the conversation (nothing Claude changed is undone).

**How it works:** the request waits in Postline; the runner on your computer picks it up within a few seconds (next to any run that's going) and starts Claude Code with only Postline's own tools (MCP) and web search, nothing else of yours. It gets a key made for that one request, which can't approve or schedule and stops working when the request ends. Details: `runner/README.md`.

![Claude chat on a laptop](screens/chat-desktop.jpg)

| Claude tab on a phone | Your computer is off |
| --- | --- |
| ![Claude on a phone](screens/chat-phone.jpg) | ![Offline](screens/chat-offline.jpg) |

### Home

**Where:** the house icon in the rail (or the first tab on a phone, which has its own simpler Home: see [Phone](#phone)). Also the page you land on.

**What it does:** answers one question in big type, in two tones: "You're covered until Fri 18 Dec." and, quieter under it, "6 drafts take you to Sat 19 Dec." (the days every posting slot on every account is filled, now and once you approve what's waiting). Above it, a small line says the date, the project and, with Claude on your computer, whether the runner is on. Under it:

- **Ready for you:** the drafts waiting for review as picture cards (the post's first image, or a wash in its project's colour), each with what it is (Post, Thread, Image, Video, Carousel, Script, Reel), its score and hook. Tap one to open it; **Start review** (the one primary button) goes through them one by one. With nothing waiting, the button is **Run research**.
- **Next 7 days:** one tile per day with how many posts go out across your accounts; a day with an empty slot says **+ Fill** and starts a run. **Plan** opens the calendar.
- **Doing well:** up to two recent posts that beat your usual views (or impressions), like "2.4x your usual views", once a few posts have numbers. Tap to open; **Learn** has the rest.
- **Coverage, next 14 days:** one row per account. Filled squares are in your scheduler, outlined ones are approved and waiting, striped ones are empty slots.
- **Needs you:** a short list of only what's blocked on you: connect Claude, connect the scheduler, an account that isn't matched to a scheduler channel, a pipeline that isn't ready, a failed run, posts the scheduler refused, and **Runs can't start** when the runner on your computer is off while a run waits for it (10 minutes) or while a schedule is on (a day). It names the scheduled run it skipped and links to Settings > Claude.
- **Up next:** what goes out soonest.
- **Four numbers:** posts ready to review, posts in your scheduler, the average score of what's waiting, and empty slots in the next 14 days. Last week's learning sits at the bottom.
- **Ask Claude…** under the headline sends a request to the [Claude chat](#claude-chat) and opens it.
- **The pill at the top** shows a run while Claude is working. Tap it to watch.

**How to use it:** press **Start review**. Use the play button top right to start a research run by hand, and the magnifier to search.

![Home](screens/home.jpg)

![Ask Claude on Home](screens/home-ask.jpg)

### Review

**Where:** **Review** in the sidebar (under Create), or Start review on Home.

**What it does:** shows one post at a time laid out like the feed it goes to, with its score on the right. The preview follows the account's platform: X and Threads (avatar column, a thread as joined posts), LinkedIn (name block, text folded after about three lines with "…more"), Instagram (tall image first, caption under it folded after about two lines) and TikTok (tall video frame, caption over the bottom, actions down the side). Tap "more" to read the rest, the way a reader would. It uses Postline's own look, not the platforms' logos or colours. The score panel shows the number, whether it clears your bar, whether it passed your guardrails, and "one thing to improve". Fold open **Why 78** for the score parts, **Sources** for what Claude read, and **Research notes**.

**How to use it:**

| Action | Key | What happens |
| --- | --- | --- |
| Approve | `A` | Moves to Approved. A toast offers Undo. |
| Edit | `E` | Fix the text in place, then approve. |
| Request changes | `R` | Asks what should change and returns the post to Drafts with your note. The next run rewrites it first, addressing the note, and it comes back to Review. Agents can do the same with the MCP tool `request_changes`. |
| Reject | `X` | Archives it (restorable). A toast offers Undo. |
| Next / previous | `J` / `K` | Move through the queue. |
| Leave | `Esc` | Back to where you were. |

The bottom bar says how far approving everything would cover you. On a phone a thumb bar holds Skip, Change and Approve (see [Phone](#phone)).

![Review](screens/review.jpg)

The post drawer has the same preview under **Preview** (folded), updating as you type, and **Request changes** in its "..." menu while the post waits for review.

**The score:** six parts add up to 100: hook strength (25), fit with project themes (20), format fit for the platform (15), novelty against your last 30 posts (15), similarity to past top performers (15), clarity (10). The server recomputes it, so a run can't inflate it. Drafts under the bar never reach you unless you ask for them in the Score step.

### Plan: Board

**Where:** **Plan**, then **Board**.

**What it does:** every post in five columns in plain words: Ideas, Drafts, Needs review, Queued, Posted. Each card shows the account, score and where it's waiting. **Run research** (top right) starts a new run.

**How to use it:** tap any card to open the post drawer. Columns scroll on their own.

![Board](screens/plan-board.jpg)

### Plan: Calendar

**Where:** **Plan** (the calendar icon). Calendar is the view it opens on.

**What it does:** a week view of what's scheduled, per day and time, with arrows to move between weeks. Each post says where it is ("In your scheduler", "Waiting for a slot").

![Calendar](screens/plan-calendar.jpg)

### The post drawer

**Where:** tap any post on Plan, Home or search.

**What it does:** edit the account, hook, body and alt text; see the score, research and the full history of who moved the post and when. The **...** menu holds the rarer moves, such as **Unschedule** for a post already in your scheduler (it's removed from the scheduler and goes back to Review).

| Drawer | Unschedule |
| --- | --- |
| ![Post drawer](screens/drawer.jpg) | ![Unschedule](screens/unschedule.jpg) |

### Search

**Where:** the magnifier top right, or `F`.

**What it does:** finds posts by hook or text across every stage, from ideas to posted. Type two letters to start.

![Search](screens/search.jpg)

### Project switcher

**Where:** the top of the rail. Pick one project or **All projects**. Every screen follows that choice, so Ideas, Make and Settings > Project always show the project you picked.

### Library

**Where:** the film icon (switch it off under Settings > Workspace if you don't film anything).

A catalogue of your own photos and videos. Add a folder on your computer (like `~/Movies/Footage`); the runner there walks it, takes a few stills and a small picture of each file with ffmpeg, writes down what's said in a video when a local Whisper is installed, and has Claude on your own plan name, describe, tag and sort each one into a folder (Travel, Working, Talking head...). Postline stores only that text and a picture of about 20 KB per file. **The files never leave your computer**, nothing goes to R2, so years of footage cost nothing.

- **Search by what's in it:** "golden hour beach" finds clips whose name, description, tags, folder or spoken words have every word. Filters for To look at, Approved and Never use, and one chip per folder.
- **Open a clip** for its picture, length, day, resolution, description and tags, what's said in it with timestamps (kept for cutting reels later), the file's path on your computer, an exact duplicate if there is one, and the post that used it. **Approve for posts** is the one button; **...** has Never use (recipes skip it), Edit (name, description, tags, folder) and Take out of the library.
- **Recipes use it:** runs see how many items and which folders you have, search with `GET /agent/library`, name the clips they picked in the draft's research notes and mark them **Used in a post** (the post drawer shows **Uses your footage**). Never-use clips are never offered.
- **Folders on your computer** (folded at the bottom): scan state ("Describing on your computer, 120 to go", "Waiting for your computer: start the runner"), **Scan again** (only new or changed files are described) and Remove (takes the folder's catalogue out of Postline; the files stay).
- If the runner reports ffmpeg missing, the Library says so with `npm run runner:setup` to copy.
- Big folders are done in batches of 24 files, so runs and links get a turn in between.

| Library | A clip | On a phone |
| --- | --- | --- |
| ![Library](screens/library.jpg) | ![A clip](screens/library-clip.jpg) | ![Library on a phone](screens/library-phone.jpg) |

---

## Making Claude work your way

### Recipes: Live

**Where:** **Recipes** (the sparkle icon, under Create), then **Live**.

**What it does:** your team as agents (Researcher, Writer, Designer, Critic, You, Scheduler, Analyst) with what each is doing and what's waiting on whom. Below, the last runs, the project's themes, drafts per run and schedule.

![Make, Live](screens/make-live.jpg)

### Watching a run

**Where:** tap the pill at the top of any screen while a run is going, or a run in Recipes > Live.

**What it does:** a live view of the run. The rail on the left lists this pipeline's own steps and lights up the one Claude is on. The feed groups what Claude did (searches, pages read, drafts written) under each step, with counts for research, writing and scoring.

If a run fails or ends with no drafts, the error shows with **Note for Claude** and **Try again**. Try again uses your current pipeline, so a fix you just made applies.

**Run cost:** once a run ends, a folded **Used** row says what it took, for example "17 min, 683k tokens, about $2.84". Tap it for the split: tokens in and out, cache reads and writes, turns and the model. Claude Code on your computer reports tokens and its own cost estimate at API prices (on a Claude plan nothing is billed per run; it shows how heavy a run was). The API-key engine reports tokens, billed to your key. Cloud routines don't report usage, so their runs show minutes only.

![Run cost](screens/run-cost.jpg)

| Live run | Failed run with retry |
| --- | --- |
| ![Live steps](screens/live-steps.jpg) | ![Retry a run](screens/retry-run.jpg) |

### Recipes

**Where:** **Recipes** in the sidebar (the Recipes view). A recipe is what the API calls a pipeline.

**What it does:** the steps a run follows, top to bottom, and what the recipe **makes**: posts for your scheduler, **scripts to film**, **clip picks** from your own footage, or **reels**. Everything goes to Your review first; only posts ever go on to your scheduler. Approved scripts stay in Postline, ready to film, and show as "Script" on the board. The steps: Each step is a short prompt plus the tools Claude may use for it. One Claude session runs every step that's on, in order. A project can have up to 10 pipelines, say **Posts** for text and image posts and **Reels** for short videos, each with its own steps and schedule. Voice, themes, accounts, guardrails and the score bar stay in project settings and are shared by all of them.

**How to use it:**

- **The list:** Recipes opens on a list of the project's recipes, one row each: what it makes, when it starts (or "Schedule off"), whether it's ready ("Ready, next Thu 08:00", "1 step to finish" or "Running now") and its last run. Search and a pager sit on the list. Click a row to open that recipe on its own page; **All recipes** takes you back (it asks you to save or discard first if you changed something). Two recipes of one project can run at the same time.
- **No recipes yet:** a project with no recipes shows a short page that says what a recipe is, with **New recipe** and one-tap starts for Research to post and Write me scripts. Runs of a project with no recipes are refused with "has no recipes yet. Make one in Recipes first".
- **New recipe** (the one main button on the list) opens its own page: on the left, start from **a prebuilt recipe**, grouped by what it makes (Posts: Research to post, From your notes, Trend jacking, Repurpose a link, Evergreen series, Make and judge. Scripts to film: Write me scripts. Clip picks: Pick clips for a script. Reels: Cut a reel from my footage), from **a copy** of one you have, or **empty** (pick what it makes; only Your review, plus Schedule for posts); on the right, its name and **Create recipe**, which opens the new recipe. Clip picks search your Library (see Library). Reels say "Needs reel cutting, coming later" and won't run until reel cutting ships. A new pipeline starts with its schedule off. **... > Duplicate recipe** and **Delete recipe** are in the menu of an open recipe. Deleting one keeps its posts and runs; deleting the last leaves the project with none until you make another.

- **Turn steps on or off** with the switch (on shows a check), **drag** by the handle on the left to reorder, tap a step to edit its settings on the right (for example searches per run, how fresh, sites to prefer or skip).
- **What Claude does** (every Claude step): the step's prompt, in a box you can edit. Your version replaces the default for that step; **Reset to default** brings it back. For steps whose prompt is built from their settings (Web research, Watch accounts, From a link, Pick angles, Write drafts, Score), your version stops following those settings, and the panel says so.
- **From your notes** explains itself in the panel: you jot a note in the Notes tab, the next run gives it a post angle, and the note shows as used. It also says how many new notes the next run will get, with a link to Notes.
- **Your own step:** describe in your own words what Claude does, and what it **hands to the next step** ("5 questions, each with the thread it came from"). The next step starts from that, so a step you invent fits anywhere. Every Claude step has the same **Hands on** box.
- **Makes:** the last node of the recipe. Tap it to switch between Posts, Scripts to film, Clip picks and Reels; switching adds or removes the Schedule step. **Write scripts** sets scripts per run, seconds each and who's on screen (you to camera, or a voiceover on b-roll); each script has a hook, the lines to say and a shot list. In Review a script shows as numbered lines with its shots and about how long it runs, and Approve says "Ready to film".
- **Add a step** from a library of 19 plus Your own step:
  - Research: Web research, Trend scan, Watch accounts, From a link
  - Plan: Pick angles, Fill the calendar
  - Write: Write drafts, Repurpose, Visual brief, Video script, Write scripts, Find clips and Cut the reel (these two are coming later)
  - Check: Score, Guardrail check, Fact check, Second opinion
  - You: Your review, then Schedule (always there, always last)
- **... > Start from a prebuilt recipe:** replaces the steps and what it makes with one of the prebuilt recipes above.
- **Judge in a fresh session (Make and judge):** on any Claude step after the first, **Start a new Claude session here** draws a "New session" divider. The steps after it run in a new Claude session that sees only this run's drafts and their sources, not the research or reasoning behind them, so it judges with fresh eyes and can't add posts. **Guardrail check** and **Slop check** can **Run in Postline** instead of in Claude: free, on every draft, every time ("Runs in Postline" on the step). What they find goes to the next session to fix, or sends the post back to draft when no session follows. The run log shows each part as its own section (Make, Checks in Postline, Judge), and a failed part can be retried on its own.
- **Starts:** only when you press Run now, on chosen weekdays and time, and/or **keep N days covered** (Postline tops up when your calendar runs low, at most twice a day). Each pipeline counts only its own posts, so a video pipeline still tops up while text posts fill the calendar.
- **Ready check:** "Ready to run" turns into a to-do if something is missing (for example no themes yet). A check that rewrites drafts placed after Score shows in amber, "Runs after Score, so its fixes aren't scored", without blocking the run. Templates already put every check before Score. With the Anthropic API key engine, steps that search or read the web (Web research, Trend scan, Watch accounts, From a link, Fact check) show "Needs the computer or routines engine" in amber too: the run still works, but those steps get no fresh research.
- **Test with 1 draft** for a cheap trial, **Run now** for a full run. A test draft takes the format your mix leans to, text on a tie.
- **... > Copy as JSON / Paste a pipeline** so another Claude can build a pipeline for you (see `docs/PIPELINE.md`).
- **... > Version history:** the last 10 saves of the pipeline, newest first, with when, who saved it (you, or the agent by its token name) and what changed in plain words ("Turned off Pick angles", "Runs Mon Thu 09:00"). **Restore** puts one back as a new save, with Undo in the toast, so nothing is ever lost. The first save after this shipped also keeps how the pipeline was before it.

![Version history](screens/pipeline-history.jpg)

| Recipes: the list | No recipes yet |
| --- | --- |
| ![Recipes](screens/make-recipes.jpg) | ![No recipes yet](screens/recipes-empty.jpg) |

| One recipe, opened | New recipe: prebuilt recipes by what they make |
| --- | --- |
| ![One recipe](screens/recipe-open.jpg) | ![New recipe](screens/new-pipeline.jpg) |

| A recipe that makes scripts | A script in Review |
| --- | --- |
| ![Scripts recipe](screens/recipe-scripts.jpg) | ![Script in Review](screens/review-script.jpg) |

| Make and judge: a new session and checks in Postline | Its run, part by part |
| --- | --- |
| ![Make and judge](screens/make-and-judge.jpg) | ![Run legs](screens/run-legs.jpg) |

| Step library | Recipes on a phone |
| --- | --- |
| ![Step library](screens/step-library.jpg) | ![Recipes on a phone](screens/phone-recipes.jpg) |

The step inspector shows shared project settings read-only, as a list: each theme on its own row (a trailing "(e.g. ...)" shows as a quieter line under it) and each banned claim under **Never say**. Change them in Project settings.

![Themes in the step inspector](screens/step-themes.jpg)

### Ideas

**Where:** the **Ideas** tab (light bulb). The API and MCP tools call them notes.

**What it does:** your own raw material. Write a line about something you did, saw or think this week (and a link if you like), and the next run's **From your notes** step turns it into a post that keeps your take and your details, so it doesn't read like what any AI could write. A note shows as New until a draft uses it, then Used with a link to that draft.

**How to use it:**
- Type in "What happened this week?" and press **Save note** (or Cmd/Ctrl+Enter). Your phone's dictation works in the box.
- Filter New, Used, Archived or All, and search. The "..." menu edits, archives, deletes, or puts a used note back with **Use again**.
- New pipelines start with the From your notes step. For an older pipeline, the Notes tab says so and links to the pipeline; add the step from the library (Research group).
- The post drawer shows **Built on your notes** for drafts made from notes.
- From your own Claude over MCP: "add a note to Postline: shipped X today, the tricky part was Y" (`add_note`).
- Ideas you catch with [Quick capture](#quick-capture) land here too, with their photo, and a link shows what your computer read from it.

![Ideas](screens/ideas.jpg)

### Slop check

**Where:** the **Slop check** step in the pipeline (Check group), and **Sounds generic** in Review and the post drawer.

**What it does:** catches phrasing that reads as AI-written, which platforms like LinkedIn now show to fewer people. The step has Claude rewrite it before you see the draft. If any slips through, Review and the post drawer name the exact words and why: stock phrases ("in today's fast-paced world"), hype words ("game-changer"), "not just X, it's Y" setups, piles of em dashes, hashtags or hype emojis, and "Thoughts?" endings. The list updates as you edit. It only flags: it never changes the score or blocks approving.

![Slop check](screens/slop-check.jpg)

### Step tools

**Where:** any Claude step > **Tools**.

**What it does:** pick what Claude may use in that step: web search, read pages, your Postline data, files, run code, helper agents, your own Claude skills and your connectors, by name. If you use the computer runner, the skills and connectors on your computer show up as tap-to-add chips.

A run stays sealed off from your personal Claude setup unless a step asks for a skill or connector. Even then, a guard blocks anything that posts, publishes, schedules, sends or messages, so a run can read your Buffer analytics but never create a post there.

![Step tools](screens/step-tools.jpg)

### Skills

**Where:** any Claude step > **Skills**.

**What it does:** gives a step written know-how to follow. Postline ships six content skills: **Hook writer** (three first lines, keeps the strongest), **Attention principles** (one reader, every line earns the next, specific over vague), **Post grader** (a strict weighted grade and the three fixes that matter), **Platform rewrite** (one idea written natively per platform), **Short video script** and **Calls to action**. Each step suggests the ones that fit it. Add your own by pasting a SKILL.md or giving a link (a GitHub link works); Postline reads its name and description and keeps a copy. Tap the eye to read any skill in full.

It works with every AI engine: Postline sends the skill's text with the run, so you don't need Claude Code or the skill installed anywhere. A skill only shapes the writing: it can't post, send or schedule, and a step can follow up to five. New projects' Write drafts step starts with Hook writer and Attention principles. Your agents can manage skills too (`list_skills`, `add_skill`).

![Skills](screens/step-skills.jpg)

### Settings: Project

**Where:** **Settings** > **Project**, for the project picked in the switcher.

**What it does:** who the project is, in one place every step reads: brand and voice (what it is, who it's for, persona, voice, visual style), themes, product facts, accounts and their posting limits, guardrails (banned claims, links, hashtags, currencies) and archive.

**Product facts** are true things about the product, one per line: features, prices, dates, what's coming (up to 40). Drafts may only claim what is in this list or in a source, and Fact check counts a claim that matches a fact as sourced, so a product post never invents a feature, price or launch date. The Fact check step shows the list read-only. Agents set it with `update_project` (`rules.facts`).

![Project settings](screens/settings-project.jpg)

### Start a run by hand

**Where:** the play button top right, or Run research on the Board, or Run now in Make.

**What it does:** pick a project (and which of its pipelines, when it has several), how many ideas (3, 6, 10), and an optional focus ("tax season", "launch week"). Claude starts right away.

![New ideas](screens/new-ideas.jpg)

### Add a post you wrote

**Where:** from your agent (MCP `create_post`) or the API (`POST /api/posts`).

**What it does:** loads a post you or your agent wrote by hand, with its account, format, text, optional notes, sources and image or video links. It lands in Drafts, or straight in Review if you ask, and never further: you still approve it in the app. Postline checks it for free on the way in, the same way it checks drafts: over the account's character limit is refused, and too many hashtags, a link where the project doesn't put links, a never-say phrase written out, or generic AI phrasing show up in Review and the post drawer. In Review it reads "Written by hand, not scored".

- An image or video post with no file yet says "Needs media: won't be sent" in Review and the drawer (see Scheduler outbox).
- Image and video links work before media storage is on: the post points at the file where it is, so keep it online until it posts. With storage on, Postline keeps its own copy.

| A post written by hand in Review | An image post with no file |
| --- | --- |
| ![Hand-written post](screens/review-hand.jpg) | ![Needs media](screens/review-needs-media.jpg) |

---

## Where posts go

### Images and video

**Where:** on the post in Review and the post drawer; usage in Settings > **Media**.

**What it does:** a pipeline step that makes an image or video (an image connector, a script, a video tool) saves it onto the draft, and you see it in Review exactly as it will post. Approved posts carry their files to the scheduler. Agents can add and remove files too (`add_media`, `delete_media`).

- Files live in your own Cloudflare R2 bucket. Postline counts every byte, upload and read itself and refuses an upload before it would pass the share of R2's free tier you pick (50, 75 or 90%, default 90%: 9 GB stored, 900k uploads and 9M reads a month), so media stays free.
- PNG, JPEG, WebP, GIF (up to 20 MB) and MP4, MOV, WebM (up to 95 MB), up to 10 files a post. No SVG.
- Files on posts that were posted or archived over 30 days ago are deleted automatically; your scheduler keeps its own copy.
- Off until you turn on R2 and bind a bucket (`docs/SETUP.md`, "Store images and video"). Without it, Settings > Media says what to do and image posts wait for media as before.

| Settings > Media | An image on a draft in Review |
| --- | --- |
| ![Media usage](screens/settings-media.jpg) | ![Review with image](screens/review-media.jpg) |

### Scheduler outbox

**Where:** Settings > **Scheduler and AI** > Scheduler.

**What it does:** connect Buffer or Postiz with an API key (the key is encrypted and never shown again). Once **Send approved posts automatically** is on, the hourly job sends approved posts into your scheduler's queue, so they go out at the posting times you already set there. When the scheduler reports a post as sent, Postline marks it Posted with its link.

- Off by default. While it's off, approved posts wait in Postline and nothing reaches your scheduler; Home tells you how many are waiting. The text under the switch says which state you're in.
- **Save** stays greyed out until you change the scheduler, its address or its key (same for the Claude settings), so you can see at a glance that nothing is unsaved.
- **Most posts to keep in the scheduler** (per channel): the outbox counts what's already scheduled on each channel and only sends up to that number, oldest approved first. The rest stay approved with no error and go as earlier posts go out. On by default at 10 for Buffer, because Buffer's free plan holds 10 scheduled posts per channel; off by default for Postiz. Paid Buffer plans can switch it off or raise it (up to 100 here, 1,000 through the API).
- What's sent is what Review shows: the body, with the hook put in front when the body doesn't already start with it (the scheduler takes one text). The preview and the drawer's character counter use the same text, and a post you add by hand is checked against the platform limit with its hook counted.
- The hourly job sends at most 20 posts per run, so a big backlog drains over a few hours.
- If the scheduler refuses a post, it stays approved, Home shows the reason, and it's retried next hour.
- Threads stay approved for now. An image, video or carousel post without its file can't be sent: Review and the post drawer say "Needs media: won't be sent", and Home lists approved ones until you add the file or send them back.

![Scheduler settings](screens/send-approved.jpg)

![Queue limit](screens/queue-limit.jpg)

### Unschedule

Open a scheduled post, **...** > **Unschedule**. It's deleted from the scheduler first, then goes back to Review (not Approved, so it doesn't go straight back out). If the scheduler can't be reached, nothing changes.

### Learn

**Where:** the **Learn** tab (chart icon), and **Results** in the drawer of any posted post.

**What it does:** the hourly outbox asks your scheduler how each sent post did, about 24 hours, 3 days and 7 days after it went out (read only, at most 10 posts an hour). Results shows the total impressions for the last 7, 30 or 90 days in big type, how engaged people were, your best format and best post, and every posted post with its numbers (search and pages). **By format** and **By pipeline** fold open to compare, for example, your Reels pipeline with your text posts. The drawer of a posted post lists every number the scheduler reported, with earlier reads underneath.

- Engagement counts reactions, replies, reposts, shares, saves and clicks; the rate is engagement per impression.
- Buffer reports numbers about a day after posting and needs a key with access to analytics. Postiz doesn't report numbers yet, so Results stays empty with it.
- Runs read these numbers too (`recentPosted` in their context), so the writer leans on what did well.

| Results | Drawer |
| --- | --- |
| ![Learn](screens/learn.jpg) | ![Results in the post drawer](screens/drawer-results.jpg) |

### Weekly learnings

**Where:** Results > **What the writer learned**; every research run reads them.

**What it does:** every Saturday at 09:00, each project with at least 5 posted posts that have numbers gets a weekly review. Claude compares formats, pipelines, hooks, angles and length against what actually happened and writes 1 to 3 learnings, each one sentence with the numbers and the posts that show it ("Reels got 2.2 times the engagement of text posts"). The next research runs lean on them when they pick angles and formats.

- Runs on your engine: the API key engine does it inside Postline, the runner on your computer uses `routines/weekly.md`, and the routines engine fires your weekly routine. You can also start one by hand (MCP `start_run` with kind `weekly`).
- If the engine can't run it (no weekly routine set up, or your computer has been off for a day without the routines fallback), it's skipped and Home says **The weekly review didn't run** with the reason.
- A learning can only point at real posted posts of that project; anything else is dropped.

![What the writer learned](screens/results-learnings.jpg)

---

## Choosing how Claude runs

**Where:** Settings > **Scheduler and AI** > Claude. The runner on your computer is the default and the only choice in setup; the others sit under **Advanced**.

| Engine | Runs on | Good for |
| --- | --- | --- |
| **Claude Code on your computer** (recommended) | Your Mac or PC, on your Claude plan | Runs on the subscription you already have. Full tools, your skills and connectors. Needs the runner open (`runner/README.md`). Settings shows when it last checked in. |
| **Claude Code routines** (Advanced) | claude.ai, on your Claude plan | Scheduled runs in the cloud, with web research. Paste the prompts from `routines/`. |
| **Anthropic API key** (Advanced) | Postline itself | Pay per use on your own key. Can't search the web yet, and each post's notes say so. Picking it names the recipes with web steps first, and the editor marks those steps. |

**When your computer is off:** if the runner hasn't checked in for a day, the hourly cron skips scheduled runs instead of queueing runs that would fail two hours later. Each skip shows in the run list (with Retry) and Home says **Runs can't start**, naming the pipeline. Turn on **If the computer is offline, use routines** (under **When your computer is off**, off by default) and those runs go to your Research and draft routine instead; set the routine up first by picking Claude Code routines under Advanced, saving, then switching back.

![Runs can't start on Home](screens/today-runs-cant-start.jpg)

![Scheduler and AI settings](screens/settings-connections.jpg)

---

## Driving Postline from your own agent (MCP)

**Where:** Settings > **Agents**.

**What it does:** Postline as a social media manager in your pocket. Add it to Claude once and talk to it from the Claude phone app, typing or by voice: "add a note: shipped dark mode today", "what's waiting for me?", "make Tuesday's post shorter", "never use emojis". It acts, answers in a line or two, and saves lasting preferences into the project's rules so every run follows them. It runs on your own Claude plan. The same connection lets Claude Code, Claude Desktop or any MCP app run Postline: projects, accounts, pipelines, runs, drafts, notes, skills.

**How to use it:** **Connect**, copy the address, and paste it into Claude's Settings > Connectors > Add custom connector. Click Connect in Claude and **Allow** on the Postline page that opens. It appears here as a connected app; revoke it any time. Scripts and apps without sign-in can use a token instead (shown once, stored only as a fingerprint). Your Cloudflare Access needs a Bypass for the sign-in paths (`docs/SETUP.md`, step 7).

Agents can't approve, schedule, see or change keys, connect the scheduler or turn on sending. Their changes show in a post's history as yours "via agent: name". Full guide: `docs/MCP.md`.

| Agents | Connect sheet | Allow screen |
| --- | --- | --- |
| ![Agents](screens/settings-agents.jpg) | ![Connect](screens/agents-connect.jpg) | ![Allow](screens/connect-allow.jpg) |

---

## Making it yours

### Appearance

**Where:** Settings > **Appearance**, or the moon icon in the sidebar.

**Style.** Seven looks, all kept:

- **Full wallpaper** (new installs start here, over Darkroom): smoked glass panels over a full-screen photo. The panels blur what is behind them and carry a dark tint (a milky one in light mode), so text stays readable (WCAG AA) over any wallpaper as you scroll.
- **Drawn**: the first Home mockup. Smoked glass with a thin lit edge over a drawn landscape (Dusk, Fjord, Shore, Contours), film grain, a light two-tone headline and small mono labels. Picking it over a photo switches to Dusk.
- **Window**: the photo as a band at the top of the page that fades into a calm, solid page.
- **Desk**: the app as a rounded window lying on the photo.
- **Duotone**: the photo in greys, recoloured with your accent.
- **Glass**: frosted panels over a colour gradient (the look before wallpapers).
- **Lightbox**: graphite room, posts on lit paper.

**Wallpaper** (the five wallpaper styles): the photos Darkroom, Paper, Window light, Dunes, Coast, Night desert, Glass and Concrete, the drawings Dusk, Fjord, Shore and Contours, **Upload your own** (JPEG, PNG or WebP; the browser shrinks it to about 1 MB and it is kept with your workspace in the database, so every device that picks it gets the same picture and it needs no paid storage; Replace or Remove it under the tiles) and **None** (the palette colour instead). **Dim** darkens the photo (washes it out in light mode) and **Blur** softens it.

**Accent.** **Auto** takes the colour from the wallpaper (picked for each built-in photo, measured from your own upload); or pick Coral, Blue, Violet, Pink, Green or Graphite.

**Sidebar:** **Names** (grouped by phase on wide screens) or **Icons only** (the slim rail, names on hover).

Also: mode (light, dark, auto), palette (Graphite, Ocean, Plum, Forest, Dune, Ember; the page and panel colours), and for Glass the background (mesh, linear, radial, solid, with a direction) and surface (clear, frosted, solid; Full wallpaper and Drawn have surface too, the other wallpaper styles always use solid panels so the photo never fights the text). The preview on the left draws the real wallpaper and updates as you choose.

Workspaces set up before the wallpaper looks keep the look they had; new installs start on Full wallpaper over Darkroom with the Auto accent. The built-in photos live in `apps/web/public/wallpapers/` (WebP, about 1600 px wide); higher-resolution files can replace them under the same names.

![Appearance](screens/settings-appearance.jpg)

| Full wallpaper | Drawn | Window | Desk | Duotone |
| --- | --- | --- | --- | --- |
| ![Full wallpaper](screens/look-full.jpg) | ![Drawn](screens/look-drawn.jpg) | ![Window](screens/look-window.jpg) | ![Desk](screens/look-desk.jpg) | ![Duotone](screens/look-duotone.jpg) |

### Projects

**Where:** Settings > **Projects**. Add a project, see its accounts and posting rate, open it to edit in Settings > Project.

The **Workspace** card above the list holds the workspace name and its **time zone**. Recipe schedules ("Mon and Thu at 08:00"), Home and the calendar all use it, whatever zone your browser is in. Setup takes your device's zone; pick another here (type a city to jump to it) or tap "Use <your city>" when you move. Agents set it with `set_time_zone`.

![Projects](screens/settings-projects.jpg)

### Keyboard

Press `?` (or the keyboard icon) for the list. From anywhere: `N` catches an idea, `/` opens Claude, `F` searches posts and `G` goes to Home. `Esc` closes Claude.

![Shortcuts](screens/shortcuts.jpg)

### Phone

The phone has its own app for quick work: catching ideas, reviewing, small fixes and running recipes. Editing recipe steps, settings and library folders stays on a computer (each says so, with **Open here** if you need it anyway). It works with every Appearance look.

- **Tabs:** Home, Review (with the number waiting), the **+** to catch an idea, Claude, and More. More is a sheet grouped by phase (Collect: Ideas, Library; Create: Recipes, Review; Grow: Plan, Learn) plus Settings, with a count where it helps.
- **Home:** one answer in big type ("6 drafts waiting. Covered until Fri."), **Start review**, then what needs you, a recipe that's running (tap to watch), empty days this week, up next and what did well. Coverage and the numbers are folded one tap away.
- **Review:** a thumb bar with **Skip** (it comes round again), **Change** and **Approve**. **Change** opens a quick sheet: fix the hook or text yourself, or tap what's wrong (Shorter, Stronger hook, No emoji, Less salesy, Plainer words) and add a line, typed or held to talk, for Claude to rewrite it on the next run. **Reject post** and the full editor (media, alt text, account) are in the same sheet.
- **Recipes:** each recipe with when it runs, **Run now** (or **Watch** while it runs) and **Pause** or **Resume** for its schedule. A project with no recipes says to make one on a computer.
- **Settings:** Appearance opens straight away; the other tabs say they're made for a computer, with **Open here**.
- **Claude:** the tab opens the [Claude chat](#claude-chat) full screen, with the tab bar still below it. **Done** closes it.

| Home | Review | Change this post |
| --- | --- | --- |
| ![Home on a phone](screens/phone-home.jpg) | ![Review on a phone](screens/phone-review.jpg) | ![Change this post](screens/phone-change.jpg) |

| Recipes | More |
| --- | --- |
| ![Recipes on a phone](screens/phone-recipes.jpg) | ![More on a phone](screens/phone-more.jpg) |

---

## Safety built in

- **Nothing posts without your approve tap.** Claude can create ideas, drafts and scores. Only you approve, and only the hourly outbox sends approved posts.
- **The chat can't approve either.** The Claude chat runs with a key made for one request that can't approve, schedule, send or touch keys, and dies when the request ends. Every change it makes has Undo.
- **Every move is recorded.** Each post keeps a history of who moved it (you, Claude, the system, or an agent acting for you).
- **Keys stay secret.** Scheduler and AI keys are encrypted in your database and never sent back to the browser.
- **Runs are fenced.** Research input is checked and stripped of HTML; a run's own token can't change pipelines or use the app's main API, so a web page Claude reads can't talk it into anything.
- **Your data, your account.** Postline runs in your own Cloudflare account on the free tier at single-user size.

---

## Coming next

| Feature | What it will do | Status |
| --- | --- | --- |
| **Ask me one thing** | When a draft has no real detail from you, Claude asks one question and you answer it in Review | Planned |
| **Phone manager in ChatGPT and Telegram** | The same manager for people who don't use Claude | Planned |
| **Always-on manager** | Timers, automatic top-ups, check-ins 24 and 72 hours after posting, a daily digest, approve from your phone | Planned |
| **More AI engines** | ChatGPT plan (Codex CLI) and OpenAI API alongside Claude | Planned |
| **Post directly** | Postline's own posting through platform APIs, no scheduler needed | Planned |
| **Built-in login and one-command install** | No Cloudflare Zero Trust needed; install and update with one command | Planned |

See `docs/BACKLOG.md` for the full list.
