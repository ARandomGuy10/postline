import { Hono } from "hono";
import { z } from "zod";
import { computeScore, FORMATS, passesThreshold, scoreInputSchema, ulid } from "@postline/shared";
import type { AppEnv } from "../env";
import { requireActor } from "../auth/access";
import { createPost, editPost, transition, type PostRow } from "../db/posts";
import { ApiError, notFound } from "../lib/errors";
import { parse, plainText } from "../lib/text";

// Routes for Claude routines (Access service token). A routine can create and
// edit posts in research/draft, score them, and report run status. It can never
// approve, schedule or post: transition() refuses with 403.
export const agent = new Hono<AppEnv>();

// Simple per-isolate limiter: 60 requests a minute. Good enough for one user;
// an isolate restart resets it, which only ever errs on the side of allowing.
const hits: number[] = [];
agent.use("*", requireActor("routine"), async (_c, next) => {
  const now = Date.now();
  while (hits.length && hits[0]! < now - 60_000) hits.shift();
  if (hits.length >= 60) throw new ApiError(429, "rate_limited", "Slow down: 60 requests a minute");
  hits.push(now);
  await next();
});

async function projectBy(db: D1Database, idOrSlug: string) {
  const p = await db
    .prepare("SELECT id, name, slug, rules_json, score_threshold FROM projects WHERE (id = ? OR slug = ?) AND archived_at IS NULL")
    .bind(idOrSlug, idOrSlug)
    .first<{ id: string; name: string; slug: string; rules_json: string; score_threshold: number }>();
  if (!p) throw notFound("Project");
  return p;
}

agent.get("/projects", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT id, name, slug FROM projects WHERE archived_at IS NULL ORDER BY created_at").all();
  return c.json({ projects: results });
});

agent.get("/context", async (c) => {
  const project = await projectBy(c.env.DB, parse(z.string().min(1), c.req.query("project")));
  const db = c.env.DB;
  const [accounts, recent, open, sentBack, learnings] = await db.batch([
    db.prepare("SELECT id, platform, handle, active FROM social_accounts WHERE project_id = ? AND active = 1").bind(project.id),
    db
      .prepare(
        `SELECT p.id, p.format, p.hook, p.body, p.score, p.posted_at,
                m.impressions, m.likes, m.reposts, m.replies, m.clicks
         FROM posts p
         LEFT JOIN metrics m ON m.post_id = p.id AND m.captured_at = (SELECT MAX(captured_at) FROM metrics WHERE post_id = p.id)
         WHERE p.project_id = ? AND p.stage = 'posted' ORDER BY p.posted_at DESC LIMIT 30`,
      )
      .bind(project.id),
    db
      .prepare("SELECT id, stage, format, hook FROM posts WHERE project_id = ? AND stage IN ('research','scored','review','approved','scheduled') ORDER BY updated_at DESC LIMIT 50")
      .bind(project.id),
    db
      .prepare("SELECT id, version, format, hook, body, review_note FROM posts WHERE project_id = ? AND stage = 'draft' AND review_note IS NOT NULL ORDER BY updated_at")
      .bind(project.id),
    db.prepare("SELECT week_of, insight, evidence_json FROM learnings WHERE project_id = ? ORDER BY week_of DESC, created_at DESC LIMIT 10").bind(project.id),
  ]);
  return c.json({
    project: { id: project.id, name: project.name, slug: project.slug, scoreThreshold: project.score_threshold, rules: JSON.parse(project.rules_json) },
    accounts: accounts!.results,
    recentPosted: recent!.results,
    openPosts: open!.results,
    sentBack: sentBack!.results,
    learnings: learnings!.results,
  });
});

agent.get("/posts/:id", async (c) => {
  const post = await c.env.DB.prepare(
    "SELECT id, project_id, account_id, stage, format, hook, body, thread_json, alt_text, research_json, score, score_json, review_note, version FROM posts WHERE id = ?",
  )
    .bind(c.req.param("id"))
    .first();
  if (!post) throw notFound("Post");
  return c.json({ post });
});

const research = z
  .object({
    angle: plainText(500).optional(),
    notes: plainText(4000).optional(),
    sources: z.array(z.object({ title: plainText(300), url: z.url().max(2000) })).max(20).default([]),
  })
  .optional();

const newPost = z.object({
  projectId: z.string().min(1),
  runId: z.string().optional(),
  accountId: z.string().optional(),
  stage: z.enum(["research", "draft"]),
  format: z.enum(FORMATS),
  hook: plainText(300).default(""),
  body: plainText(5000).default(""),
  thread: z.array(plainText(1000)).max(25).optional(),
  altText: plainText(1000).optional(),
  research,
});

agent.post("/posts", async (c) => {
  const body = parse(newPost, await c.req.json().catch(() => ({})));
  const project = await projectBy(c.env.DB, body.projectId);
  if (body.accountId) {
    const acc = await c.env.DB.prepare("SELECT 1 FROM social_accounts WHERE id = ? AND project_id = ?").bind(body.accountId, project.id).first();
    if (!acc) throw new ApiError(400, "invalid_input", "accountId does not belong to this project");
  }
  const post = await createPost(
    c.env.DB,
    {
      projectId: project.id,
      accountId: body.accountId ?? null,
      stage: body.stage,
      format: body.format,
      hook: body.hook,
      body: body.body,
      threadJson: body.thread ? JSON.stringify(body.thread) : null,
      altText: body.altText ?? null,
      researchJson: body.research ? JSON.stringify(body.research) : null,
      runId: body.runId ?? null,
    },
    "routine",
  );
  return c.json({ post }, 201);
});

