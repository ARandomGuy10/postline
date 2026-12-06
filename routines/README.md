# Routines

Prompts to paste into claude.ai/code/routines, one routine each. Every routine:

- has an **API trigger** (store its id and token as Worker secrets `ROUTINE_<KIND>_ID` and `ROUTINE_<KIND>_TOKEN`);
- has these environment secrets: `POSTLINE_API` (the Worker URL, no trailing slash), `CF_ACCESS_CLIENT_ID`, `CF_ACCESS_CLIENT_SECRET` (the Access service token);
- has the Postline host on its network allowlist.

| File | Routine | Triggers |
| --- | --- | --- |
| `create.md` | postline-create | API (Run research), schedule Mon + Thu 08:00 Europe/Amsterdam |
| `rescore.md` | postline-rescore | API |
| `weekly.md` | postline-weekly | schedule Sat 09:00 Europe/Amsterdam, API (milestone 6) |
