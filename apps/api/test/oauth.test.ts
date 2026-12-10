import { describe, expect, it } from "vitest";
import { env, exports } from "cloudflare:workers";
import { cron } from "../src/cron";
import { redirectMatches } from "../src/routes/oauth";
import { call } from "./helpers";

const BASE = "https://postline.test";
const CALLBACK = "https://claude.ai/api/mcp/auth_callback";
const fetchApp = (path: string, init: RequestInit = {}) => exports.default.fetch(new Request(BASE + path, { redirect: "manual", ...init }));

async function s256(v: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v));
  return btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function register(redirect_uris = [CALLBACK], client_name = "Claude") {
  const res = await fetchApp("/oauth/register", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ redirect_uris, client_name, token_endpoint_auth_method: "none" }) });
  return { status: res.status, body: (await res.json()) as { client_id: string; error?: string } };
}

const VERIFIER = "a-very-long-pkce-verifier-that-is-at-least-43-characters-long";

async function authorize(clientId: string, extra: Record<string, string> = {}) {
  const q = new URLSearchParams({ response_type: "code", client_id: clientId, redirect_uri: CALLBACK, state: "xyz", code_challenge: await s256(VERIFIER), code_challenge_method: "S256", resource: `${BASE}/mcp`, ...extra });
  return fetchApp(`/oauth/authorize?${q}`);
}

const token = (form: Record<string, string>) =>
  fetchApp("/oauth/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(form).toString() });

/** Registers, authorizes, has the owner click Allow and swaps the code. */
async function connect(name = "Claude") {
  const { body: client } = await register([CALLBACK], name);
  const id = (await authorize(client.client_id)).headers.get("location")!.split("/connect/")[1]!;
  const { redirect } = (await (await call(`/api/oauth/requests/${id}/approve`, { method: "POST" })).json()) as { redirect: string };
  const code = new URL(redirect).searchParams.get("code")!;
  const res = await token({ grant_type: "authorization_code", code, code_verifier: VERIFIER, client_id: client.client_id, redirect_uri: CALLBACK });
  return { clientId: client.client_id, code, tokens: (await res.json()) as { access_token: string; refresh_token: string; expires_in: number } };
}

const mcp = (accessToken?: string) =>
  fetchApp("/mcp", {
    method: "POST",
    headers: { "content-type": "application/json", ...(accessToken ? { authorization: `Bearer ${accessToken}` } : {}) },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "list_projects", arguments: {} } }),
  });

describe("discovery", () => {
  it("answers /mcp without a token with 401 and a pointer to the metadata", async () => {
    const res = await mcp();
    expect(res.status).toBe(401);
    expect(res.headers.get("www-authenticate")).toBe(`Bearer resource_metadata="${BASE}/.well-known/oauth-protected-resource/mcp", scope="postline"`);
  });

  it("serves protected resource and authorization server metadata", async () => {
    const pr = (await (await fetchApp("/.well-known/oauth-protected-resource/mcp")).json()) as Record<string, unknown>;
    expect(pr).toMatchObject({ resource: `${BASE}/mcp`, authorization_servers: [BASE] });
    const as = (await (await fetchApp("/.well-known/oauth-authorization-server")).json()) as Record<string, unknown>;
    expect(as).toMatchObject({
      issuer: BASE,
      registration_endpoint: `${BASE}/oauth/register`,
      code_challenge_methods_supported: ["S256"],
      token_endpoint_auth_methods_supported: ["none"],
    });
  });
});

describe("registration", () => {
  it("accepts https and loopback redirects, refuses others", async () => {
    expect((await register([CALLBACK])).status).toBe(201);
    expect((await register(["http://localhost/callback"])).status).toBe(201);
    expect((await register(["http://evil.example/cb"])).body.error).toBe("invalid_redirect_uri");
    expect((await register(["javascript:alert(1)"])).status).toBe(400);
  });

  it("matches loopback redirects on any port, others exactly", () => {
    expect(redirectMatches(["http://localhost/callback"], "http://localhost:3118/callback")).toBe(true);
    expect(redirectMatches(["http://127.0.0.1/callback"], "http://127.0.0.1:50000/callback")).toBe(true);
    expect(redirectMatches(["http://localhost/callback"], "http://localhost:3118/other")).toBe(false);
    expect(redirectMatches([CALLBACK], `${CALLBACK}/x`)).toBe(false);
  });
});

describe("authorize", () => {
  it("never redirects to an address the app didn't register", async () => {
    const { body } = await register();
    const res = await authorize(body.client_id, { redirect_uri: "https://evil.example/cb" });
    expect(res.status).toBe(400);
    expect((await authorize("plc_nope")).status).toBe(400);
  });

  it("sends protocol errors back to the app", async () => {
    const { body } = await register();
    const res = await authorize(body.client_id, { code_challenge_method: "plain" });
    const loc = new URL(res.headers.get("location")!);
    expect(loc.origin + loc.pathname).toBe(CALLBACK);
    expect(loc.searchParams.get("error")).toBe("invalid_request");
    expect(loc.searchParams.get("state")).toBe("xyz");
  });

  it("shows the owner an Allow screen, which agents and runs can't answer", async () => {
    const { body } = await register([CALLBACK], "Claude");
    const res = await authorize(body.client_id);
    expect(res.status).toBe(302);
    const id = res.headers.get("location")!.split("/connect/")[1]!;
    const view = (await (await call(`/api/oauth/requests/${id}`)).json()) as { request: Record<string, unknown> };
    expect(view.request).toMatchObject({ app: "Claude", redirectHost: "claude.ai", local: false });
    expect((await call(`/api/oauth/requests/${id}/approve`, { method: "POST", actor: "routine" })).status).toBe(403);
    expect((await call(`/api/oauth/requests/${id}/approve`, { method: "POST", actor: null })).status).toBe(401);
  });

  it("deny sends access_denied back", async () => {
    const { body } = await register();
    const id = (await authorize(body.client_id)).headers.get("location")!.split("/connect/")[1]!;
    const { redirect } = (await (await call(`/api/oauth/requests/${id}/deny`, { method: "POST" })).json()) as { redirect: string };
    expect(new URL(redirect).searchParams.get("error")).toBe("access_denied");
    expect((await call(`/api/oauth/requests/${id}/approve`, { method: "POST" })).status).toBe(404);
  });
});

