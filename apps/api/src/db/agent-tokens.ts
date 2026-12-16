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

/** A fresh secret: "plk_" and 32 random bytes in URL-safe base64. */
export function newAgentSecret(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return "plk_" + btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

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
  // A chat job's own short-lived token isn't one the owner made: it stays out of Settings > Agents.
  const { results } = await db.prepare(`SELECT ${COLS} FROM agent_tokens WHERE workspace_id = ? AND chat_job_id IS NULL ORDER BY revoked_at IS NOT NULL, created_at DESC`).bind(ws).all<AgentTokenRow>();
  return results;
}

/** Revokes for good. Returns false when there was no live token with that id. */
export async function revokeAgentToken(db: D1Database, ws: string, id: string): Promise<boolean> {
  const res = await db.prepare("UPDATE agent_tokens SET revoked_at = ? WHERE id = ? AND workspace_id = ? AND revoked_at IS NULL").bind(new Date().toISOString(), id, ws).run();
  return res.meta.changes > 0;
}

/** The live token matching a presented secret, with its workspace. OAuth tokens also have to be unexpired. */
export async function agentTokenFor(db: D1Database, token: string, now = new Date()): Promise<(AgentTokenRow & { workspace_id: string; chat_job_id: string | null }) | null> {
  return db
    .prepare(`SELECT ${COLS}, workspace_id, chat_job_id FROM agent_tokens WHERE token_hash = ? AND revoked_at IS NULL AND (expires_at IS NULL OR expires_at > ?)`)
    .bind(await sha256Hex(token), now.toISOString())
    .first<AgentTokenRow & { workspace_id: string; chat_job_id: string | null }>();
}

/** Records use at most once a minute, so a busy agent doesn't write on every call. */
export async function touchAgentToken(db: D1Database, id: string): Promise<void> {
  const now = new Date();
  await db
    .prepare("UPDATE agent_tokens SET last_used_at = ? WHERE id = ? AND (last_used_at IS NULL OR last_used_at < ?)")
    .bind(now.toISOString(), id, new Date(now.getTime() - 60_000).toISOString())
    .run();
}

/** A token for one chat job: lives at most `minutes`, and the job revokes it when it ends. */
export async function createChatToken(db: D1Database, ws: string, jobId: string, token: string, minutes: number): Promise<string> {
  const id = ulid();
  const now = new Date();
  await db
    .prepare("INSERT INTO agent_tokens (id, workspace_id, name, token_hash, hint, created_at, expires_at, chat_job_id) VALUES (?, ?, 'Claude chat', ?, ?, ?, ?, ?)")
    .bind(id, ws, await sha256Hex(token), token.slice(-4), now.toISOString(), new Date(now.getTime() + minutes * 60_000).toISOString(), jobId)
    .run();
  return id;
}
