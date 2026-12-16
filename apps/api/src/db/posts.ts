import { checkTransition, MEDIA_FORMATS, OUTPUT_INFO, toScheduler, ulid, type Actor, type Output, type Stage } from "@postline/shared";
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
  checks_json?: string | null;
  review_note: string | null;
  scheduler_post_id: string | null;
  send_error?: string | null;
  scheduled_at: string | null;
  posted_at: string | null;
  platform_url: string | null;
  run_id: string | null;
  /** The pipeline whose run drafted it (null for older posts and hand-written ones). */
  pipeline_id?: string | null;
  /** What it is: a post, or a script, clip picks or reel a recipe made. Only posts go to the scheduler. */
  output?: Output;
  version: number;
  created_at: string;
  updated_at: string;
}

export interface TransitionInput {
  workspaceId: string;
  postId: string;
  to: Stage;
  actor: Actor;
  note?: string | null;
  /** Set when the owner's agent made the move: "agent:<token name>". Stored on the audit event. */
  via?: string | null;
  /** Optimistic lock. Required for me; the cron and routines may omit it. */
  version?: number;
  /** Extra columns to set in the same statement (e.g. scheduler_post_id when scheduling). */
  set?: Partial<Pick<PostRow, "scheduler_post_id" | "scheduled_at" | "posted_at" | "platform_url" | "score" | "score_json" | "send_error">>;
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
  const post = await getPost(db, input.workspaceId, input.postId);
  if (!post) throw notFound("Post");
  if (input.version !== undefined && input.version !== post.version) {
    throw new ApiError(409, "version_conflict", "Changed elsewhere. Reload");
  }
  const check = checkTransition(post.stage, input.to, input.actor, input.note);
  if (!check.ok) throw new ApiError(STATUS[check.code] ?? 400, check.code, check.message);
  // A script, clip list or reel stays in Postline: it can be approved, never handed to the scheduler.
  const output = post.output ?? "post";
  if (input.to === "scheduled" && !toScheduler(output)) throw new ApiError(409, "invalid_transition", `${OUTPUT_INFO[output].one} stays in Postline and never goes to the scheduler`);

  const now = new Date().toISOString();
  const note = input.note?.trim() || null;
  const SETTABLE = ["scheduler_post_id", "scheduled_at", "posted_at", "platform_url", "score", "score_json", "send_error"];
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
      `INSERT INTO post_events (id, post_id, from_stage, to_stage, actor, note, at, via)
       SELECT ?, ?, ?, ?, ?, ?, ?, ? WHERE changes() = 1`,
    )
    .bind(ulid(), post.id, post.stage, input.to, input.actor, note, now, input.via ?? null);

  const [res] = await db.batch([update, event]);
  if (!res?.meta.changes) throw new ApiError(409, "version_conflict", "Changed elsewhere. Reload");

  return { ...post, ...input.set, stage: input.to, version: post.version + 1, updated_at: now, review_note: sendBack ? note : post.review_note };
}

export interface NewPost {
  workspaceId: string;
  projectId: string;
  accountId?: string | null;
  stage: "research" | "draft" | "review";
  format: string;
  hook: string;
  body: string;
  threadJson?: string | null;
  altText?: string | null;
  researchJson?: string | null;
  checksJson?: string | null;
  runId?: string | null;
  /** Hand-made posts say what they are; a run's posts take their recipe's output (the run's makes) when this is absent. */
  output?: Output | null;
}

/**
 * Creates a post and its first audit event in one batch. Routines create at
 * research or draft; the owner (or their agent, with `via`) writes one by hand
 * at draft or review. The stage table decides, as for every move.
 */
export async function createPost(db: D1Database, input: NewPost, actor: Actor, via: string | null = null): Promise<PostRow> {
  const check = checkTransition(null, input.stage, actor);
  if (!check.ok) throw new ApiError(STATUS[check.code] ?? 400, check.code, check.message);
  const id = ulid();
  const now = new Date().toISOString();
  await db.batch([
    db
      .prepare(
        // pipeline_id comes from the run that drafted it, so results can be compared per pipeline.
        // output: given, else the recipe's (runs started before recipe outputs have no makes: post).
        `INSERT INTO posts (id, workspace_id, project_id, account_id, stage, format, hook, body, thread_json, alt_text, research_json, checks_json, run_id, pipeline_id, output, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
           (SELECT json_extract(input_json, '$.pipelineId') FROM runs WHERE workspace_id = ? AND id = ?),
           COALESCE(?, (SELECT json_extract(input_json, '$.makes') FROM runs WHERE workspace_id = ? AND id = ?), 'post'), ?, ?)`,
      )
      .bind(id, input.workspaceId, input.projectId, input.accountId ?? null, input.stage, input.format, input.hook, input.body,
        input.threadJson ?? null, input.altText ?? null, input.researchJson ?? null, input.checksJson ?? null, input.runId ?? null, input.workspaceId, input.runId ?? null,
        input.output ?? null, input.workspaceId, input.runId ?? null, now, now),
    db
      .prepare("INSERT INTO post_events (id, post_id, from_stage, to_stage, actor, note, at, via) VALUES (?, ?, NULL, ?, ?, NULL, ?, ?)")
      .bind(ulid(), id, input.stage, actor, now, via),
  ]);
  return (await getPost(db, input.workspaceId, id))!;
}

