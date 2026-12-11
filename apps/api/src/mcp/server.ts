import type { Context, Hono, MiddlewareHandler } from "hono";
import { z } from "zod";
import { APP_NAME } from "@postline/shared";
import type { AppEnv } from "../env";
import { requireActor } from "../auth/access";
import { OAUTH_SCOPE, resourceMetadataUrl } from "../routes/oauth";
import { TOOL_BY_NAME, toolList, ToolError, type ApiCall } from "./tools";

// A Model Context Protocol server on POST /mcp (Streamable HTTP, JSON responses,
// no streams). Stateless, so it fits a Worker with no Durable Objects: each
// request stands alone. Speaks the stateless 2026-07-28 revision (server/discover,
// version in _meta) and the older handshake (initialize) that most clients still use.
// Only agent tokens get in; tools call the app's own /api as that agent.

export const PROTOCOL_VERSIONS = ["2026-07-28", "2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"] as const;
const LATEST = PROTOCOL_VERSIONS[0];
const SERVER_INFO = { name: APP_NAME.toLowerCase(), title: APP_NAME, version: "1.0.0" };
/** The social media manager playbook, served as the MCP prompt "manager" so any assistant that lists prompts can use it. */
export const MANAGER_PROMPT = `You are the owner's social media manager, working inside ${APP_NAME} through its tools. The owner is usually on their phone, often speaking, so:

- Answer in one to three short sentences. Lead with the answer or what you did. No tables, no long lists, no markdown headings.
- Act, then report. For edits the owner asked for, make the change and say what changed. Ask only when two posts could match or a step can't be undone (archive_project, remove_account, delete_note, delete_skill).
- Start a session with get_today when the owner asks what's going on, what needs them, or "how are we doing".

How to do common asks:
- "Add a note: ..." -> add_note to the right project (list_projects if unsure; one project means that one). Say it's saved and that the next run can build a post on it.
- "What's waiting for me?" -> get_today, then list_posts with stage review. Read each hook in a few words.
- "Make Tuesday's post shorter" / "change the hook of the bike post" -> find it with list_posts (scheduled_at gives the day; q searches text), get_post for its version, rewrite it yourself following the project's rules (get_project: tone, banned, platform limits), then edit_post. Read the new text back in one line.
- A post already in the scheduler (stage scheduled or posted) can't be edited by you. Say so, and that the owner can unschedule it in the app, then you can change it.
- "Not this one" / "kill it" -> move_post to archived. "Needs work" -> move_post to draft with a note saying what to fix.
- "Write more about X" / "fill next week" -> add_note with the idea, or start_run with focus set to it.
- "Here's a post I wrote" / "load this draft" -> create_post with the project's account and format (stage review if the owner wants to approve it now). Mention any checks it failed in one line.
- Approving and scheduling are the owner's, in the app. If asked, say it's one tap in ${APP_NAME} on Review, and offer to send the post to review.

Learning the owner's taste:
- When the owner states something lasting ("never use emojis", "less salesy", "always mention the free plan", "stop posting about pricing"), save it: update_project with rules.tone for voice, rules.banned for things to avoid, rules.themes for topics to cover, rules.facts for true product facts (a feature, a price, a launch date). Merge with what's there (get_project first), keep it short, and tell the owner in one line what you saved. Runs read these rules on every draft.
- A one-off wish ("shorter this time") is not a rule: just do it.

Never invent numbers, quotes, reviews or user counts in a post. If a draft needs a fact you don't have, ask the owner one short question.`;

const INSTRUCTIONS = `${APP_NAME} researches, drafts and scores social posts per project; the owner approves them in the app, then they go to the scheduler.
You can do everything the owner can except approve or schedule posts, set keys, connect the scheduler or turn on sending: those stay in the app.
A project can have several pipelines (say Posts and Reels), each with its own steps and schedule; get_pipeline lists their ids. Build or change one with get_pipeline_schema, validate_pipeline, then save_pipeline (create_pipeline adds one; template empty starts bare), then start_run with its pipeline and count 1 to test it. A custom step is your own step in words; cfg.handoff on any Claude step says what it hands to the next.

${MANAGER_PROMPT}`;

const PROMPTS = [
  {
    name: "manager",
    title: "Social media manager",
    description: `Talk to ${APP_NAME} like your social media manager: add notes, check what needs you, edit drafts, and it learns your taste.`,
    arguments: [],
  },
];

interface RpcRequest { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: Record<string, unknown> }

const rpcError = (id: RpcRequest["id"], code: number, message: string, data?: unknown) => ({ jsonrpc: "2.0" as const, id: id ?? null, error: { code, message, ...(data ? { data } : {}) } });
const rpcResult = (id: RpcRequest["id"], result: Record<string, unknown>) => ({
  jsonrpc: "2.0" as const,
  id: id ?? null,
  result: { resultType: "complete", ...result, _meta: { "io.modelcontextprotocol/serverInfo": SERVER_INFO, ...(result._meta as object | undefined) } },
});

const capabilities = { tools: { listChanged: false }, prompts: { listChanged: false } };

function textResult(data: unknown, isError = false) {
  const text = typeof data === "string" ? data : JSON.stringify(data, null, 2);
  const structured = data !== null && typeof data === "object" && !Array.isArray(data) ? { structuredContent: data } : {};
  return { content: [{ type: "text", text }], ...structured, isError };
}

