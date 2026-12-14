import { beforeAll, describe, expect, it } from "vitest";
import { env, exports } from "cloudflare:workers";
import { DEFAULT_PIPELINE } from "@postline/shared";
import { NWT, call, seedPost } from "./helpers";

let secret = "";
let tokenId = "";

const asAgent = (path: string, init: RequestInit = {}, token = secret) => {
  const headers = new Headers(init.headers);
  headers.set("authorization", `Bearer ${token}`);
  if (init.body) headers.set("content-type", "application/json");
  return exports.default.fetch(new Request(`https://postline.test${path}`, { ...init, headers }));
};

let nextId = 1;
async function rpc(method: string, params?: Record<string, unknown>, token = secret) {
  const res = await asAgent("/mcp", { method: "POST", body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method, params }) }, token);
  return { status: res.status, body: (await res.json().catch(() => null)) as { result?: Record<string, unknown>; error?: { code: number; message: string } } };
}
async function tool(name: string, args: Record<string, unknown> = {}) {
  const { body } = await rpc("tools/call", { name, arguments: args });
  const r = body.result as { isError: boolean; content: { text: string }[]; structuredContent?: Record<string, unknown> };
  return { isError: r.isError, text: r.content[0]!.text, data: r.structuredContent };
}

beforeAll(async () => {
  const res = await call("/api/agent-tokens", { method: "POST", body: JSON.stringify({ name: "Claude Code" }) });
  expect(res.status).toBe(201);
  const body = (await res.json()) as { secret: string; token: { id: string; hint: string } };
  secret = body.secret;
  tokenId = body.token.id;
  expect(secret).toMatch(/^plk_[\w-]{40,}$/);
  expect(body.token.hint).toBe(secret.slice(-4));
});