describe("tokens", () => {
  it("swaps an approved code for a token that drives /mcp as an agent", async () => {
    const { tokens } = await connect("Claude");
    expect(tokens.access_token).toMatch(/^plk_/);
    expect(tokens.expires_in).toBe(3600);
    const res = await mcp(tokens.access_token);
    expect(res.status).toBe(200);
    expect(await (await fetchApp("/api/me", { headers: { authorization: `Bearer ${tokens.access_token}` } })).json()).toEqual({ actor: "agent", agent: "Claude" });
    // Still an agent: approving is refused.
    expect((await fetchApp("/api/agent-tokens", { headers: { authorization: `Bearer ${tokens.access_token}` } })).status).toBe(403);
  });

  it("refuses a reused code, a wrong verifier and another client's code", async () => {
    const { clientId, code } = await connect();
    expect((await (await token({ grant_type: "authorization_code", code, code_verifier: VERIFIER, client_id: clientId })).json()) as object).toMatchObject({ error: "invalid_grant" });

    const { body: c2 } = await register();
    const id = (await authorize(c2.client_id)).headers.get("location")!.split("/connect/")[1]!;
    const { redirect } = (await (await call(`/api/oauth/requests/${id}/approve`, { method: "POST" })).json()) as { redirect: string };
    const code2 = new URL(redirect).searchParams.get("code")!;
    expect((await token({ grant_type: "authorization_code", code: code2, code_verifier: "wrong".repeat(10), client_id: c2.client_id })).status).toBe(400);
  });

  it("rotates refresh tokens; the old one stops working", async () => {
    const { clientId, tokens } = await connect();
    const res = await token({ grant_type: "refresh_token", refresh_token: tokens.refresh_token, client_id: clientId });
    const next = (await res.json()) as { access_token: string; refresh_token: string };
    expect(res.status).toBe(200);
    expect(next.refresh_token).not.toBe(tokens.refresh_token);
    expect((await mcp(tokens.access_token)).status).toBe(401);
    expect((await mcp(next.access_token)).status).toBe(200);
    expect((await (await token({ grant_type: "refresh_token", refresh_token: tokens.refresh_token, client_id: clientId })).json()) as object).toMatchObject({ error: "invalid_grant" });
  });

  it("shows as a connected app in Settings > Agents, and revoking it locks it out", async () => {
    const { clientId, tokens } = await connect("Claude phone");
    const list = (await (await call("/api/agent-tokens")).json()) as { tokens: { id: string; name: string; client_id: string | null }[] };
    const row = list.tokens.find((t) => t.client_id === clientId)!;
    expect(row.name).toBe("Claude phone");
    expect((await call(`/api/agent-tokens/${row.id}`, { method: "DELETE" })).status).toBe(204);
    expect((await mcp(tokens.access_token)).status).toBe(401);
    expect((await token({ grant_type: "refresh_token", refresh_token: tokens.refresh_token, client_id: clientId })).status).toBe(400);
  });

  it("expires access tokens", async () => {
    const { tokens } = await connect();
    await env.DB.prepare("UPDATE agent_tokens SET expires_at = ? WHERE expires_at IS NOT NULL").bind(new Date(Date.now() - 1000).toISOString()).run();
    expect((await mcp(tokens.access_token)).status).toBe(401);
  });
});

describe("manager prompt", () => {
  it("is listed and served over MCP", async () => {
    const { tokens } = await connect();
    const rpc = async (method: string, params?: object) =>
      (await (await fetchApp("/mcp", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${tokens.access_token}` }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }) })).json()) as { result: Record<string, unknown> };
    const list = await rpc("prompts/list");
    expect((list.result.prompts as { name: string }[]).map((p) => p.name)).toEqual(["manager"]);
    const got = await rpc("prompts/get", { name: "manager" });
    expect(JSON.stringify(got.result.messages)).toContain("social media manager");
    const init = await rpc("initialize", { protocolVersion: "2025-11-25" });
    expect(String(init.result.instructions)).toContain("update_project");
  });
});

describe("cleanup", () => {
  it("drops expired requests and clients that never connected", async () => {
    await register([CALLBACK], "Stale");
    await cron(env, new Date(Date.now() + 2 * 86_400_000));
    const left = await env.DB.prepare("SELECT COUNT(*) AS n FROM oauth_clients WHERE name = 'Stale'").first<{ n: number }>();
    expect(left!.n).toBe(0);
  });
});
