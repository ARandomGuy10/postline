import { ulid } from "@postline/shared";

// Tokens the owner gives their own agents (see migration 0009). Only a SHA-256
// of each token is stored, like a password hash, so a leaked database can't be
// used to call the app.

export interface AgentTokenRow {
  id: string;
  name: string;
  hint: string;
  created_at: string;
  last_used_at: string | null;
  revoked_at: string | null;
  /** Set for apps connected through OAuth (the Claude apps); null for pasted tokens. */
  client_id: string | null;
}

const COLS = "id, name, hint, created_at, last_used_at, revoked_at, client_id";

export async function sha256Hex(s: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function createAgentToken(db: D1Database, ws: string, name: string, token: string): Promise<AgentTokenRow> {
  const row = { id: ulid(), name, hint: token.slice(-4), created_at: new Date().toISOString(), last_used_at: null, revoked_at: null, client_id: null };
  await db
    .prepare("INSERT INTO agent_tokens (id, workspace_id, name, token_hash, hint, created_at) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(row.id, ws, name, await sha256Hex(token), row.hint, row.created_at)
    .run();
  return row;
}

export async function listAgentTokens(db: D1Database, ws: string): Promise<AgentTokenRow[]> {
  const { results } = await db.prepare(`SELECT ${COLS} FROM agent_tokens WHERE workspace_id = ? ORDER BY revoked_at IS NOT NULL, created_at DESC`).bind(ws).all<AgentTokenRow>();
  return results;
}

/** Revokes for good. Returns false when there was no live token with that id. */
export async function revokeAgentToken(db: D1Database, ws: string, id: string): Promise<boolean> {
  const res = await db.prepare("UPDATE agent_tokens SET revoked_at = ? WHERE id = ? AND workspace_id = ? AND revoked_at IS NULL").bind(new Date().toISOString(), id, ws).run();
  return res.meta.changes > 0;
}

/** The live token matching a presented secret, with its workspace. OAuth tokens also have to be unexpired. */
export async function agentTokenFor(db: D1Database, token: string, now = new Date()): Promise<(AgentTokenRow & { workspace_id: string }) | null> {
  return db
    .prepare(`SELECT ${COLS}, workspace_id FROM agent_tokens WHERE token_hash = ? AND revoked_at IS NULL AND (expires_at IS NULL OR expires_at > ?)`)
    .bind(await sha256Hex(token), now.toISOString())
    .first<AgentTokenRow & { workspace_id: string }>();
}

/** Records use at most once a minute, so a busy agent doesn't write on every call. */
export async function touchAgentToken(db: D1Database, id: string): Promise<void> {
  const now = new Date();
  await db
    .prepare("UPDATE agent_tokens SET last_used_at = ? WHERE id = ? AND (last_used_at IS NULL OR last_used_at < ?)")
    .bind(now.toISOString(), id, new Date(now.getTime() - 60_000).toISOString())
    .run();
}
