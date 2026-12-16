import { Hono } from "hono";
import type { AppEnv, Env } from "./env";
import { api } from "./routes/api";
import { agent } from "./routes/agent";
import { views } from "./routes/views";
import { setup } from "./routes/setup";
import { oauth, oauthApi } from "./routes/oauth";
import { libraryApi } from "./routes/library";
import { chatApi } from "./routes/chat";
import { cron } from "./cron";
import { mountMcp } from "./mcp/server";
import { ApiError } from "./lib/errors";
import { serveMedia } from "./lib/media";

const app = new Hono<AppEnv>();

app.get("/health", (c) => c.json({ ok: true }));
// Media files, public by address so the scheduler can download them (the token
// in the path is the lock). Needs an Access Bypass for /media/*: docs/SETUP.md.
app.get("/media/:id/:token", (c) => {
  let ctx: ExecutionContext | undefined;
  try { ctx = c.executionCtx as ExecutionContext; } catch { ctx = undefined; }
  return serveMedia(c.env, c.req.raw, c.req.param("id"), c.req.param("token"), ctx);
});
app.route("/api", views);
app.route("/api", api);
app.route("/api", setup);
app.route("/api", oauthApi);
app.route("/api", libraryApi);
app.route("/api", chatApi);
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
