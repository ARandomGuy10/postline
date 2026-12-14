import { SCAN_RETRY_MINUTES, searchWords, ulid, type LibraryItemInput, type LibraryKind, type LibraryStatus, type ScanStatus } from "@postline/shared";

// The library (migration 0020): folders on the owner's computer the runner
// scans, and the files it catalogued there. Only text and a small thumbnail
// are stored; the files stay on the computer.

export interface LibraryRootRow {
  id: string;
  path: string;
  created_at: string;
  scan_status: ScanStatus;
  scan_claimed_at: string | null;
  scanned_at: string | null;
  scan_error: string | null;
  files_found: number;
  files_left: number;
  items: number;
}

export interface LibraryItemRow {
  id: string;
  root_id: string;
  path: string;
  kind: LibraryKind;
  name: string;
  description: string;
  tags_json: string;
  folder: string | null;
  taken_at: string | null;
  duration_s: number | null;
  width: number | null;
  height: number | null;
  bytes: number | null;
  status: LibraryStatus;
  duplicate_of: string | null;
  used_at: string | null;
  used_post_id: string | null;
  created_at: string;
  updated_at: string;
  /** 1 when there is a thumbnail; read it with libraryThumb(). */
  has_thumb: number;
}

export interface LibraryItemDetail extends LibraryItemRow {
  transcript: string | null;
  moments_json: string | null;
  root_path: string;
}

const COLS =
  "i.id, i.root_id, i.path, i.kind, i.name, i.description, i.tags_json, i.folder, i.taken_at, i.duration_s, i.width, i.height, i.bytes, i.status, i.duplicate_of, i.used_at, i.used_post_id, i.created_at, i.updated_at, (i.thumb IS NOT NULL) AS has_thumb";
const HAY = "LOWER(i.name || ' ' || i.description || ' ' || i.tags_json || ' ' || COALESCE(i.folder, '') || ' ' || COALESCE(i.transcript, ''))";

// Roots

export async function listRoots(db: D1Database, ws: string): Promise<LibraryRootRow[]> {
  const { results } = await db
    .prepare(
      "SELECT r.*, (SELECT COUNT(*) FROM library_items i WHERE i.workspace_id = r.workspace_id AND i.root_id = r.id) AS items FROM library_roots r WHERE r.workspace_id = ? ORDER BY r.created_at",
    )
    .bind(ws)
    .all<LibraryRootRow & { workspace_id?: string }>();
  return results.map(({ workspace_id: _w, ...r }) => r);
}

export async function getRoot(db: D1Database, ws: string, id: string): Promise<LibraryRootRow | null> {
  return (await listRoots(db, ws)).find((r) => r.id === id) ?? null;
}

/** Adds a folder (or queues the same one again) for the runner to scan. */
export async function addRoot(db: D1Database, ws: string, path: string): Promise<LibraryRootRow> {
  const existing = await db.prepare("SELECT id FROM library_roots WHERE workspace_id = ? AND path = ?").bind(ws, path).first<{ id: string }>();
  if (existing) {
    await queueScan(db, ws, existing.id);
    return (await getRoot(db, ws, existing.id))!;
  }
  const id = ulid();
  await db.prepare("INSERT INTO library_roots (id, workspace_id, path, created_at) VALUES (?, ?, ?, ?)").bind(id, ws, path, new Date().toISOString()).run();
  return (await getRoot(db, ws, id))!;
}

export async function countRoots(db: D1Database, ws: string): Promise<number> {
  return (await db.prepare("SELECT COUNT(*) AS n FROM library_roots WHERE workspace_id = ?").bind(ws).first<{ n: number }>())?.n ?? 0;
}

export async function queueScan(db: D1Database, ws: string, id: string): Promise<boolean> {
  const res = await db.prepare("UPDATE library_roots SET scan_status = 'queued', scan_error = NULL WHERE workspace_id = ? AND id = ?").bind(ws, id).run();
  return res.meta.changes > 0;
}