describe("agent tokens", () => {
  it("are listed without the secret, and stored only as a hash", async () => {
    const { tokens } = (await (await call("/api/agent-tokens")).json()) as { tokens: Record<string, unknown>[] };
    expect(tokens[0]).toMatchObject({ name: "Claude Code", revoked_at: null });
    expect(JSON.stringify(tokens)).not.toContain(secret);
    const row = await env.DB.prepare("SELECT token_hash FROM agent_tokens WHERE id = ?").bind(tokenId).first<{ token_hash: string }>();
    expect(row!.token_hash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("can't mint, list or revoke tokens", async () => {
    expect((await asAgent("/api/agent-tokens")).status).toBe(403);
    expect((await asAgent("/api/agent-tokens", { method: "POST", body: JSON.stringify({ name: "more" }) })).status).toBe(403);
  });

  it("works on /api as the agent, but not on the routines' /agent", async () => {
    expect(await (await asAgent("/api/me")).json()).toEqual({ actor: "agent", agent: "Claude Code" });
    expect((await asAgent("/agent/projects")).status).toBe(403);
  });

  it("and a routine can't use /mcp", async () => {
    const res = await exports.default.fetch(new Request("https://postline.test/mcp", { method: "POST", headers: { "x-dev-actor": "routine" }, body: "{}" }));
    expect(res.status).toBe(403);
  });

  it("is refused once revoked, and a wrong token never falls back to other logins", async () => {
    const made = (await (await call("/api/agent-tokens", { method: "POST", body: JSON.stringify({ name: "Throwaway" }) })).json()) as { secret: string; token: { id: string } };
    expect((await asAgent("/api/me", {}, made.secret)).status).toBe(200);
    expect((await call(`/api/agent-tokens/${made.token.id}`, { method: "DELETE" })).status).toBe(204);
    expect((await asAgent("/api/me", {}, made.secret)).status).toBe(401);
    const wrong = await exports.default.fetch(new Request("https://postline.test/api/me", { headers: { authorization: "Bearer plk_nope", "x-dev-actor": "me" } }));
    expect(wrong.status).toBe(401);
  });
});

describe("agents can't do what stays with the owner", () => {
  it("approving or scheduling a post", async () => {
    const id = await seedPost("review");
    for (const to of ["approved", "scheduled", "posted"]) {
      const res = await asAgent(`/api/posts/${id}/transition`, { method: "POST", body: JSON.stringify({ to, version: 1 }) });
      expect(res.status).toBe(403);
    }
  });

  it("turning on sending, the scheduler and keys", async () => {
    expect((await asAgent("/api/settings/auto-send", { method: "PUT", body: JSON.stringify({ on: true }) })).status).toBe(403);
    expect((await asAgent("/api/settings/scheduler", { method: "PUT", body: JSON.stringify({ provider: "buffer", apiKey: "x".repeat(20) }) })).status).toBe(403);
    expect((await asAgent("/api/settings/ai", { method: "PUT", body: JSON.stringify({ engine: "anthropic", apiKey: "x".repeat(20) }) })).status).toBe(403);
    expect((await asAgent("/api/settings/keys/ai", { method: "DELETE" })).status).toBe(403);
  });
});

describe("/mcp", () => {
  it("needs an agent token", async () => {
    const res = await exports.default.fetch(new Request("https://postline.test/mcp", { method: "POST", body: "{}" }));
    expect(res.status).toBe(401);
  });

  it("does the handshake, old and new", async () => {
    const init = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1" } });
    expect(init.body.result).toMatchObject({ protocolVersion: "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "postline" } });
    const discover = await rpc("server/discover");
    expect((discover.body.result as { supportedVersions: string[] }).supportedVersions).toContain("2026-07-28");
    const bad = await rpc("tools/list", { _meta: { "io.modelcontextprotocol/protocolVersion": "1999-01-01" } });
    expect(bad.body.error?.code).toBe(-32022);
    const note = await asAgent("/mcp", { method: "POST", body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) });
    expect(note.status).toBe(202);
    expect((await asAgent("/mcp")).status).toBe(405);
  });

  it("lists tools with schemas, and none approves", async () => {
    const { body } = await rpc("tools/list");
    const tools = (body.result as { tools: { name: string; inputSchema: { type: string }; annotations: { readOnlyHint: boolean } }[] }).tools;
    const names = tools.map((t) => t.name);
    expect(names).toEqual(expect.arrayContaining(["get_today", "save_pipeline", "start_run", "move_post", "update_project"]));
    expect(names.some((n) => /approve|schedule_post|token/.test(n))).toBe(false);
    for (const t of tools) expect(t.inputSchema.type).toBe("object");
    expect(tools.find((t) => t.name === "get_today")!.annotations.readOnlyHint).toBe(true);
  });

  it("reads projects and the overview", async () => {
    const projects = await tool("list_projects");
    expect(projects.isError).toBe(false);
    expect((projects.data!.projects as { slug: string }[]).map((p) => p.slug)).toContain("nwt");
    expect((await tool("get_today", { project: "nwt" })).isError).toBe(false);
  });

  it("builds a pipeline: check, save, read back", async () => {
    const broken = await tool("validate_pipeline", { pipeline: { steps: [] } });
    expect(broken.data).toMatchObject({ ok: false });
    const ok = await tool("validate_pipeline", { pipeline: DEFAULT_PIPELINE, project: "nwt" });
    expect(ok.data).toMatchObject({ ok: true, problems: [] });
    const saved = await tool("save_pipeline", { project: "nwt", pipeline: { ...DEFAULT_PIPELINE, keepDays: 5 } });
    expect(saved.isError).toBe(false);
    const read = await tool("get_pipeline", { project: "nwt" });
    expect((read.data!.pipeline as { keepDays: number }).keepDays).toBe(5);
  });

  it("lists pipeline history with who saved it, and restores a version", async () => {
    await tool("save_pipeline", { project: "nwt", pipeline: { ...DEFAULT_PIPELINE, keepDays: 3 } });
    const list = await tool("list_pipeline_versions", { project: "nwt", pipeline: "main" });
    const versions = list.data!.versions as { id: string; savedBy: string | null; current: boolean; changes: string[]; pipeline?: unknown }[];
    expect(versions[0]).toMatchObject({ savedBy: "agent:Claude Code", current: true, changes: ["Keeps 3 days lined up"] });
    expect(versions[1]!.pipeline).toBeUndefined();
    const back = await tool("restore_pipeline_version", { project: "nwt", pipeline: "main", version: versions[1]!.id });
    expect(back.isError).toBe(false);
    expect((back.data!.pipeline as { keepDays: number }).keepDays).toBe(5);
  });

  it("merges project settings instead of replacing them", async () => {
    const res = await tool("update_project", { project: NWT, rules: { themes: ["savings", "net worth"] } });
    expect(res.isError).toBe(false);
    const rules = (res.data!.project as { rules: { themes: string[]; persona: { name: string } } }).rules;
    expect(rules.themes).toEqual(["savings", "net worth"]);
    expect(rules.persona.name).toBe("Emma");
  });

  it("rejects a post and records which agent did it", async () => {
    const id = await seedPost("review");
    const res = await tool("move_post", { postId: id, version: 1, to: "archived" });
    expect(res.isError).toBe(false);
    const ev = await env.DB.prepare("SELECT actor, via FROM post_events WHERE post_id = ?").bind(id).first<{ actor: string; via: string }>();
    expect(ev).toEqual({ actor: "me", via: "agent:Claude Code" });
  });

  it("requests changes: back to draft with the note, which the next run sees", async () => {
    const id = await seedPost("review");
    const res = await tool("request_changes", { postId: id, version: 1, note: "Lead with the number" });
    expect(res.isError).toBe(false);
    const row = await env.DB.prepare("SELECT stage, review_note FROM posts WHERE id = ?").bind(id).first<{ stage: string; review_note: string }>();
    expect(row).toEqual({ stage: "draft", review_note: "Lead with the number" });
    expect((await tool("request_changes", { postId: id, version: 2, note: "" })).isError).toBe(true);
  });

  it("turns refusals and bad input into tool errors the model can read", async () => {
    const id = await seedPost("review");
    const approve = await tool("move_post", { postId: id, version: 1, to: "approved" });
    expect(approve.isError).toBe(true);
    const stale = await tool("move_post", { postId: id, version: 9, to: "archived" });
    expect(stale.isError).toBe(true);
    expect(stale.text).toContain("version_conflict");
    const { body } = await rpc("tools/call", { name: "nope", arguments: {} });
    expect(body.error?.code).toBe(-32602);
  });

  it("reads and searches the library", async () => {
    const overview = await tool("get_library");
    expect(overview.isError).toBe(false);
    expect(overview.data).toMatchObject({ counts: expect.objectContaining({ total: expect.any(Number) }), runner: expect.any(Object) });
    const found = await tool("search_library", { q: "sunset", kind: "video" });
    expect(found.isError).toBe(false);
    expect(found.data).toMatchObject({ items: expect.any(Array), total: expect.any(Number) });
    expect((await tool("get_library_item", { itemId: "nope" })).isError).toBe(true);
  });
});