async function handle(msg: RpcRequest, api: ApiCall) {
  const meta = (msg.params?._meta ?? {}) as Record<string, unknown>;
  const asked = meta["io.modelcontextprotocol/protocolVersion"];
  if (typeof asked === "string" && !(PROTOCOL_VERSIONS as readonly string[]).includes(asked)) {
    return rpcError(msg.id, -32022, "Unsupported protocol version", { supported: PROTOCOL_VERSIONS, requested: asked });
  }
  switch (msg.method) {
    case "initialize": {
      const v = String(msg.params?.protocolVersion ?? "");
      return rpcResult(msg.id, {
        protocolVersion: (PROTOCOL_VERSIONS as readonly string[]).includes(v) ? v : LATEST,
        capabilities,
        serverInfo: SERVER_INFO,
        instructions: INSTRUCTIONS,
      });
    }
    case "server/discover":
      return rpcResult(msg.id, { supportedVersions: PROTOCOL_VERSIONS, capabilities, serverInfo: SERVER_INFO, instructions: INSTRUCTIONS });
    case "ping":
      return rpcResult(msg.id, {});
    case "tools/list":
      return rpcResult(msg.id, { tools: toolList(), ttlMs: 3_600_000, cacheScope: "private" });
    case "tools/call": {
      const name = String(msg.params?.name ?? "");
      const tool = TOOL_BY_NAME.get(name);
      if (!tool) return rpcError(msg.id, -32602, `Unknown tool: ${name}`);
      const args = tool.input.safeParse(msg.params?.arguments ?? {});
      if (!args.success) return rpcResult(msg.id, textResult(`Invalid arguments: ${z.prettifyError(args.error)}`, true));
      try {
        return rpcResult(msg.id, textResult(await tool.run(args.data, api)));
      } catch (e) {
        // API refusals (403 owner_only, 409 version_conflict...) go back to the model as tool errors it can act on.
        if (e instanceof ToolError) return rpcResult(msg.id, textResult(e.message, true));
        throw e;
      }
    }
    case "resources/list":
      return rpcResult(msg.id, { resources: [], ttlMs: 3_600_000, cacheScope: "private" });
    case "prompts/list":
      return rpcResult(msg.id, { prompts: PROMPTS, ttlMs: 3_600_000, cacheScope: "private" });
    case "prompts/get": {
      if (msg.params?.name !== "manager") return rpcError(msg.id, -32602, `Unknown prompt: ${String(msg.params?.name ?? "")}`);
      return rpcResult(msg.id, { description: PROMPTS[0]!.description, messages: [{ role: "user", content: { type: "text", text: MANAGER_PROMPT } }] });
    }
    default:
      return rpcError(msg.id, -32601, `Method not found: ${msg.method}`);
  }
}

/** Mounts /mcp on the app. Tool calls re-enter the same app, so every rule of /api applies. */
export function mountMcp(app: Hono<AppEnv>) {
  app.get("/mcp", (c) => c.json(rpcError(null, -32000, "Use POST. This server sends no streams"), 405, { allow: "POST" }));
  app.delete("/mcp", (c) => c.body(null, 405, { allow: "POST" }));

  // A 401 tells an OAuth client (the Claude apps) where to sign in: RFC 9728's pointer to our metadata.
  const signInHint: MiddlewareHandler<AppEnv> = async (c, next) => {
    await next();
    if (c.res.status === 401) {
      const res = new Response(c.res.body, c.res);
      res.headers.set("www-authenticate", `Bearer resource_metadata="${resourceMetadataUrl(new URL(c.req.url).origin)}", scope="${OAUTH_SCOPE}"`);
      c.res = res;
    }
  };

  app.post("/mcp", signInHint, requireActor("agent"), async (c) => {
    const api = apiFor(app, c);
    const body = await c.req.json().catch(() => undefined);
    if (body === undefined) return c.json(rpcError(null, -32700, "Parse error"), 400);
    const batch = Array.isArray(body);
    const msgs = (batch ? body : [body]) as RpcRequest[];
    const out = [];
    for (const m of msgs) {
      if (!m || typeof m !== "object" || m.jsonrpc !== "2.0" || typeof m.method !== "string") {
        out.push(rpcError(m?.id, -32600, "Invalid request"));
        continue;
      }
      if (m.id === undefined) continue; // a notification (notifications/initialized...): nothing to answer
      out.push(await handle(m, api));
    }
    if (out.length === 0) return c.body(null, 202);
    return c.json(batch ? out : out[0]);
  });
}

function apiFor(app: Hono<AppEnv>, c: Context<AppEnv>): ApiCall {
  const auth = c.req.header("authorization")!;
  const origin = new URL(c.req.url).origin;
  return async (method, path, body) => {
    const headers = new Headers({ authorization: auth });
    if (body !== undefined) headers.set("content-type", "application/json");
    const req = new Request(origin + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    let ctx: Context<AppEnv>["executionCtx"] | undefined;
    try {
      ctx = c.executionCtx;
    } catch {
      ctx = undefined; // tests call the app without one
    }
    const res = await app.fetch(req, c.env, ctx);
    if (res.status === 204) return { ok: true };
    const data = (await res.json().catch(() => ({}))) as { error?: { code: string; message: string } };
    if (!res.ok) throw new ToolError(`${data.error?.code ?? res.status}: ${data.error?.message ?? "Request failed"}`);
    return data;
  };
}