const postPatch = z.object({
  version: z.number().int().positive(),
  stage: z.literal("draft").optional(), // research -> draft
  hook: plainText(300).optional(),
  body: plainText(5000).optional(),
  thread: z.array(plainText(1000)).max(25).optional(),
  altText: plainText(1000).optional(),
  research,
});

agent.patch("/posts/:id", async (c) => {
  const body = parse(postPatch, await c.req.json().catch(() => ({})));
  const id = c.req.param("id");
  const current = await c.env.DB.prepare("SELECT stage FROM posts WHERE id = ?").bind(id).first<{ stage: string }>();
  if (!current) throw notFound("Post");
  if (current.stage !== "research" && current.stage !== "draft") {
    throw new ApiError(403, "forbidden", "Routines can only edit posts in research or draft");
  }
  let post = await editPost(c.env.DB, id, body.version, {
    hook: body.hook,
    body: body.body,
    altText: body.altText,
    threadJson: body.thread ? JSON.stringify(body.thread) : undefined,
    researchJson: body.research ? JSON.stringify(body.research) : undefined,
  });
  if (body.stage === "draft" && post.stage === "research") {
    post = await transition(c.env.DB, { postId: id, to: "draft", actor: "routine", version: post.version });
  }
  return c.json({ post });
});

agent.post("/posts/:id/score", async (c) => {
  const input = parse(scoreInputSchema, await c.req.json().catch(() => ({})));
  const db = c.env.DB;
  const id = c.req.param("id");
  const post = await db.prepare("SELECT * FROM posts WHERE id = ?").bind(id).first<PostRow>();
  if (!post) throw notFound("Post");
  const project = await projectBy(db, post.project_id);
  const result = computeScore(input);
  const set = { score: result.total, score_json: JSON.stringify(result) };

  let updated: PostRow;
  if (post.stage === "draft") {
    updated = await transition(db, { postId: id, to: "scored", actor: "routine", set });
  } else if (post.stage === "scored" || post.stage === "review") {
    // Rescore after an edit: update the score without moving the stage.
    const res = await db
      .prepare("UPDATE posts SET score = ?, score_json = ?, version = version + 1, updated_at = ? WHERE id = ? AND version = ?")
      .bind(set.score, set.score_json, new Date().toISOString(), id, post.version)
      .run();
    if (!res.meta.changes) throw new ApiError(409, "version_conflict", "Changed elsewhere. Reload");
    updated = { ...post, ...set, version: post.version + 1 };
  } else {
    throw new ApiError(409, "invalid_transition", `Cannot score a post in ${post.stage}`);
  }

  let promoted = false;
  if (updated.stage === "scored" && passesThreshold(result, project.score_threshold)) {
    updated = await transition(db, { postId: id, to: "review", actor: "system", note: `Score ${result.total} >= ${project.score_threshold}` });
    promoted = true;
  }
  return c.json({ post: updated, score: result, promoted });
});

const runPatch = z.object({
  status: z.enum(["running", "done", "failed"]),
  summary: plainText(1000).optional(),
  error: plainText(2000).optional(),
});

agent.post("/runs", async (c) => {
  // Scheduled runs have no run row yet; they create their own.
  const body = parse(z.object({ kind: z.enum(["create", "rescore", "weekly"]), projectId: z.string().optional() }), await c.req.json().catch(() => ({})));
  const projectId = body.projectId ? (await projectBy(c.env.DB, body.projectId)).id : null;
  const id = ulid();
  const now = new Date().toISOString();
  await c.env.DB.prepare(
    "INSERT INTO runs (id, project_id, kind, status, requested_by, input_json, started_at) VALUES (?, ?, ?, 'running', 'schedule', NULL, ?)",
  )
    .bind(id, projectId, body.kind, now)
    .run();
  return c.json({ run: await c.env.DB.prepare("SELECT * FROM runs WHERE id = ?").bind(id).first() }, 201);
});

agent.patch("/runs/:id", async (c) => {
  const body = parse(runPatch, await c.req.json().catch(() => ({})));
  const finished = body.status === "running" ? null : new Date().toISOString();
  const res = await c.env.DB.prepare(
    `UPDATE runs SET status = ?, summary = COALESCE(?, summary), error = COALESCE(?, error), finished_at = COALESCE(?, finished_at)
     WHERE id = ? AND status IN ('requested','running')`,
  )
    .bind(body.status, body.summary ?? null, body.error ?? null, finished, c.req.param("id"))
    .run();
  if (!res.meta.changes) throw new ApiError(409, "run_closed", "Run not found or already finished");
  return c.json({ run: await c.env.DB.prepare("SELECT * FROM runs WHERE id = ?").bind(c.req.param("id")).first() });
});
