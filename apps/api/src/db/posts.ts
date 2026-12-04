import { checkTransition, ulid, type Actor, type Stage } from "@postline/shared";
import { ApiError, notFound } from "../lib/errors";

export interface PostRow {
  id: string;
  project_id: string;
  account_id: string | null;
  stage: Stage;
  format: string;
  hook: string;
  body: string;
  thread_json: string | null;
  alt_text: string | null;
  research_json: string | null;
  score: number | null;
  score_json: string | null;
  review_note: string | null;
  scheduler_post_id: string | null;
  scheduled_at: string | null;
  posted_at: string | null;
  platform_url: string | null;
  run_id: string | null;
  version: number;
  created_at: string;
  updated_at: string;
}

export interface TransitionInput {
  postId: string;
  to: Stage;
  actor: Actor;
  note?: string | null;
  /** Optimistic lock. Required for me; the cron and routines may omit it. */
  version?: number;
  /** Extra columns to set in the same statement (e.g. scheduler_post_id when scheduling). */
  set?: Partial<Pick<PostRow, "scheduler_post_id" | "scheduled_at" | "posted_at" | "platform_url" | "score" | "score_json">>;
}

const STATUS: Record<string, 400 | 403 | 409> = {
  invalid_transition: 409,
  forbidden: 403,
  note_required: 400,
};

/**
 * The only way a post changes stage. Checks the transition table, checks the
 * version, then updates the row and writes the audit event in one D1 batch
 * (a batch runs as a single transaction). If someone else changed the row in
 * between, the UPDATE matches nothing, changes() is 0, no event is written,
 * and we answer 409.
 */
export async function transition(db: D1Database, input: TransitionInput): Promise<PostRow> {
  const post = await db.prepare("SELECT * FROM posts WHERE id = ?").bind(input.postId).first<PostRow>();
  if (!post) throw notFound("Post");
  if (input.version !== undefined && input.version !== post.version) {
    throw new ApiError(409, "version_conflict", "Changed elsewhere. Reload");
  }
  const check = checkTransition(post.stage, input.to, input.actor, input.note);
  if (!check.ok) throw new ApiError(STATUS[check.code] ?? 400, check.code, check.message);

  const now = new Date().toISOString();
  const note = input.note?.trim() || null;
  const SETTABLE = ["scheduler_post_id", "scheduled_at", "posted_at", "platform_url", "score", "score_json"];
  const extra = Object.entries(input.set ?? {}).filter(([k]) => SETTABLE.includes(k));
  const sendBack = post.stage === "review" && input.to === "draft";

  const update = db
    .prepare(
      `UPDATE posts SET stage = ?, version = version + 1, updated_at = ?,
         review_note = CASE WHEN ? THEN ? ELSE review_note END
         ${extra.map(([k]) => `, ${k} = ?`).join("")}
       WHERE id = ? AND version = ?`,
    )
    .bind(input.to, now, sendBack ? 1 : 0, note, ...extra.map(([, v]) => v ?? null), post.id, post.version);

  const event = db
    .prepare(
      `INSERT INTO post_events (id, post_id, from_stage, to_stage, actor, note, at)
       SELECT ?, ?, ?, ?, ?, ?, ? WHERE changes() = 1`,
    )
    .bind(ulid(), post.id, post.stage, input.to, input.actor, note, now);

  const [res] = await db.batch([update, event]);
  if (!res?.meta.changes) throw new ApiError(409, "version_conflict", "Changed elsewhere. Reload");

  return { ...post, ...input.set, stage: input.to, version: post.version + 1, updated_at: now, review_note: sendBack ? note : post.review_note };
}

export interface NewPost {
  projectId: string;
  accountId?: string | null;
  stage: "research" | "draft";
  format: string;
  hook: string;
  body: string;
  threadJson?: string | null;
  altText?: string | null;
  researchJson?: string | null;
  runId?: string | null;
}

/** Creates a post (routines only) and its first audit event in one batch. */
export async function createPost(db: D1Database, input: NewPost, actor: Actor): Promise<PostRow> {
  const check = checkTransition(null, input.stage, actor);
  if (!check.ok) throw new ApiError(STATUS[check.code] ?? 400, check.code, check.message);
  const id = ulid();
  const now = new Date().toISOString();
  await db.batch([
    db
      .prepare(
        `INSERT INTO posts (id, project_id, account_id, stage, format, hook, body, thread_json, alt_text, research_json, run_id, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(id, input.projectId, input.accountId ?? null, input.stage, input.format, input.hook, input.body,
        input.threadJson ?? null, input.altText ?? null, input.researchJson ?? null, input.runId ?? null, now, now),
    db
      .prepare("INSERT INTO post_events (id, post_id, from_stage, to_stage, actor, note, at) VALUES (?, ?, NULL, ?, ?, NULL, ?)")
      .bind(ulid(), id, input.stage, actor, now),
  ]);
  return (await db.prepare("SELECT * FROM posts WHERE id = ?").bind(id).first<PostRow>())!;
}

export interface PostEdit {
  hook?: string;
  body?: string;
  altText?: string | null;
  threadJson?: string | null;
  researchJson?: string | null;
  accountId?: string | null;
}

const EDIT_COLUMNS: Record<keyof PostEdit, string> = {
  hook: "hook",
  body: "body",
  altText: "alt_text",
  threadJson: "thread_json",
  researchJson: "research_json",
  accountId: "account_id",
};

/** Edits content fields (never the stage). Optimistic lock on version. */
export async function editPost(db: D1Database, postId: string, version: number, edit: PostEdit): Promise<PostRow> {
  const fields = (Object.keys(edit) as (keyof PostEdit)[]).filter((k) => edit[k] !== undefined);
  const now = new Date().toISOString();
  const res = await db
    .prepare(
      `UPDATE posts SET ${fields.map((k) => `${EDIT_COLUMNS[k]} = ?, `).join("")}version = version + 1, updated_at = ?
       WHERE id = ? AND version = ?`,
    )
    .bind(...fields.map((k) => edit[k] ?? null), now, postId, version)
    .run();
  if (!res.meta.changes) {
    const exists = await db.prepare("SELECT 1 FROM posts WHERE id = ?").bind(postId).first();
    if (!exists) throw notFound("Post");
    throw new ApiError(409, "version_conflict", "Changed elsewhere. Reload");
  }
  return (await db.prepare("SELECT * FROM posts WHERE id = ?").bind(postId).first<PostRow>())!;
}
