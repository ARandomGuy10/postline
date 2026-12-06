import { Hono } from "hono";
import { z } from "zod";
import { STAGES } from "@postline/shared";
import type { AppEnv } from "../env";
import { requireActor } from "../auth/access";
import { transition, type PostRow } from "../db/posts";
import { ApiError, notFound } from "../lib/errors";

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
  stage: z.enum(STAGES).optional(),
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
  if (q.stage) {
    where.push("p.stage = ?");
    args.push(q.stage);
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
    // Unschedule must delete the post from Buffer first; that arrives with BufferClient.
    throw new ApiError(501, "not_implemented", "Unschedule arrives with the Buffer milestone");
  }
  const post = await transition(c.env.DB, { postId: c.req.param("id"), actor: "me", ...body });
  return c.json({ post });
});

function parse<T extends z.ZodType>(schema: T, data: unknown): z.infer<T> {
  const r = schema.safeParse(data);
  if (!r.success) throw new ApiError(400, "invalid_input", z.prettifyError(r.error));
  return r.data;
}
