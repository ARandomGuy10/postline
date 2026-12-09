import { ulid } from "@postline/shared";

// The owner's notes (migration 0010): raw material for posts. A note is "new"
// until a draft uses it, then "used"; archiving hides it from runs.

export interface NoteRow {
  id: string;
  project_id: string;
  body: string;
  url: string | null;
  created_at: string;
  used_at: string | null;
  used_post_id: string | null;
  archived_at: string | null;
}

export type NoteStatus = "new" | "used" | "archived" | "all";

const COLS = "id, project_id, body, url, created_at, used_at, used_post_id, archived_at";
const WHERE: Record<NoteStatus, string> = {
  new: "AND used_at IS NULL AND archived_at IS NULL",
  used: "AND used_at IS NOT NULL AND archived_at IS NULL",
  archived: "AND archived_at IS NOT NULL",
  all: "",
};

export async function addNote(db: D1Database, ws: string, projectId: string, body: string, url: string | null): Promise<NoteRow> {
  const row: NoteRow = { id: ulid(), project_id: projectId, body, url, created_at: new Date().toISOString(), used_at: null, used_post_id: null, archived_at: null };
  await db
    .prepare("INSERT INTO notes (id, workspace_id, project_id, body, url, created_at) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(row.id, ws, projectId, body, url, row.created_at)
    .run();
  return row;
}

export async function listNotes(
  db: D1Database,
  ws: string,
  opts: { projectId?: string; status?: NoteStatus; q?: string; page?: number; pageSize?: number },
): Promise<{ notes: NoteRow[]; total: number }> {
  const status = opts.status ?? "all";
  const where = [`workspace_id = ?`];
  const args: unknown[] = [ws];
  if (opts.projectId) { where.push("project_id = ?"); args.push(opts.projectId); }
  if (opts.q) { where.push("(body LIKE ? OR url LIKE ?)"); args.push(`%${opts.q}%`, `%${opts.q}%`); }
  const sql = `FROM notes WHERE ${where.join(" AND ")} ${WHERE[status]}`;
  const size = opts.pageSize ?? 25;
  const offset = ((opts.page ?? 1) - 1) * size;
  const [rows, count] = await db.batch([
    db.prepare(`SELECT ${COLS} ${sql} ORDER BY created_at DESC LIMIT ? OFFSET ?`).bind(...args, size, offset),
    db.prepare(`SELECT COUNT(*) AS n ${sql}`).bind(...args),
  ]);
  return { notes: rows!.results as NoteRow[], total: (count!.results[0] as { n: number }).n };
}

/** Notes a run should build on: unused, not archived, newest first. */
export async function freshNotes(db: D1Database, ws: string, projectId: string, limit = 30): Promise<Pick<NoteRow, "id" | "body" | "url" | "created_at">[]> {
  const { results } = await db
    .prepare(`SELECT id, body, url, created_at FROM notes WHERE workspace_id = ? AND project_id = ? ${WHERE.new} ORDER BY created_at DESC LIMIT ?`)
    .bind(ws, projectId, limit)
    .all<Pick<NoteRow, "id" | "body" | "url" | "created_at">>();
  return results;
}

export async function getNote(db: D1Database, ws: string, id: string): Promise<NoteRow | null> {
  return db.prepare(`SELECT ${COLS} FROM notes WHERE workspace_id = ? AND id = ?`).bind(ws, id).first<NoteRow>();
}

export async function updateNote(db: D1Database, ws: string, id: string, patch: { body?: string; url?: string | null; archived?: boolean; used?: boolean }): Promise<NoteRow | null> {
  const sets: string[] = [];
  const args: unknown[] = [];
  const now = new Date().toISOString();
  if (patch.body !== undefined) { sets.push("body = ?"); args.push(patch.body); }
  if (patch.url !== undefined) { sets.push("url = ?"); args.push(patch.url); }
  if (patch.archived !== undefined) { sets.push("archived_at = ?"); args.push(patch.archived ? now : null); }
  // Putting a used note back clears which post used it, so the next run can pick it up again.
  if (patch.used === false) sets.push("used_at = NULL", "used_post_id = NULL");
  if (patch.used === true) { sets.push("used_at = COALESCE(used_at, ?)"); args.push(now); }
  if (sets.length) await db.prepare(`UPDATE notes SET ${sets.join(", ")} WHERE workspace_id = ? AND id = ?`).bind(...args, ws, id).run();
  return getNote(db, ws, id);
}

export async function deleteNote(db: D1Database, ws: string, id: string): Promise<boolean> {
  const res = await db.prepare("DELETE FROM notes WHERE workspace_id = ? AND id = ?").bind(ws, id).run();
  return res.meta.changes > 0;
}

/** Marks notes as used by a post. Only the project's own notes, and the first post to use a note keeps it. */
export async function markNotesUsed(db: D1Database, ws: string, projectId: string, ids: string[], postId: string): Promise<number> {
  if (!ids.length) return 0;
  const now = new Date().toISOString();
  const res = await db
    .prepare(`UPDATE notes SET used_at = ?, used_post_id = ? WHERE workspace_id = ? AND project_id = ? AND used_at IS NULL AND id IN (${ids.map(() => "?").join(",")})`)
    .bind(now, postId, ws, projectId, ...ids)
    .run();
  return res.meta.changes;
}

/** The notes a post was built on, for the post drawer. */
export async function notesForPost(db: D1Database, ws: string, postId: string): Promise<Pick<NoteRow, "id" | "body" | "url">[]> {
  const { results } = await db.prepare("SELECT id, body, url FROM notes WHERE workspace_id = ? AND used_post_id = ? ORDER BY created_at").bind(ws, postId).all<Pick<NoteRow, "id" | "body" | "url">>();
  return results;
}
