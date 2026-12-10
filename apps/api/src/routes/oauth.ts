import { Hono, type Context } from "hono";
import { z } from "zod";
import { APP_NAME } from "@postline/shared";
import type { AppEnv } from "../env";
import { AGENT_TOKEN_PREFIX, requireActor } from "../auth/access";
import {
  MAX_CLIENTS,
  approveRequest,
  countClients,
  createAppToken,
  createClient,
  createRequest,
  denyRequest,
  getClient,
  pendingRequest,
  redeemCode,
  rotateAppToken,
  type OAuthClientRow,
} from "../db/oauth";
import { ApiError } from "../lib/errors";
import { plainText } from "../lib/text";

// "Sign in with OAuth" for the MCP server (OAuth 2.1 + PKCE, RFC 7591 dynamic
// client registration, RFC 8414 / RFC 9728 discovery), so the Claude apps add
// Postline as a connector with one URL and an Allow click. It's Spring
// Authorization Server's job, done by hand in ~200 lines because a Worker has
// no Spring.
//
// Who reaches what, with Cloudflare Access in front:
// - /.well-known/*, /oauth/register, /oauth/token, /mcp: Access Bypass. Claude's
//   servers call them, with no browser login. They hand out nothing without a
//   code the owner approved, or a token.
// - /oauth/authorize and the /connect/:id screen: stay behind Access, so only
//   the owner, logged in, sees the Allow screen. Allow is an owner-only /api call.
//
// A connected app gets an ordinary agent token (actor `agent`, same limits,
// listed and revoked in Settings > Agents) that expires after an hour and is
// renewed with a rotating refresh token.

export const OAUTH_SCOPE = "postline";
const ACCESS_TTL_S = 3600;

const origin = (c: Context<AppEnv>) => new URL(c.req.url).origin;
export const resourceUrl = (o: string) => `${o}/mcp`;
export const resourceMetadataUrl = (o: string) => `${o}/.well-known/oauth-protected-resource/mcp`;

