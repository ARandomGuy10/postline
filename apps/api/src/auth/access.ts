import { createRemoteJWKSet, jwtVerify, type JWTPayload } from "jose";
import type { MiddlewareHandler } from "hono";
import { DEFAULT_WORKSPACE, type AgentCaller, type AppEnv, type Env, type RequestActor } from "../env";
import { agentTokenFor, touchAgentToken } from "../db/agent-tokens";
import { ApiError } from "../lib/errors";

// Cloudflare Access sits in front of the Worker and only lets through
// (a) Surya after login and (b) routines presenting the service token.
// We still verify Access's signed JWT here, so a request that somehow
// skips Access (a misconfigured route, workers.dev) gets nothing.
// The actor comes only from the verified token, never from the request body.
//
// Agent tokens (Settings > Agents) are the one exception to Access: the owner's
// own agents send `Authorization: Bearer plk_...`, which the Worker checks
// against the hash in D1. /mcp needs an Access Bypass policy for that to reach
// the Worker; see docs/MCP.md.

let jwks: { domain: string; set: ReturnType<typeof createRemoteJWKSet> } | undefined;

function keySet(teamDomain: string) {
  if (jwks?.domain !== teamDomain) {
    jwks = { domain: teamDomain, set: createRemoteJWKSet(new URL(`${teamDomain}/cdn-cgi/access/certs`)) };
  }
  return jwks.set;
}

interface AccessClaims extends JWTPayload {
  email?: string;
  common_name?: string; // set for service-token requests: the token's client id
}

export function actorFromClaims(claims: AccessClaims, env: Pick<Env, "OWNER_EMAIL" | "ROUTINE_ACCESS_CLIENT_ID">): RequestActor | null {
  if (claims.email) {
    if (!env.OWNER_EMAIL) return null; // fail closed when not configured
    return claims.email.toLowerCase() === env.OWNER_EMAIL.toLowerCase() ? "me" : null;
  }
  if (claims.common_name) {
    if (!env.ROUTINE_ACCESS_CLIENT_ID) return null;
    return claims.common_name === env.ROUTINE_ACCESS_CLIENT_ID ? "routine" : null;
  }
  return null;
}

export const AGENT_TOKEN_PREFIX = "plk_";

interface Caller { actor: RequestActor; workspaceId?: string; agent?: AgentCaller }

async function agentFrom(req: Request, env: Env): Promise<Caller | null | undefined> {
  const auth = req.headers.get("authorization");
  if (!auth?.startsWith(`Bearer ${AGENT_TOKEN_PREFIX}`)) return undefined; // no agent token: try the other ways
  const row = await agentTokenFor(env.DB, auth.slice("Bearer ".length).trim());
  if (!row) return null; // presented a token, but it's wrong or revoked: fail closed
  await touchAgentToken(env.DB, row.id);
  return { actor: "agent", workspaceId: row.workspace_id, agent: { id: row.id, name: row.name, ...(row.chat_job_id ? { chatJobId: row.chat_job_id } : {}) } };
}

async function resolveCaller(req: Request, env: Env): Promise<Caller | null> {
  const agent = await agentFrom(req, env);
  if (agent !== undefined) return agent;
  const actor = await resolveActor(req, env);
  return actor ? { actor } : null;
}

async function resolveActor(req: Request, env: Env): Promise<RequestActor | null> {
  if (env.ENVIRONMENT === "development" && env.DEV_AUTH === "1") {
    const dev = req.headers.get("x-dev-actor");
    return dev === "me" || dev === "routine" ? dev : null;
  }
  const token = req.headers.get("cf-access-jwt-assertion");
  if (!token || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) return null;
  try {
    const { payload } = await jwtVerify<AccessClaims>(token, keySet(env.ACCESS_TEAM_DOMAIN), {
      issuer: env.ACCESS_TEAM_DOMAIN,
      audience: env.ACCESS_AUD,
    });
    return actorFromClaims(payload, env);
  } catch {
    return null;
  }
}

/**
 * Which workspace a verified caller works in. Self-hosted: always the single
 * workspace. Hosted SaaS replaces this with a lookup from the signed-in user.
 */
export function workspaceFor(_actor: RequestActor): string {
  return DEFAULT_WORKSPACE;
}

/** Only lets the given actors through and stores the actor (and agent token) on the context. */
export function requireActor(...allowed: RequestActor[]): MiddlewareHandler<AppEnv> {
  return async (c, next) => {
    // Sub-apps mounted on /api each run their own "*" middleware; resolve the caller once.
    const known = c.get("actor");
    const caller: Caller | null = known ? { actor: known, workspaceId: c.get("workspaceId"), agent: c.get("agent") } : await resolveCaller(c.req.raw, c.env);
    if (!caller) throw new ApiError(401, "unauthenticated", "Sign in through Cloudflare Access");
    if (!allowed.includes(caller.actor)) throw new ApiError(403, "forbidden", `This route is for ${allowed.join(" or ")} only`);
    c.set("actor", caller.actor);
    c.set("workspaceId", caller.workspaceId ?? workspaceFor(caller.actor));
    if (caller.agent) c.set("agent", caller.agent);
    await next();
  };
}

/** For things an agent token must never do (approve-adjacent settings, keys, minting tokens): owner in the browser only. */
export const ownerOnly: MiddlewareHandler<AppEnv> = async (c, next) => {
  if (c.get("actor") !== "me") throw new ApiError(403, "owner_only", "Only you can do this, in the app");
  await next();
};
