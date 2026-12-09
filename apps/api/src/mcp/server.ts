import type { Context, Hono } from "hono";
import { z } from "zod";
import { APP_NAME } from "@postline/shared";
import type { AppEnv } from "../env";
import { requireActor } from "../auth/access";
import { TOOL_BY_NAME, toolList, ToolError, type ApiCall } from "./tools";

// A Model Context Protocol server on POST /mcp (Streamable HTTP, JSON responses,
// no streams). Stateless, so it fits a Worker with no Durable Objects: each
// request stands alone. Speaks the stateless 2026-07-28 revision (server/discover,
// version in _meta) and the older handshake (initialize) that most clients still use.
// Only agent tokens get in; tools call the app's own /api as that agent.

export const PROTOCOL_VERSIONS = ["2026-07-28", "2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"] as const;
const LATEST = PROTOCOL_VERSIONS[0];
const SERVER_INFO = { name: APP_NAME.toLowerCase(), title: APP_NAME, version: "1.0.0" };
const INSTRUCTIONS = `${APP_NAME} researches, drafts and scores social posts per project; the owner approves them in the app, then they go to the scheduler.
Start with get_today. Build or change a pipeline with get_pipeline_schema, validate_pipeline, save_pipeline, then start_run with count 1 to test it.
You can do everything the owner can except approve or schedule posts, set keys, connect the scheduler or turn on sending: those stay in the app. Ask the owner before archive_project or remove_account.`;

interface RpcRequest { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: Record<string, unknown> }

const rpcError = (id: RpcRequest["id"], code: number, message: string, data?: unknown) => ({ jsonrpc: "2.0" as const, id: id ?? null, error: { code, message, ...(data ? { data } : {}) } });
const rpcResult = (id: RpcRequest["id"], result: Record<string, unknown>) => ({
  jsonrpc: "2.0" as const,
  id: id ?? null,
  result: { resultType: "complete", ...result, _meta: { "io.modelcontextprotocol/serverInfo": SERVER_INFO, ...(result._meta as object | undefined) } },
});

const capabilities = { tools: { listChanged: false } };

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
      return rpcResult(msg.id, { prompts: [], ttlMs: 3_600_000, cacheScope: "private" });
    default:
      return rpcError(msg.id, -32601, `Method not found: ${msg.method}`);
  }
}

/** Mounts /mcp on the app. Tool calls re-enter the same app, so every rule of /api applies. */
export function mountMcp(app: Hono<AppEnv>) {
  app.get("/mcp", (c) => c.json(rpcError(null, -32000, "Use POST. This server sends no streams"), 405, { allow: "POST" }));
  app.delete("/mcp", (c) => c.body(null, 405, { allow: "POST" }));

  app.post("/mcp", requireActor("agent"), async (c) => {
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