function randomToken(prefix: string): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return prefix + btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function s256(verifier: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  return btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

const LOOPBACK = new Set(["localhost", "127.0.0.1", "[::1]"]);

/** https anywhere, or http on this machine (Claude Code's loopback redirect). No fragments. */
export function redirectAllowed(uri: string): boolean {
  try {
    const u = new URL(uri);
    if (u.hash) return false;
    return u.protocol === "https:" || (u.protocol === "http:" && LOOPBACK.has(u.hostname));
  } catch {
    return false;
  }
}

/** Exact match, except loopback ports, which change every session (RFC 8252 7.3). */
export function redirectMatches(registered: string[], uri: string): boolean {
  if (registered.includes(uri)) return true;
  let u: URL;
  try {
    u = new URL(uri);
  } catch {
    return false;
  }
  if (u.protocol !== "http:" || !LOOPBACK.has(u.hostname)) return false;
  return registered.some((r) => {
    const v = new URL(r);
    return v.protocol === "http:" && v.hostname === u.hostname && v.pathname === u.pathname && v.search === u.search;
  });
}

const withParams = (uri: string, params: Record<string, string | null | undefined>) => {
  const u = new URL(uri);
  for (const [k, v] of Object.entries(params)) if (v) u.searchParams.set(k, v);
  return u.toString();
};

/** Discovery, registration, authorize and token: mounted at the root. */
export const oauth = new Hono<AppEnv>();

const protectedResource = (c: Context<AppEnv>) =>
  c.json({
    resource: resourceUrl(origin(c)),
    authorization_servers: [origin(c)],
    scopes_supported: [OAUTH_SCOPE],
    bearer_methods_supported: ["header"],
    resource_name: APP_NAME,
  });
oauth.get("/.well-known/oauth-protected-resource", protectedResource);
oauth.get("/.well-known/oauth-protected-resource/mcp", protectedResource);

oauth.get("/.well-known/oauth-authorization-server", (c) => {
  const o = origin(c);
  return c.json({
    issuer: o,
    authorization_endpoint: `${o}/oauth/authorize`,
    token_endpoint: `${o}/oauth/token`,
    registration_endpoint: `${o}/oauth/register`,
    response_types_supported: ["code"],
    grant_types_supported: ["authorization_code", "refresh_token"],
    code_challenge_methods_supported: ["S256"],
    token_endpoint_auth_methods_supported: ["none"],
    scopes_supported: [OAUTH_SCOPE, "offline_access"],
  });
});

const oauthError = (c: Context<AppEnv>, status: 400 | 401 | 429, error: string, description: string) =>
  c.json({ error, error_description: description }, status, { "cache-control": "no-store" });

const registration = z.object({
  redirect_uris: z.array(z.string().max(500)).min(1).max(10),
  client_name: plainText(60).optional(),
  token_endpoint_auth_method: z.string().optional(),
});

oauth.post("/oauth/register", async (c) => {
  const r = registration.safeParse(await c.req.json().catch(() => null));
  if (!r.success) return oauthError(c, 400, "invalid_client_metadata", z.prettifyError(r.error));
  if (r.data.token_endpoint_auth_method && r.data.token_endpoint_auth_method !== "none") {
    return oauthError(c, 400, "invalid_client_metadata", "Only public clients (token_endpoint_auth_method none) are supported");
  }
  const bad = r.data.redirect_uris.find((u) => !redirectAllowed(u));
  if (bad) return oauthError(c, 400, "invalid_redirect_uri", `Use https, or http on localhost: ${bad}`);
  if ((await countClients(c.env.DB)) >= MAX_CLIENTS) return oauthError(c, 429, "temporarily_unavailable", "Too many registered apps. Try again tomorrow");
  const client = await createClient(c.env.DB, r.data.client_name || "An app", r.data.redirect_uris);
  return c.json(
    {
      client_id: client.id,
      client_id_issued_at: Math.floor(Date.parse(client.created_at) / 1000),
      client_name: client.name,
      redirect_uris: r.data.redirect_uris,
      token_endpoint_auth_method: "none",
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
    },
    201,
  );
});

/** Shown instead of redirecting when we can't trust the redirect_uri: never send a code or an error to an unchecked address. */
const badAuthorize = (c: Context<AppEnv>, message: string) => c.json({ error: { code: "invalid_request", message } }, 400);

oauth.get("/oauth/authorize", async (c) => {
  const q = c.req.query();
  const client = q.client_id ? await getClient(c.env.DB, q.client_id) : null;
  if (!client) return badAuthorize(c, "Unknown app. Remove the connector and add it again");
  const registered = JSON.parse(client.redirect_uris) as string[];
  const redirect = q.redirect_uri ?? (registered.length === 1 ? registered[0] : undefined);
  if (!redirect || !redirectMatches(registered, redirect)) return badAuthorize(c, "That redirect address isn't registered for this app");

  // From here, errors go back to the app, as the spec asks.
  const fail = (error: string, description: string) => c.redirect(withParams(redirect, { error, error_description: description, state: q.state }), 302);
  if (q.response_type !== "code") return fail("unsupported_response_type", "Only response_type=code");
  if (!q.code_challenge || q.code_challenge_method !== "S256") return fail("invalid_request", "PKCE with S256 is required");
  if (q.resource && q.resource !== resourceUrl(origin(c))) return fail("invalid_target", "Unknown resource");

  const id = await createRequest(c.env.DB, {
    client_id: client.id,
    redirect_uri: redirect,
    state: q.state?.slice(0, 500) ?? null,
    code_challenge: q.code_challenge.slice(0, 200),
    scope: q.scope?.slice(0, 200) ?? null,
    resource: q.resource ?? null,
  });
  // The Allow screen is part of the web app, behind the owner's login.
  return c.redirect(`/connect/${id}`, 302);
});

oauth.post("/oauth/token", async (c) => {
  const form = await c.req.parseBody().catch(() => ({}) as Record<string, unknown>);
  const f = (k: string) => (typeof form[k] === "string" ? (form[k] as string) : undefined);
  const clientId = f("client_id");
  const client = clientId ? await getClient(c.env.DB, clientId) : null;
  if (!client) return oauthError(c, 401, "invalid_client", "Unknown client_id");
  const expiresAt = new Date(Date.now() + ACCESS_TTL_S * 1000);
  const access = randomToken(AGENT_TOKEN_PREFIX);
  const refresh = randomToken("plr_");
  const issued = () =>
    c.json(
      { access_token: access, token_type: "Bearer", expires_in: ACCESS_TTL_S, refresh_token: refresh, scope: OAUTH_SCOPE },
      200,
      { "cache-control": "no-store", pragma: "no-cache" },
    );

  switch (f("grant_type")) {
    case "authorization_code": {
      const code = f("code");
      const verifier = f("code_verifier");
      if (!code || !verifier) return oauthError(c, 400, "invalid_request", "code and code_verifier are required");
      const req = await redeemCode(c.env.DB, code);
      // One generic answer for every way a code can be wrong, so it can't be probed.
      if (!req || req.client_id !== client.id || (f("redirect_uri") ?? req.redirect_uri) !== req.redirect_uri || (await s256(verifier)) !== req.code_challenge) {
        return oauthError(c, 400, "invalid_grant", "The code is wrong, expired or already used");
      }
      if (f("resource") && f("resource") !== resourceUrl(origin(c))) return oauthError(c, 400, "invalid_target", "Unknown resource");
      await createAppToken(c.env.DB, req.workspace_id, client.id, appName(client), access, refresh, expiresAt);
      return issued();
    }
    case "refresh_token": {
      const old = f("refresh_token");
      if (!old || !(await rotateAppToken(c.env.DB, client.id, old, access, refresh, expiresAt))) {
        return oauthError(c, 400, "invalid_grant", "The refresh token is wrong or was revoked. Connect again");
      }
      return issued();
    }
    default:
      return oauthError(c, 400, "unsupported_grant_type", "Use authorization_code or refresh_token");
  }
});

/** The name the connection gets in Settings > Agents and in post history (via = agent:<name>). */
const appName = (client: OAuthClientRow) => client.name.slice(0, 40);

/** The Allow screen's calls: the owner, signed in, only. Mounted under /api. */
export const oauthApi = new Hono<AppEnv>();
// Path-scoped on purpose: a "*" here would run for every /api route and lock out agents.
oauthApi.use("/oauth/*", requireActor("me"));

oauthApi.get("/oauth/requests/:id", async (c) => {
  const r = await pendingRequest(c.env.DB, c.req.param("id"));
  if (!r) throw new ApiError(404, "not_found", "This request expired or was already answered. Start again from the app you're connecting");
  const u = new URL(r.redirect_uri);
  return c.json({ request: { id: r.id, app: r.client_name, redirectHost: u.host, local: u.protocol === "http:", expiresAt: r.expires_at } });
});

oauthApi.post("/oauth/requests/:id/approve", async (c) => {
  const r = await pendingRequest(c.env.DB, c.req.param("id"));
  if (!r) throw new ApiError(404, "not_found", "This request expired or was already answered. Start again from the app you're connecting");
  const code = randomToken("plo_");
  if (!(await approveRequest(c.env.DB, c.get("workspaceId"), r.id, code))) throw new ApiError(409, "conflict", "Already answered");
  return c.json({ redirect: withParams(r.redirect_uri, { code, state: r.state, iss: origin(c) }) });
});

oauthApi.post("/oauth/requests/:id/deny", async (c) => {
  const r = await pendingRequest(c.env.DB, c.req.param("id"));
  if (!r || !(await denyRequest(c.env.DB, r.id))) throw new ApiError(404, "not_found", "This request expired or was already answered");
  return c.json({ redirect: withParams(r.redirect_uri, { error: "access_denied", error_description: "The owner said no", state: r.state }) });
});
