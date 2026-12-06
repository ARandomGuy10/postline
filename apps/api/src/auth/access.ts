import { createRemoteJWKSet, jwtVerify, type JWTPayload } from "jose";
import type { MiddlewareHandler } from "hono";
import { DEFAULT_WORKSPACE, type AppEnv, type Env, type RequestActor } from "../env";
import { ApiError } from "../lib/errors";

// Cloudflare Access sits in front of the Worker and only lets through
// (a) Surya after login and (b) routines presenting the service token.
// We still verify Access's signed JWT here, so a request that somehow
// skips Access (a misconfigured route, workers.dev) gets nothing.
// The actor comes only from the verified token, never from the request body.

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

/** Only lets the given actor through and stores it on the context. */
export function requireActor(allowed: RequestActor): MiddlewareHandler<AppEnv> {
  return async (c, next) => {
    const actor = await resolveActor(c.req.raw, c.env);
    if (!actor) throw new ApiError(401, "unauthenticated", "Sign in through Cloudflare Access");
    if (actor !== allowed) throw new ApiError(403, "forbidden", `This route is for ${allowed} only`);
    c.set("actor", actor);
    c.set("workspaceId", workspaceFor(actor));
    await next();
  };
}
