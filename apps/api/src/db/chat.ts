import { ulid } from "@postline/shared";

// The Claude chat: one row per request (a chat job), claimed by the runner on the
// owner's computer, plus what each job changed (chat_actions) for the cards and Undo.

export type ChatStatus = "queued" | "running" | "done" | "failed" | "stopped";
export type ChatActionKind = "edit" | "move" | "rule" | "run" | "note" | "post";

export interface ChatJobRow {
  id: string;
  project_id: string | null;
  screen: string | null;
  post_id: string | null;
  text: string;
  status: ChatStatus;
  activity: string | null;
  reply: string | null;
  next_json: string | null;
  error: string | null;
  token_id: string | null;
  created_at: string;
  started_at: string | null;
  finished_at: string | null;
}

export interface ChatActionRow {
  id: string;
  job_id: string;
  kind: ChatActionKind;
  ref_id: string;
  project_id: string | null;
  before_json: string | null;
  after_json: string | null;
  undone_at: string | null;
  created_at: string;
}

const JOB_COLS = "id, project_id, screen, post_id, text, status, activity, reply, next_json, error, token_id, created_at, started_at, finished_at";
const ACTION_COLS = "id, job_id, kind, ref_id, project_id, before_json, after_json, undone_at, created_at";

/** A request waits this long for the runner; then it fails with a plain reason instead of running hours later. */
export const CHAT_WAIT_MS = 60 * 60 * 1000;
/** How far back the chat shows (and how far back Claude reads for context). */
export const CHAT_SHOW_MS = 24 * 60 * 60 * 1000;

export async function createChatJob(db: D1Database, ws: string, j: { projectId: string | null; screen: string | null; postId: string | null; text: string }): Promise<ChatJobRow> {
  const row: ChatJobRow = {
    id: ulid(), project_id: j.projectId, screen: j.screen, post_id: j.postId, text: j.text, status: "queued",
    activity: null, reply: null, next_json: null, error: null, token_id: null, created_at: new Date().toISOString(), started_at: null, finished_at: null,
  };
  await db
    .prepare("INSERT INTO chat_jobs (id, workspace_id, project_id, screen, post_id, text, status, created_at) VALUES (?, ?, ?, ?, ?, ?, 'queued', ?)")
    .bind(row.id, ws, row.project_id, row.screen, row.post_id, row.text, row.created_at)
    .run();
  return row;
}

export async function getChatJob(db: D1Database, ws: string, id: string): Promise<ChatJobRow | null> {
  return db.prepare(`SELECT ${JOB_COLS} FROM chat_jobs WHERE workspace_id = ? AND id = ?`).bind(ws, id).first<ChatJobRow>();
}

/** Requests nobody picked up within CHAT_WAIT_MS fail, so they never start hours later. */
export async function expireChatJobs(db: D1Database, ws: string, now = Date.now()): Promise<void> {
  await db
    .prepare("UPDATE chat_jobs SET status = 'failed', error = 'offline', finished_at = ? WHERE workspace_id = ? AND status = 'queued' AND created_at < ?")
    .bind(new Date(now).toISOString(), ws, new Date(now - CHAT_WAIT_MS).toISOString())
    .run();
}

/** The conversation: requests of the last day that weren't cleared, oldest first, each with what it changed. */
export async function listChat(db: D1Database, ws: string, now = Date.now()): Promise<(ChatJobRow & { actions: ChatActionRow[] })[]> {
  const since = new Date(now - CHAT_SHOW_MS).toISOString();
  const { results: jobs } = await db
    .prepare(`SELECT ${JOB_COLS} FROM chat_jobs WHERE workspace_id = ? AND cleared_at IS NULL AND created_at >= ? ORDER BY created_at DESC LIMIT 30`)
    .bind(ws, since)
    .all<ChatJobRow>();
  jobs.reverse();
  if (!jobs.length) return [];
  const { results: actions } = await db
    .prepare(`SELECT ${ACTION_COLS} FROM chat_actions WHERE workspace_id = ? AND job_id IN (${jobs.map(() => "?").join(",")}) ORDER BY created_at`)
    .bind(ws, ...jobs.map((j) => j.id))
    .all<ChatActionRow>();
  return jobs.map((j) => ({ ...j, actions: actions.filter((a) => a.job_id === j.id) }));
}

