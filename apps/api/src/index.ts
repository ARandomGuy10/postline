import { Hono } from "hono";
import type { AppEnv, Env } from "./env";
import { api } from "./routes/api";
import { ApiError } from "./lib/errors";

const app = new Hono<AppEnv>();

app.get("/health", (c) => c.json({ ok: true }));
app.route("/api", api);
// /agent (routines) arrives in milestone 3.

app.notFound((c) => c.json({ error: { code: "not_found", message: "No such route" } }, 404));
app.onError((err, c) => {
  if (err instanceof ApiError) return c.json({ error: { code: err.code, message: err.message } }, err.status);
  console.error(JSON.stringify({ event: "unhandled_error", path: c.req.path, message: err.message }));
  return c.json({ error: { code: "internal", message: "Something went wrong" } }, 500);
});

export default {
  fetch: app.fetch,
  // Hourly cron: Buffer sync and top-up arrive in milestone 5.
  async scheduled(_event: ScheduledController, _env: Env, _ctx: ExecutionContext) {},
} satisfies ExportedHandler<Env>;

export { app };
