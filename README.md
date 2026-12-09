# Postline

Private dashboard for a social post pipeline: Claude routines research, draft and score posts per product, you approve them, and approved posts go to your scheduler (Buffer or Postiz, more later).

Status: milestone 1 (backend scaffold). The full setup guide arrives with milestone 7. For now:

```
npm install
cp apps/api/.dev.vars.example apps/api/.dev.vars
npm run db:migrate:local
npm run dev:api
curl -H 'x-dev-actor: me' http://localhost:8787/api/projects
npm run check
```

Run Postline from your own Claude (Claude Code and other MCP apps): see `docs/MCP.md`, including why an agent needs its own token.

See `CLAUDE.md` for the rules and `docs/VERIFIED.md` for what was checked against current docs.
