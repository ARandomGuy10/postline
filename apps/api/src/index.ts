import { Hono } from "hono";
import type { AppEnv, Env } from "./env";
import { api } from "./routes/api";
import { agent } from "./routes/agent";
import { views } from "./routes/views";
import { setup } from "./routes/setup";
import { oauth, oauthApi } from "./routes/oauth";
import { cron } from "./cron";
import { mountMcp } from "./mcp/server";
import { ApiError } from "./lib/errors";

const app = new Hono<AppEnv>();

app.get("/health", (c) => c.json({ ok: true }));
app.route("/api", views);
app.route("/api", api);
app.route("/api", setup);
app.route("/api", oauthApi);
app.route("/", oauth);
app.route("/agent", agent);
mountMcp(app);

app.notFound((c) => c.json({ error: { code: "not_found", message: "No such route" } }, 404));
app.onError((err, c) => {
  if (err instanceof ApiError) return c.json({ error: { code: err.code, message: err.message } }, err.status);
  console.error(JSON.stringify({ event: "unhandled_error", path: c.req.path, message: err.message }));
  return c.json({ error: { code: "internal", message: "Something went wrong" } }, 500);
});

export default {
  fetch: app.fetch,
  async scheduled(_event: ScheduledController, env: Env, ctx: ExecutionContext) {
    ctx.waitUntil(cron(env));
  },
} satisfies ExportedHandler<Env>;

export { app };