export interface PostEdit {
  hook?: string;
  body?: string;
  altText?: string | null;
  threadJson?: string | null;
  researchJson?: string | null;
  checksJson?: string | null;
  accountId?: string | null;
}

const EDIT_COLUMNS: Record<keyof PostEdit, string> = {
  hook: "hook",
  body: "body",
  altText: "alt_text",
  threadJson: "thread_json",
  researchJson: "research_json",
  checksJson: "checks_json",
  accountId: "account_id",
};

/** Edits content fields (never the stage). Optimistic lock on version. */
export async function editPost(db: D1Database, ws: string, postId: string, version: number, edit: PostEdit): Promise<PostRow> {
  const fields = (Object.keys(edit) as (keyof PostEdit)[]).filter((k) => edit[k] !== undefined);
  const now = new Date().toISOString();
  const res = await db
    .prepare(
      `UPDATE posts SET ${fields.map((k) => `${EDIT_COLUMNS[k]} = ?, `).join("")}version = version + 1, updated_at = ?
       WHERE workspace_id = ? AND id = ? AND version = ?`,
    )
    .bind(...fields.map((k) => edit[k] ?? null), now, ws, postId, version)
    .run();
  if (!res.meta.changes) {
    if (!(await getPost(db, ws, postId))) throw notFound("Post");
    throw new ApiError(409, "version_conflict", "Changed elsewhere. Reload");
  }
  return (await getPost(db, ws, postId))!;
}

export async function getPost(db: D1Database, ws: string, postId: string): Promise<PostRow | null> {
  return db.prepare("SELECT * FROM posts WHERE workspace_id = ? AND id = ?").bind(ws, postId).first<PostRow>();
}

/** A post with its audit history and media, for the drawer. */
export async function postDetail(db: D1Database, ws: string, postId: string) {
  const [post, events, media] = await db.batch([
    db.prepare("SELECT * FROM posts WHERE workspace_id = ? AND id = ?").bind(ws, postId),
    db.prepare("SELECT e.* FROM post_events e JOIN posts p ON p.id = e.post_id WHERE p.workspace_id = ? AND e.post_id = ? ORDER BY e.at, e.id").bind(ws, postId),
    db.prepare("SELECT m.* FROM media m JOIN posts p ON p.id = m.post_id WHERE p.workspace_id = ? AND m.post_id = ? ORDER BY m.created_at").bind(ws, postId),
  ]);
  const row = post!.results[0];
  if (!row) return null;
  return { post: row, events: events!.results, media: media!.results };
}

export interface PostListQuery {
  project?: string;
  stages?: Stage[];
  /** Only these kinds: posts, scripts, clip picks, reels. */
  outputs?: Output[];
  q?: string;
  page: number;
  pageSize: number;
}

export async function listPosts(db: D1Database, ws: string, q: PostListQuery) {
  const where = ["p.workspace_id = ?"];
  const args: unknown[] = [ws];
  if (q.project) {
    where.push("p.project_id = (SELECT id FROM projects WHERE workspace_id = ? AND (id = ? OR slug = ?))");
    args.push(ws, q.project, q.project);
  }
  if (q.stages?.length) {
    where.push(`p.stage IN (${q.stages.map(() => "?").join(",")})`);
    args.push(...q.stages);
  }
  if (q.outputs?.length) {
    where.push(`p.output IN (${q.outputs.map(() => "?").join(",")})`);
    args.push(...q.outputs);
  }
  if (q.q) {
    where.push("(p.hook LIKE ? OR p.body LIKE ?)");
    args.push(`%${q.q}%`, `%${q.q}%`);
  }
  const w = `WHERE ${where.join(" AND ")}`;
  const [rows, count] = await db.batch<PostRow | { n: number }>([
    db.prepare(`SELECT p.*, (SELECT COUNT(*) FROM media m WHERE m.post_id = p.id) AS media_count, (SELECT m.public_url FROM media m WHERE m.post_id = p.id AND m.mime LIKE 'image/%' ORDER BY m.created_at LIMIT 1) AS thumb_url FROM posts p ${w} ORDER BY p.updated_at DESC LIMIT ? OFFSET ?`).bind(...args, q.pageSize, (q.page - 1) * q.pageSize),
    db.prepare(`SELECT COUNT(*) AS n FROM posts p ${w}`).bind(...args),
  ]);
  return { posts: rows!.results as PostRow[], total: (count!.results[0] as { n: number } | undefined)?.n ?? 0 };
}