/** Removes a folder and its catalogue (thumbnails and descriptions). The files on the computer are untouched. */
export async function removeRoot(db: D1Database, ws: string, id: string): Promise<boolean> {
  const [, res] = await db.batch([
    db.prepare("DELETE FROM library_items WHERE workspace_id = ? AND root_id = ?").bind(ws, id),
    db.prepare("DELETE FROM library_roots WHERE workspace_id = ? AND id = ?").bind(ws, id),
  ]);
  return res!.meta.changes > 0;
}

/**
 * Hands the runner the oldest folder waiting for a scan (or one a runner took
 * and never reported on within SCAN_RETRY_MINUTES). The UPDATE's WHERE makes
 * sure two runners can't take the same one.
 */
export async function claimScan(db: D1Database, ws: string, now = new Date()): Promise<Pick<LibraryRootRow, "id" | "path"> | null> {
  const stale = new Date(now.getTime() - SCAN_RETRY_MINUTES * 60_000).toISOString();
  const pending = "(scan_status = 'queued' OR (scan_status = 'working' AND scan_claimed_at < ?))";
  const next = await db
    .prepare(`SELECT id, path FROM library_roots WHERE workspace_id = ? AND ${pending} ORDER BY COALESCE(scan_claimed_at, created_at) LIMIT 1`)
    .bind(ws, stale)
    .first<Pick<LibraryRootRow, "id" | "path">>();
  if (!next) return null;
  const res = await db
    .prepare(`UPDATE library_roots SET scan_status = 'working', scan_claimed_at = ? WHERE workspace_id = ? AND id = ? AND ${pending}`)
    .bind(now.toISOString(), ws, next.id, stale)
    .run();
  return res.meta.changes > 0 ? next : null;
}

/** The runner's progress on a folder. queued = more files to go after this batch. */
export async function reportScan(
  db: D1Database,
  ws: string,
  id: string,
  r: { status: "queued" | "done" | "failed"; filesFound?: number; filesLeft?: number; error?: string | null },
): Promise<boolean> {
  const res = await db
    .prepare(
      "UPDATE library_roots SET scan_status = ?, scan_error = ?, files_found = COALESCE(?, files_found), files_left = COALESCE(?, files_left), scanned_at = CASE WHEN ? = 'done' THEN ? ELSE scanned_at END WHERE workspace_id = ? AND id = ?",
    )
    .bind(r.status, r.status === "failed" ? (r.error ?? "The scan stopped") : null, r.filesFound ?? null, r.filesLeft ?? null, r.status, new Date().toISOString(), ws, id)
    .run();
  return res.meta.changes > 0;
}

/** Which of these file keys the catalogue already has, so a rescan only describes new files. */
export async function knownKeys(db: D1Database, ws: string, keys: string[]): Promise<string[]> {
  const out: string[] = [];
  // D1 caps bound parameters at 100 per statement.
  for (let i = 0; i < keys.length; i += 90) {
    const chunk = keys.slice(i, i + 90);
    const { results } = await db
      .prepare(`SELECT file_key FROM library_items WHERE workspace_id = ? AND file_key IN (${chunk.map(() => "?").join(",")})`)
      .bind(ws, ...chunk)
      .all<{ file_key: string }>();
    out.push(...results.map((r) => r.file_key));
  }
  return out;
}

// Items

/**
 * Saves what the runner found, by file key: new files are added as "To look at",
 * a file seen before gets its description refreshed but keeps the owner's status,
 * name and tags. A file with the same size and length as one already there is
 * marked as its duplicate.
 */
