import { Hono } from "hono";
import { z } from "zod";
import { STAGES } from "@postline/shared";
import type { AppEnv } from "../env";
import { requireActor } from "../auth/access";
import { editPost, transition, type PostRow } from "../db/posts";
import { startRun } from "../db/runs";
import { ApiError, notFound } from "../lib/errors";
import { parse, plainText } from "../lib/text";

// Routes for Surya's browser. Everything here requires actor = me.
export const api = new Hono<AppEnv>();
api.use("*", requireActor("me"));

api.get("/me", (c) => c.json({ actor: c.get("actor") }));

api.get("/projects", async (c) => {
  const { results } = await c.env.DB.prepare(
    "SELECT id, name, slug, accent, rules_json, score_threshold, created_at FROM projects WHERE archived_at IS NULL ORDER BY created_at",
  ).all<{ rules_json: string }>();
  return c.json({ projects: results.map(({ rules_json, ...p }) => ({ ...p, rules: JSON.parse(rules_json) })) });
});

const listQuery = z.object({
  project: z.string().optional(),
  // One stage or a comma-separated list (board columns span two stages).
  stage: z.string().optional().transform((v) => (v ? v.split(",") : undefined)).pipe(z.array(z.enum(STAGES)).max(STAGES.length).optional()),
  q: z.string().trim().max(200).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().pipe(z.union([z.literal(10), z.literal(25), z.literal(50)])).default(10),
});

api.get("/posts", async (c) => {
  const q = parse(listQuery, c.req.query());
  const where: string[] = [];
  const args: unknown[] = [];
  if (q.project) {
    where.push("p.project_id = (SELECT id FROM projects WHERE id = ? OR slug = ?)");
    args.push(q.project, q.project);
  }
  if (q.stage?.length) {
    where.push(`p.stage IN (${q.stage.map(() => "?").join(",")})`);
    args.push(...q.stage);
  }
  if (q.q) {
    where.push("(p.hook LIKE ? OR p.body LIKE ?)");
    args.push(`%${q.q}%`, `%${q.q}%`);
  }
  const w = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const [rows, count] = await c.env.DB.batch<PostRow | { n: number }>([
    c.env.DB.prepare(`SELECT p.* FROM posts p ${w} ORDER BY p.updated_at DESC LIMIT ? OFFSET ?`).bind(
      ...args,
      q.pageSize,
      (q.page - 1) * q.pageSize,
    ),
    c.env.DB.prepare(`SELECT COUNT(*) AS n FROM posts p ${w}`).bind(...args),
  ]);
  return c.json({
    posts: rows!.results,
    total: (count!.results[0] as { n: number } | undefined)?.n ?? 0,
    page: q.page,
    pageSize: q.pageSize,
  });
});

api.get("/posts/:id", async (c) => {
  const id = c.req.param("id");
  const [post, events, media] = await c.env.DB.batch([
    c.env.DB.prepare("SELECT * FROM posts WHERE id = ?").bind(id),
    c.env.DB.prepare("SELECT * FROM post_events WHERE post_id = ? ORDER BY at, id").bind(id),
    c.env.DB.prepare("SELECT * FROM media WHERE post_id = ? ORDER BY created_at").bind(id),
  ]);
  const row = post!.results[0];
  if (!row) throw notFound("Post");
  return c.json({ post: row, events: events!.results, media: media!.results });
});

const transitionBody = z.object({
  to: z.enum(STAGES),
  note: z.string().trim().max(1000).optional(),
  version: z.number().int().positive(),
});

api.post("/posts/:id/transition", async (c) => {
  const body = parse(transitionBody, await c.req.json().catch(() => ({})));
  const current = await c.env.DB.prepare("SELECT stage FROM posts WHERE id = ?").bind(c.req.param("id")).first<{ stage: string }>();
  if (current?.stage === "scheduled" && body.to === "approved") {
    // Unschedule must delete the post from the scheduler first; that arrives with the adapters.
    throw new ApiError(501, "not_implemented", "Unschedule arrives with the scheduler milestone");
  }
  const post = await transition(c.env.DB, { postId: c.req.param("id"), actor: "me", ...body });
  return c.json({ post });
});

const postEdit = z.object({
  version: z.number().int().positive(),
  hook: plainText(300).optional(),
  body: plainText(5000).optional(),
  thread: z.array(plainText(1000)).max(25).optional(),
  altText: plainText(1000).nullable().optional(),
  accountId: z.string().nullable().optional(),
});

api.patch("/posts/:id", async (c) => {
  const body = parse(postEdit, await c.req.json().catch(() => ({})));
  const id = c.req.param("id");
  const current = await c.env.DB.prepare("SELECT stage, project_id FROM posts WHERE id = ?").bind(id).first<{ stage: string; project_id: string }>();
  if (!current) throw notFound("Post");
  if (["scheduled", "posted"].includes(current.stage)) {
    throw new ApiError(409, "locked", "This post is already in your scheduler. Unschedule it first");
  }
  if (body.accountId) {
    const acc = await c.env.DB.prepare("SELECT 1 FROM social_accounts WHERE id = ? AND project_id = ?").bind(body.accountId, current.project_id).first();
    if (!acc) throw new ApiError(400, "invalid_input", "That account belongs to another project");
  }
  const post = await editPost(c.env.DB, id, body.version, {
    hook: body.hook,
    body: body.body,
    altText: body.altText,
    accountId: body.accountId,
    threadJson: body.thread ? JSON.stringify(body.thread) : undefined,
  });
  return c.json({ post });
});

const runBody = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("create"), projectId: z.string().min(1), count: z.number().int().min(1).max(20).default(6), focus: plainText(500).optional() }),
  z.object({ kind: z.literal("rescore"), postId: z.string().min(1) }),
  z.object({ kind: z.literal("weekly"), projectId: z.string().min(1).optional() }),
]);

api.post("/runs", async (c) => {
  const body = parse(runBody, await c.req.json().catch(() => ({})));
  let projectId: string | null = null;
  let payload: Record<string, unknown> = {};
  if (body.kind === "rescore") {
    const post = await c.env.DB.prepare("SELECT project_id FROM posts WHERE id = ?").bind(body.postId).first<{ project_id: string }>();
    if (!post) throw notFound("Post");
    projectId = post.project_id;
    payload = { postId: body.postId };
  } else if (body.projectId) {
    const p = await c.env.DB.prepare("SELECT id FROM projects WHERE (id = ? OR slug = ?) AND archived_at IS NULL")
      .bind(body.projectId, body.projectId)
      .first<{ id: string }>();
    if (!p) throw notFound("Project");
    projectId = p.id;
    if (body.kind === "create") payload = { count: body.count, focus: body.focus ?? null };
  }
  const run = await startRun(c.env, { projectId, kind: body.kind, requestedBy: "me", payload });
  return c.json({ run }, 201);
});

api.get("/runs", async (c) => {
  const project = c.req.query("project");
  const stmt = project
    ? c.env.DB.prepare("SELECT r.* FROM runs r JOIN projects p ON p.id = r.project_id WHERE p.id = ? OR p.slug = ? ORDER BY r.started_at DESC LIMIT 50").bind(project, project)
    : c.env.DB.prepare("SELECT * FROM runs ORDER BY started_at DESC LIMIT 50");
  return c.json({ runs: (await stmt.all()).results });
});

api.get("/runs/:id", async (c) => {
  const run = await c.env.DB.prepare("SELECT * FROM runs WHERE id = ?").bind(c.req.param("id")).first();
  if (!run) throw notFound("Run");
  return c.json({ run });
});
