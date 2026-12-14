# Postline

Your social media manager that never posts without you.

Claude researches, drafts and scores posts for each of your projects. You approve them in a few taps. Approved posts go to your own scheduler (Buffer or Postiz), which posts them at your usual times. Postline runs in your own Cloudflare account, with your own Claude and your own scheduler.

![Home](docs/screens/home.jpg)

## What it does

- **Home** tells you how many days you're covered and what needs you, with one button to start reviewing. The tabs follow the creator journey (Ideas, Library, Make, Plan, Learn), and you can switch off the parts you don't need.
- **Review** shows one post at a time as it will look, with a score that explains itself. Approve, edit, send back or reject, with keyboard shortcuts and a phone layout.
- **Make** lets you build each project's recipes (say one for posts and one for reels) from steps, including steps you describe in your own words (web research, trend scan, angles, drafts, fact check, score, guardrails and more), each with the tools Claude may use, and watch runs live.
- **Scheduler outbox** sends only what you approved to your scheduler's queue, every hour.
- **Runs on your own Claude plan:** Claude Code on your computer by default, so there's no API key to pay for. Cloud routines or an API key are there if you want them.
- **Agents:** drive Postline from your own Claude over MCP, without letting it approve or post.

The full tour with screenshots is in **[docs/FEATURES.md](docs/FEATURES.md)**.

## Get started

Follow **[docs/SETUP.md](docs/SETUP.md)**: create the database, set two secrets, deploy with one command, turn on the login, then the in-app setup takes over.

To try it locally with demo data:

```sh
npm install
cp apps/api/.dev.vars.example apps/api/.dev.vars   # set SETTINGS_KEY: openssl rand -base64 32
npm run db:migrate:local && npm run db:seed:local
npm run dev:api     # terminal 1, Worker on :8787
npm run dev:web     # terminal 2, open http://localhost:5173
```

## Documentation

| Doc | For |
| --- | --- |
| [Features](docs/FEATURES.md) | Every feature, where to find it and how to use it |
| [Setup](docs/SETUP.md) | Installing on your Cloudflare account, updating, troubleshooting |
| [Commands](docs/COMMANDS.md) | Every command for development, the database, deploys and the runner |
| [Architecture](docs/ARCHITECTURE.md) | How the pieces fit: Worker, database, stage machine, runs, scheduler adapters |
| [Pipelines](docs/PIPELINE.md) | Pipeline steps and JSON, for people and agents |
| [Agents (MCP)](docs/MCP.md) | Connecting your own Claude, and what agents can't do |
| [Runner](runner/README.md) | Running Claude Code on your computer for drafts |
| [Routines](routines/README.md) | Running drafts as claude.ai routines |
| [Product](docs/PRODUCT.md) | How Postline is sold and the rules that keep a hosted version cheap |
| [Backlog](docs/BACKLOG.md) | What shipped recently and what's next |
| [Verified](docs/VERIFIED.md) | External APIs checked against current docs, and where the build differs from the spec |

## Stack

Cloudflare Workers (Hono, TypeScript, Zod) with static assets and D1, an hourly cron, and a React 19 + Vite dashboard. Monorepo with npm workspaces: `packages/shared`, `apps/api`, `apps/web`, plus `routines/` and `runner/`.

## Contributing

`npm run check` must pass before every push. `CLAUDE.md` has the hard rules (stage machine, actors, scheduler adapters, UI rules) that every change follows.