/** Hides everything said so far (the "New chat" menu item). Nothing is deleted. */
export async function clearChat(db: D1Database, ws: string): Promise<void> {
  await db.prepare("UPDATE chat_jobs SET cleared_at = ? WHERE workspace_id = ? AND cleared_at IS NULL AND status NOT IN ('queued', 'running')").bind(new Date().toISOString(), ws).run();
}

/** The oldest waiting request, now running. One at a time: null while another one runs. */
export async function claimChatJob(db: D1Database, ws: string): Promise<ChatJobRow | null> {
  const busy = await db.prepare("SELECT id FROM chat_jobs WHERE workspace_id = ? AND status = 'running' LIMIT 1").bind(ws).first();
  if (busy) return null;
  const next = await db.prepare(`SELECT ${JOB_COLS} FROM chat_jobs WHERE workspace_id = ? AND status = 'queued' ORDER BY created_at LIMIT 1`).bind(ws).first<ChatJobRow>();
  if (!next) return null;
  const now = new Date().toISOString();
  const res = await db.prepare("UPDATE chat_jobs SET status = 'running', started_at = ? WHERE workspace_id = ? AND id = ? AND status = 'queued'").bind(now, ws, next.id).run();
  return res.meta.changes ? { ...next, status: "running", started_at: now } : null;
}

export async function setChatToken(db: D1Database, ws: string, id: string, tokenId: string): Promise<void> {
  await db.prepare("UPDATE chat_jobs SET token_id = ? WHERE workspace_id = ? AND id = ?").bind(tokenId, ws, id).run();
}

export async function setChatActivity(db: D1Database, ws: string, id: string, activity: string): Promise<void> {
  await db.prepare("UPDATE chat_jobs SET activity = ? WHERE workspace_id = ? AND id = ? AND status = 'running'").bind(activity, ws, id).run();
}

/** Ends a job (done, failed or stopped) and revokes its token. False when it had already ended. */
export async function finishChatJob(
  db: D1Database,
  ws: string,
  id: string,
  end: { status: "done" | "failed" | "stopped"; reply?: string | null; next?: string[]; error?: string | null },
): Promise<boolean> {
  const now = new Date().toISOString();
  const [res] = await db.batch([
    db
      .prepare("UPDATE chat_jobs SET status = ?, reply = ?, next_json = ?, error = ?, activity = NULL, finished_at = ? WHERE workspace_id = ? AND id = ? AND status IN ('queued', 'running')")
      .bind(end.status, end.reply ?? null, end.next?.length ? JSON.stringify(end.next) : null, end.error ?? null, now, ws, id),
    db.prepare("UPDATE agent_tokens SET revoked_at = ? WHERE workspace_id = ? AND chat_job_id = ? AND revoked_at IS NULL").bind(now, ws, id),
  ]);
  return (res?.meta.changes ?? 0) > 0;
}

export async function addChatAction(
  db: D1Database,
  ws: string,
  a: { jobId: string; kind: ChatActionKind; refId: string; projectId: string | null; before?: unknown; after?: unknown },
): Promise<void> {
  await db
    .prepare("INSERT INTO chat_actions (id, workspace_id, job_id, kind, ref_id, project_id, before_json, after_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .bind(ulid(), ws, a.jobId, a.kind, a.refId, a.projectId, a.before === undefined ? null : JSON.stringify(a.before), a.after === undefined ? null : JSON.stringify(a.after), new Date().toISOString())
    .run();
}

export async function getChatAction(db: D1Database, ws: string, id: string): Promise<ChatActionRow | null> {
  return db.prepare(`SELECT ${ACTION_COLS} FROM chat_actions WHERE workspace_id = ? AND id = ?`).bind(ws, id).first<ChatActionRow>();
}

export async function markChatActionUndone(db: D1Database, ws: string, id: string): Promise<void> {
  await db.prepare("UPDATE chat_actions SET undone_at = ? WHERE workspace_id = ? AND id = ?").bind(new Date().toISOString(), ws, id).run();
}