export async function upsertItems(db: D1Database, ws: string, rootId: string, items: LibraryItemInput[]): Promise<{ added: number; updated: number }> {
  let added = 0;
  let updated = 0;
  const now = new Date().toISOString();
  for (const it of items) {
    const prev = await db.prepare("SELECT id FROM library_items WHERE workspace_id = ? AND file_key = ?").bind(ws, it.key).first<{ id: string }>();
    const moments = it.moments?.length ? JSON.stringify(it.moments) : null;
    if (prev) {
      await db
        .prepare(
          "UPDATE library_items SET path = ?, description = CASE WHEN description = '' THEN ? ELSE description END, transcript = COALESCE(?, transcript), moments_json = COALESCE(?, moments_json), thumb = COALESCE(?, thumb), duration_s = COALESCE(?, duration_s), updated_at = ? WHERE workspace_id = ? AND id = ?",
        )
        .bind(it.path, it.description, it.transcript ?? null, moments, it.thumb ?? null, it.durationS ?? null, now, ws, prev.id)
        .run();
      updated++;
      continue;
    }
    const dup = it.bytes
      ? await db
          .prepare("SELECT id FROM library_items WHERE workspace_id = ? AND bytes = ? AND kind = ? AND ABS(COALESCE(duration_s, 0) - ?) < 0.2 ORDER BY created_at LIMIT 1")
          .bind(ws, it.bytes, it.kind, it.durationS ?? 0)
          .first<{ id: string }>()
      : null;
    await db
      .prepare(
        `INSERT INTO library_items (id, workspace_id, root_id, file_key, path, kind, name, description, tags_json, folder, taken_at, duration_s, width, height, bytes, transcript, moments_json, thumb, duplicate_of, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        ulid(), ws, rootId, it.key, it.path, it.kind, it.name, it.description, JSON.stringify(it.tags), it.folder || null, it.takenAt ?? null,
        it.durationS ?? null, it.width ?? null, it.height ?? null, it.bytes ?? null, it.transcript || null, moments, it.thumb ?? null, dup?.id ?? null, now, now,
      )
      .run();
    added++;
  }
  return { added, updated };
}

export interface LibraryQuery {
  q?: string;
  status?: LibraryStatus | "all" | "usable";
  kind?: LibraryKind;
  folder?: string;
  tag?: string;
  page?: number;
  pageSize?: number;
}

/**
 * Searches the catalogue: every word must appear in the name, description,
 * tags, folder or transcript. Approved first, then newest taken. "usable" is
 * everything but Never use, which is what recipes and agents search.
 */
export async function listItems(db: D1Database, ws: string, opts: LibraryQuery): Promise<{ items: LibraryItemRow[]; total: number }> {
  const where = ["i.workspace_id = ?"];
  const args: unknown[] = [ws];
  const status = opts.status ?? "all";
  if (status === "usable") where.push("i.status != 'never'");
  else if (status !== "all") { where.push("i.status = ?"); args.push(status); }
  if (opts.kind) { where.push("i.kind = ?"); args.push(opts.kind); }
  if (opts.folder) { where.push("i.folder = ?"); args.push(opts.folder); }
  if (opts.tag) { where.push("i.tags_json LIKE ?"); args.push(`%"${opts.tag.toLowerCase().replace(/[%_"]/g, "")}"%`); }
  for (const w of searchWords(opts.q)) { where.push(`${HAY} LIKE ?`); args.push(`%${w.replace(/[%_]/g, "")}%`); }
  const sql = `FROM library_items i WHERE ${where.join(" AND ")}`;
  const size = opts.pageSize ?? 25;
  const offset = ((opts.page ?? 1) - 1) * size;
  const [rows, count] = await db.batch([
    db.prepare(`SELECT ${COLS} ${sql} ORDER BY (i.status = 'approved') DESC, COALESCE(i.taken_at, i.created_at) DESC LIMIT ? OFFSET ?`).bind(...args, size, offset),
    db.prepare(`SELECT COUNT(*) AS n ${sql}`).bind(...args),
  ]);
  return { items: rows!.results as LibraryItemRow[], total: (count!.results[0] as { n: number }).n };
}

export async function getItem(db: D1Database, ws: string, id: string): Promise<LibraryItemDetail | null> {
  return db
    .prepare(`SELECT ${COLS}, i.transcript, i.moments_json, r.path AS root_path FROM library_items i JOIN library_roots r ON r.id = i.root_id WHERE i.workspace_id = ? AND i.id = ?`)
    .bind(ws, id)
    .first<LibraryItemDetail>();
}

