import { ENRICH_RETRY_MINUTES, ulid, type CaptureKind, type CaptureSource, type EnrichStatus } from "@postline/shared";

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
  kind: CaptureKind;
  source: CaptureSource;
  /** 1 when the note has a photo; the photo itself is read with notePhoto(). */
  has_photo: number;
  enrich_status: EnrichStatus | null;
  enrich_json: string | null;
  enriched_at: string | null;
}

export type NoteStatus = "new" | "used" | "archived" | "all";

const COLS = "id, project_id, body, url, created_at, used_at, used_post_id, archived_at, kind, source, (photo IS NOT NULL) AS has_photo, enrich_status, enrich_json, enriched_at";
const WHERE: Record<NoteStatus, string> = {
  new: "AND used_at IS NULL AND archived_at IS NULL",
  used: "AND used_at IS NOT NULL AND archived_at IS NULL",
  archived: "AND archived_at IS NOT NULL",
  all: "",
};

export interface NewNote {
  body: string;
  url: string | null;
  kind?: CaptureKind;
  source?: CaptureSource;
  /** A small JPEG data URL (capture.ts limits). */
  photo?: string | null;
}

export async function addNote(db: D1Database, ws: string, projectId: string, n: NewNote): Promise<NoteRow> {
  const kind = n.kind ?? (n.photo ? "photo" : n.url && !n.body ? "link" : "text");
  // A link waits for the runner on the owner's computer to read it.
  const enrich: EnrichStatus | null = n.url ? "queued" : null;
  const row: NoteRow = {
    id: ulid(), project_id: projectId, body: n.body, url: n.url, created_at: new Date().toISOString(), used_at: null, used_post_id: null, archived_at: null,
    kind, source: n.source ?? "app", has_photo: n.photo ? 1 : 0, enrich_status: enrich, enrich_json: null, enriched_at: null,
  };
  await db
    .prepare("INSERT INTO notes (id, workspace_id, project_id, body, url, created_at, kind, source, photo, enrich_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .bind(row.id, ws, projectId, n.body, n.url, row.created_at, kind, row.source, n.photo ?? null, enrich)
    .run();
  return row;
}

/** The note's photo as a data URL, or null. */
export async function notePhoto(db: D1Database, ws: string, id: string): Promise<string | null> {
  const r = await db.prepare("SELECT photo FROM notes WHERE workspace_id = ? AND id = ?").bind(ws, id).first<{ photo: string | null }>();
  return r?.photo ?? null;
}

/**
 * Hands the runner the oldest captured link nobody has read yet (or one a
 * runner took but never reported within ENRICH_RETRY_MINUTES). One at a time,
 * and the UPDATE's WHERE makes sure two runners can't take the same one.
 */
export async function claimEnrichment(db: D1Database, ws: string, now = new Date()): Promise<Pick<NoteRow, "id" | "project_id" | "body" | "url"> | null> {
  const stale = new Date(now.getTime() - ENRICH_RETRY_MINUTES * 60_000).toISOString();
  const pending = "(enrich_status = 'queued' OR (enrich_status = 'working' AND enrich_claimed_at < ?))";
  const next = await db
    .prepare(`SELECT id, project_id, body, url FROM notes WHERE workspace_id = ? AND url IS NOT NULL AND archived_at IS NULL AND ${pending} ORDER BY created_at LIMIT 1`)
    .bind(ws, stale)
    .first<Pick<NoteRow, "id" | "project_id" | "body" | "url">>();
  if (!next) return null;
  const res = await db
    .prepare(`UPDATE notes SET enrich_status = 'working', enrich_claimed_at = ? WHERE workspace_id = ? AND id = ? AND ${pending}`)
    .bind(now.toISOString(), ws, next.id, stale)
    .run();
  return res.meta.changes > 0 ? next : null;
}

/** The runner's report on a link. A failed read keeps the note; the link is still there. */
export async function saveEnrichment(db: D1Database, ws: string, id: string, status: "done" | "failed", json: string): Promise<boolean> {
  const res = await db
    .prepare("UPDATE notes SET enrich_status = ?, enrich_json = ?, enriched_at = ? WHERE workspace_id = ? AND id = ? AND url IS NOT NULL")
    .bind(status, json, new Date().toISOString(), ws, id)
    .run();
  return res.meta.changes > 0;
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
export async function freshNotes(
  db: D1Database,
  ws: string,
  projectId: string,
  limit = 30,
): Promise<(Pick<NoteRow, "id" | "body" | "url" | "created_at" | "kind"> & { link?: Record<string, unknown> })[]> {
  const { results } = await db
    .prepare(`SELECT id, body, url, created_at, kind, enrich_json FROM notes WHERE workspace_id = ? AND project_id = ? ${WHERE.new} ORDER BY created_at DESC LIMIT ?`)
    .bind(ws, projectId, limit)
    .all<Pick<NoteRow, "id" | "body" | "url" | "created_at" | "kind" | "enrich_json">>();
  // What the runner read from a captured link (title, summary, transcript, views) goes along, so a draft can build on it.
  return results.map(({ enrich_json, ...n }) => {
    const link = enrich_json ? (JSON.parse(enrich_json) as Record<string, unknown>) : undefined;
    if (!link || link.error) return n;
    if (typeof link.transcript === "string" && link.transcript.length > 2000) link.transcript = `${link.transcript.slice(0, 2000)}…`;
    return { ...n, link };
  });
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
