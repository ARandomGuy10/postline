import { ulid } from "@postline/shared";
import { sha256Hex } from "./agent-tokens";

// Storage for "Sign in with OAuth" on the MCP server (migration 0012). Codes and
// tokens are stored only as SHA-256 hashes, like agent tokens.

export interface OAuthClientRow {
  id: string;
  name: string;
  redirect_uris: string; // JSON array
  created_at: string;
}

export interface OAuthRequestRow {
  id: string;
  client_id: string;
  redirect_uri: string;
  state: string | null;
  code_challenge: string;
  scope: string | null;
  resource: string | null;
  created_at: string;
  expires_at: string;
  workspace_id: string | null;
  approved_at: string | null;
  used_at: string | null;
}

/** Self-registration is open to anyone who can reach /oauth/register, so cap how many clients we keep. */
export const MAX_CLIENTS = 500;
const REQUEST_TTL_MS = 10 * 60_000;
const CODE_TTL_MS = 5 * 60_000;

export async function countClients(db: D1Database): Promise<number> {
  return (await db.prepare("SELECT COUNT(*) AS n FROM oauth_clients").first<{ n: number }>())?.n ?? 0;
}

export async function createClient(db: D1Database, name: string, redirectUris: string[]): Promise<OAuthClientRow> {
  const row = { id: `plc_${ulid()}`, name, redirect_uris: JSON.stringify(redirectUris), created_at: new Date().toISOString() };
  await db.prepare("INSERT INTO oauth_clients (id, name, redirect_uris, created_at) VALUES (?, ?, ?, ?)").bind(row.id, row.name, row.redirect_uris, row.created_at).run();
  return row;
}

export async function getClient(db: D1Database, id: string): Promise<OAuthClientRow | null> {
  return db.prepare("SELECT * FROM oauth_clients WHERE id = ?").bind(id).first<OAuthClientRow>();
}

export async function createRequest(
  db: D1Database,
  r: Pick<OAuthRequestRow, "client_id" | "redirect_uri" | "state" | "code_challenge" | "scope" | "resource">,
  now = new Date(),
): Promise<string> {
  const id = ulid();
  await db
    .prepare("INSERT INTO oauth_requests (id, client_id, redirect_uri, state, code_challenge, scope, resource, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .bind(id, r.client_id, r.redirect_uri, r.state, r.code_challenge, r.scope, r.resource, now.toISOString(), new Date(now.getTime() + REQUEST_TTL_MS).toISOString())
    .run();
  return id;
}

/** A request still waiting for the owner, with its client's name. */
export async function pendingRequest(db: D1Database, id: string, now = new Date()): Promise<(OAuthRequestRow & { client_name: string }) | null> {
  return db
    .prepare(
      `SELECT r.*, c.name AS client_name FROM oauth_requests r JOIN oauth_clients c ON c.id = r.client_id
       WHERE r.id = ? AND r.approved_at IS NULL AND r.used_at IS NULL AND r.expires_at > ?`,
    )
    .bind(id, now.toISOString())
    .first<OAuthRequestRow & { client_name: string }>();
}

/** The owner allowed it: attach a single-use code (hash) and the owner's workspace. False if it was already answered or expired. */
export async function approveRequest(db: D1Database, ws: string, id: string, code: string, now = new Date()): Promise<boolean> {
  const res = await db
    .prepare("UPDATE oauth_requests SET workspace_id = ?, code_hash = ?, approved_at = ?, expires_at = ? WHERE id = ? AND approved_at IS NULL AND used_at IS NULL AND expires_at > ?")
    .bind(ws, await sha256Hex(code), now.toISOString(), new Date(now.getTime() + CODE_TTL_MS).toISOString(), id, now.toISOString())
    .run();
  return res.meta.changes > 0;
}

/** The owner said no: the request is used up. */
export async function denyRequest(db: D1Database, id: string, now = new Date()): Promise<boolean> {
  const res = await db.prepare("UPDATE oauth_requests SET used_at = ? WHERE id = ? AND approved_at IS NULL AND used_at IS NULL").bind(now.toISOString(), id).run();
  return res.meta.changes > 0;
}

/** Spends a code: returns the approved request once, or null if it's wrong, expired or already used. */
export async function redeemCode(db: D1Database, code: string, now = new Date()): Promise<(OAuthRequestRow & { workspace_id: string }) | null> {
  const row = await db
    .prepare("UPDATE oauth_requests SET used_at = ? WHERE code_hash = ? AND used_at IS NULL AND approved_at IS NOT NULL AND expires_at > ? RETURNING *")
    .bind(now.toISOString(), await sha256Hex(code), now.toISOString())
    .first<OAuthRequestRow & { workspace_id: string }>();
  return row ?? null;
}

/** A connected app's token pair: one agent_tokens row whose secrets rotate on refresh. */
export async function createAppToken(
  db: D1Database,
  ws: string,
  clientId: string,
  name: string,
  access: string,
  refresh: string,
  expiresAt: Date,
): Promise<void> {
  await db
    .prepare("INSERT INTO agent_tokens (id, workspace_id, name, token_hash, hint, created_at, client_id, expires_at, refresh_hash) VALUES (?, ?, ?, ?, 'app', ?, ?, ?, ?)")
    .bind(ulid(), ws, name, await sha256Hex(access), new Date().toISOString(), clientId, expiresAt.toISOString(), await sha256Hex(refresh))
    .run();
}

/** Swaps a refresh token for a new pair. The old refresh token stops working (rotation). False if it's unknown, revoked or for another client. */
export async function rotateAppToken(db: D1Database, clientId: string, oldRefresh: string, access: string, refresh: string, expiresAt: Date): Promise<boolean> {
  const res = await db
    .prepare("UPDATE agent_tokens SET token_hash = ?, refresh_hash = ?, expires_at = ? WHERE refresh_hash = ? AND client_id = ? AND revoked_at IS NULL")
    .bind(await sha256Hex(access), await sha256Hex(refresh), expiresAt.toISOString(), await sha256Hex(oldRefresh), clientId)
    .run();
  return res.meta.changes > 0;
}

/** Hourly tidy-up: drops finished or expired requests, and clients that never connected after a day. */
export async function pruneOAuth(db: D1Database, now = new Date()): Promise<void> {
  const dayAgo = new Date(now.getTime() - 86_400_000).toISOString();
  await db.batch([
    db.prepare("DELETE FROM oauth_requests WHERE expires_at < ?").bind(now.toISOString()),
    db
      .prepare(
        `DELETE FROM oauth_clients WHERE created_at < ?
         AND id NOT IN (SELECT client_id FROM agent_tokens WHERE client_id IS NOT NULL)
         AND id NOT IN (SELECT client_id FROM oauth_requests)`,
      )
      .bind(dayAgo),
  ]);
}
