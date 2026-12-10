import { ulid } from "@postline/shared";

// Media files on posts and the workspace's R2 usage counter. The counter is
// how Postline stays inside R2's free tier: every write reserves its bytes and
// one Class A call first, every uncached read takes one Class B call, and the
// UPDATE only succeeds while the total stays under the cap. D1 runs a batch as
// one transaction, so two uploads at once can't both squeeze past the limit.

export interface MediaRow {
  id: string;
  post_id: string;
  workspace_id: string;
  r2_key: string;
  public_url: string;
  mime: string;
  bytes: number;
  width: number | null;
  height: number | null;
  duration_s: number | null;
  token: string;
  added_by: string | null;
  created_at: string;
}

export interface UsageRow { month: string; class_a: number; class_b: number; stored_bytes: number }

export const monthOf = (now: Date) => now.toISOString().slice(0, 7);

/** Makes sure the row exists and its call counts belong to this month. */
const roll = (db: D1Database, ws: string, month: string) =>
  db
    .prepare(
      `INSERT INTO media_usage (workspace_id, month) VALUES (?, ?)
       ON CONFLICT (workspace_id) DO UPDATE SET
         class_a = CASE WHEN media_usage.month = excluded.month THEN media_usage.class_a ELSE 0 END,
         class_b = CASE WHEN media_usage.month = excluded.month THEN media_usage.class_b ELSE 0 END,
         month = excluded.month`,
    )
    .bind(ws, month);

export async function readUsage(db: D1Database, ws: string, now = new Date()): Promise<UsageRow & { files: number }> {
  const [, usage, files] = await db.batch([
    roll(db, ws, monthOf(now)),
    db.prepare("SELECT month, class_a, class_b, stored_bytes FROM media_usage WHERE workspace_id = ?").bind(ws),
    db.prepare("SELECT COUNT(*) AS n FROM media WHERE workspace_id = ?").bind(ws),
  ]);
  const row = usage!.results[0] as UsageRow;
  return { ...row, files: (files!.results[0] as { n: number }).n };
}

/** Reserves one write and `bytes` of storage. false when that would pass a cap. */
export async function reserveWrite(db: D1Database, ws: string, bytes: number, caps: { storageBytes: number; classA: number }, now = new Date()): Promise<boolean> {
  const [, res] = await db.batch([
    roll(db, ws, monthOf(now)),
    db
      .prepare("UPDATE media_usage SET class_a = class_a + 1, stored_bytes = stored_bytes + ? WHERE workspace_id = ? AND class_a + 1 <= ? AND stored_bytes + ? <= ?")
      .bind(bytes, ws, caps.classA, bytes, caps.storageBytes),
  ]);
  return (res!.meta.changes ?? 0) > 0;
}

/** Gives back reserved or deleted bytes. The write call stays counted: R2 bills attempts too. */
export async function releaseBytes(db: D1Database, ws: string, bytes: number): Promise<void> {
  await db.prepare("UPDATE media_usage SET stored_bytes = MAX(0, stored_bytes - ?) WHERE workspace_id = ?").bind(bytes, ws).run();
}

/** Takes one read. false when the month's read cap is reached. */
export async function reserveRead(db: D1Database, ws: string, classB: number, now = new Date()): Promise<boolean> {
  const [, res] = await db.batch([
    roll(db, ws, monthOf(now)),
    db.prepare("UPDATE media_usage SET class_b = class_b + 1 WHERE workspace_id = ? AND class_b + 1 <= ?").bind(ws, classB),
  ]);
  return (res!.meta.changes ?? 0) > 0;
}

export interface NewMedia {
  workspaceId: string;
  postId: string;
  mime: string;
  bytes: number;
  width?: number | null;
  height?: number | null;
  durationS?: number | null;
  addedBy: string;
}

/** A fresh id, R2 key and secret token for a file about to be written. */
export function mediaIds(ws: string) {
  const id = ulid();
  const token = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
  return { id, token, key: `${ws}/${id}` };
}

export async function insertMedia(db: D1Database, ids: { id: string; token: string; key: string }, m: NewMedia, publicUrl: string): Promise<MediaRow> {
  return (await db
    .prepare(
      `INSERT INTO media (id, post_id, workspace_id, r2_key, public_url, mime, bytes, width, height, duration_s, token, added_by, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *`,
    )
    .bind(ids.id, m.postId, m.workspaceId, ids.key, publicUrl, m.mime, m.bytes, m.width ?? null, m.height ?? null, m.durationS ?? null, ids.token, m.addedBy, new Date().toISOString())
    .first<MediaRow>())!;
}

export async function getMedia(db: D1Database, ws: string, id: string): Promise<MediaRow | null> {
  return db.prepare("SELECT * FROM media WHERE workspace_id = ? AND id = ?").bind(ws, id).first<MediaRow>();
}

/** For serving a file: looked up by id and token only, since the request carries no login. */
export async function mediaByToken(db: D1Database, id: string, token: string): Promise<MediaRow | null> {
  return db.prepare("SELECT * FROM media WHERE id = ? AND token = ?").bind(id, token).first<MediaRow>();
}

export async function listPostMedia(db: D1Database, ws: string, postId: string): Promise<MediaRow[]> {
  const { results } = await db.prepare("SELECT * FROM media WHERE workspace_id = ? AND post_id = ? ORDER BY created_at").bind(ws, postId).all<MediaRow>();
  return results;
}

export async function countPostMedia(db: D1Database, ws: string, postId: string): Promise<number> {
  const row = await db.prepare("SELECT COUNT(*) AS n FROM media WHERE workspace_id = ? AND post_id = ?").bind(ws, postId).first<{ n: number }>();
  return row?.n ?? 0;
}

/** Deletes the row and gives its bytes back, in one batch. */
export async function deleteMediaRow(db: D1Database, m: Pick<MediaRow, "id" | "workspace_id" | "bytes">): Promise<void> {
  await db.batch([
    db.prepare("DELETE FROM media WHERE id = ? AND workspace_id = ?").bind(m.id, m.workspace_id),
    db.prepare("UPDATE media_usage SET stored_bytes = MAX(0, stored_bytes - ?) WHERE workspace_id = ?").bind(m.bytes, m.workspace_id),
  ]);
}

/** Files on posts that were posted or archived more than `days` ago, oldest first. */
export async function staleMedia(db: D1Database, days: number, now = new Date(), limit = 200): Promise<MediaRow[]> {
  const before = new Date(now.getTime() - days * 86_400_000).toISOString();
  const { results } = await db
    .prepare(
      `SELECT m.* FROM media m JOIN posts p ON p.id = m.post_id
       WHERE m.workspace_id IS NOT NULL AND p.stage IN ('posted', 'archived') AND p.updated_at < ?
       ORDER BY p.updated_at LIMIT ?`,
    )
    .bind(before, limit)
    .all<MediaRow>();
  return results;
}