/** Updates the score of a post without moving its stage (rescore after an edit). */
export async function setScore(db: D1Database, ws: string, post: PostRow, score: number, scoreJson: string): Promise<PostRow> {
  const now = new Date().toISOString();
  const res = await db
    .prepare("UPDATE posts SET score = ?, score_json = ?, version = version + 1, updated_at = ? WHERE workspace_id = ? AND id = ? AND version = ?")
    .bind(score, scoreJson, now, ws, post.id, post.version)
    .run();
  if (!res.meta.changes) throw new ApiError(409, "version_conflict", "Changed elsewhere. Reload");
  return { ...post, score, score_json: scoreJson, version: post.version + 1, updated_at: now };
}

export interface Sendable {
  id: string;
  version: number;
  format: string;
  hook: string | null;
  body: string;
  channel_id: string;
  media: string | null;
}

/**
 * Approved posts that can go to the scheduler now: their account is matched to
 * a scheduler channel, and an image or video post has its media attached.
 * One without media waits here; Today, Review and the drawer say "Needs media".
 * Threads wait until the scheduler adapters can post them.
 */
export async function sendablePosts(db: D1Database, ws: string, limit = 200): Promise<Sendable[]> {
  const { results } = await db
    .prepare(
      `SELECT p.id, p.version, p.format, p.hook, p.body, a.scheduler_channel_id AS channel_id,
              (SELECT GROUP_CONCAT(m.public_url, ' ') FROM media m WHERE m.post_id = p.id) AS media
       FROM posts p JOIN social_accounts a ON a.id = p.account_id
       WHERE p.workspace_id = ? AND p.stage = 'approved' AND p.output = 'post' AND a.active = 1 AND a.scheduler_channel_id IS NOT NULL
         AND p.format <> 'thread'
       ORDER BY p.updated_at, p.id LIMIT ?`,
    )
    .bind(ws, limit)
    .all<Sendable>();
  return results.filter((r) => r.format === "text" || !!r.media);
}

/** How many posts sit in the scheduler's queue per channel (stage scheduled, not yet posted). */
export async function scheduledPerChannel(db: D1Database, ws: string): Promise<Map<string, number>> {
  const { results } = await db
    .prepare(
      `SELECT a.scheduler_channel_id AS channel_id, COUNT(*) AS n
       FROM posts p JOIN social_accounts a ON a.id = p.account_id
       WHERE p.workspace_id = ? AND p.stage = 'scheduled' AND a.scheduler_channel_id IS NOT NULL
       GROUP BY a.scheduler_channel_id`,
    )
    .bind(ws)
    .all<{ channel_id: string; n: number }>();
  return new Map(results.map((r) => [r.channel_id, r.n]));
}

/** Approved image, video and carousel posts with no file, which the outbox can never send. */
export async function approvedNeedingMedia(db: D1Database, ws: string, projectIds: string[]): Promise<{ n: number; project_id: string | null }> {
  if (!projectIds.length) return { n: 0, project_id: null };
  const row = await db
    .prepare(
      `SELECT COUNT(*) AS n, MIN(p.project_id) AS project_id FROM posts p
       WHERE p.workspace_id = ? AND p.project_id IN (${projectIds.map(() => "?").join(",")}) AND p.stage = 'approved' AND p.output = 'post'
         AND p.format IN (${MEDIA_FORMATS.map(() => "?").join(",")}) AND NOT EXISTS (SELECT 1 FROM media m WHERE m.post_id = p.id)`,
    )
    .bind(ws, ...projectIds, ...MEDIA_FORMATS)
    .first<{ n: number; project_id: string | null }>();
  return row ?? { n: 0, project_id: null };
}

/** Posts sitting in the scheduler, to check whether they went out. */
export async function postsInScheduler(db: D1Database, ws: string, limit = 50): Promise<{ id: string; version: number; scheduler_post_id: string }[]> {
  const { results } = await db
    .prepare("SELECT id, version, scheduler_post_id FROM posts WHERE workspace_id = ? AND stage = 'scheduled' AND scheduler_post_id IS NOT NULL ORDER BY scheduled_at LIMIT ?")
    .bind(ws, limit)
    .all<{ id: string; version: number; scheduler_post_id: string }>();
  return results;
}

/** Records why the scheduler refused an approved post. Today shows it until a send works. */
export async function setSendError(db: D1Database, ws: string, id: string, error: string): Promise<void> {
  await db.prepare("UPDATE posts SET send_error = ? WHERE id = ? AND workspace_id = ? AND stage = 'approved'").bind(error.slice(0, 500), id, ws).run();
}