export async function libraryThumb(db: D1Database, ws: string, id: string): Promise<string | null> {
  return (await db.prepare("SELECT thumb FROM library_items WHERE workspace_id = ? AND id = ?").bind(ws, id).first<{ thumb: string | null }>())?.thumb ?? null;
}

export async function updateItem(
  db: D1Database,
  ws: string,
  id: string,
  patch: { status?: LibraryStatus; name?: string; description?: string; tags?: string[]; folder?: string | null },
): Promise<LibraryItemDetail | null> {
  const sets: string[] = [];
  const args: unknown[] = [];
  if (patch.status !== undefined) { sets.push("status = ?"); args.push(patch.status); }
  if (patch.name !== undefined) { sets.push("name = ?"); args.push(patch.name); }
  if (patch.description !== undefined) { sets.push("description = ?"); args.push(patch.description); }
  if (patch.tags !== undefined) { sets.push("tags_json = ?"); args.push(JSON.stringify(patch.tags)); }
  if (patch.folder !== undefined) { sets.push("folder = ?"); args.push(patch.folder || null); }
  if (sets.length) {
    sets.push("updated_at = ?");
    args.push(new Date().toISOString());
    await db.prepare(`UPDATE library_items SET ${sets.join(", ")} WHERE workspace_id = ? AND id = ?`).bind(...args, ws, id).run();
  }
  return getItem(db, ws, id);
}

export async function deleteItem(db: D1Database, ws: string, id: string): Promise<boolean> {
  const res = await db.prepare("DELETE FROM library_items WHERE workspace_id = ? AND id = ?").bind(ws, id).run();
  return res.meta.changes > 0;
}

/** Counts by kind and status, and folders with how many items each, for the Library screen and runs. */
export async function libraryOverview(db: D1Database, ws: string) {
  const [counts, folders] = await db.batch([
    db
      .prepare(
        "SELECT COUNT(*) AS total, SUM(kind = 'video') AS videos, SUM(kind = 'photo') AS photos, SUM(status = 'review') AS review, SUM(status = 'approved') AS approved, SUM(status = 'never') AS never, SUM(used_at IS NOT NULL) AS used FROM library_items WHERE workspace_id = ?",
      )
      .bind(ws),
    db.prepare("SELECT folder AS name, COUNT(*) AS n FROM library_items WHERE workspace_id = ? AND folder IS NOT NULL GROUP BY folder ORDER BY n DESC, folder LIMIT 40").bind(ws),
  ]);
  const c = (counts!.results[0] ?? {}) as Record<string, number | null>;
  const n = (k: string) => Number(c[k] ?? 0);
  return {
    counts: { total: n("total"), videos: n("videos"), photos: n("photos"), review: n("review"), approved: n("approved"), never: n("never"), used: n("used") },
    folders: folders!.results as { name: string; n: number }[],
  };
}

/** Marks library items as used by a post (the first post keeps it). Never-use items are left alone. */
export async function markItemsUsed(db: D1Database, ws: string, ids: string[], postId: string): Promise<number> {
  if (!ids.length) return 0;
  const now = new Date().toISOString();
  const res = await db
    .prepare(`UPDATE library_items SET used_at = COALESCE(used_at, ?), used_post_id = COALESCE(used_post_id, ?) WHERE workspace_id = ? AND status != 'never' AND id IN (${ids.map(() => "?").join(",")})`)
    .bind(now, postId, ws, ...ids)
    .run();
  return res.meta.changes;
}

/** Items that used a post, for the post drawer later and for agents. */
export async function itemsForPost(db: D1Database, ws: string, postId: string): Promise<Pick<LibraryItemRow, "id" | "name" | "kind">[]> {
  const { results } = await db.prepare("SELECT id, name, kind FROM library_items WHERE workspace_id = ? AND used_post_id = ?").bind(ws, postId).all<Pick<LibraryItemRow, "id" | "name" | "kind">>();
  return results;
}
