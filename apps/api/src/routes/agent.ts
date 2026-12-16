import { Hono } from "hono";
import { z } from "zod";
import { enrichmentSchema, FORMATS, ROUTINE_STAGES, runnerInventorySchema, readRunUsage, runUsageSchema, scoreInputSchema } from "@postline/shared";
import type { AppEnv } from "../env";
import { requireActor } from "../auth/access";
import { createPost, editPost, getPost, transition } from "../db/posts";
import { accountInProject, agentContext, listProjects, projectBy } from "../db/projects";
import { claimEnrichment, markNotesUsed, saveEnrichment } from "../db/notes";
import { addRunEvents, claimLocalRun, createScheduledRun, getRun, setRunUsage, updateRun } from "../db/runs";
import { addUsage, forClaude, legsOf, reportLeg } from "../lib/run-legs";
import { getSetting, putSetting } from "../db/settings";
import { K } from "../lib/config";
import { ApiError, notFound } from "../lib/errors";
import { parse, plain, plainText } from "../lib/text";
import { applyScore } from "../lib/scoring";
import { runPayload } from "../lib/pipeline-run";
import { addMediaFromRequest, removeMediaById } from "../lib/media";
import { getMedia } from "../db/media";
import { addLearnings, resultsTable, weekOf } from "../db/learnings";
import { readParts, readPipelines } from "@postline/shared";
import { libraryAgentRoutes } from "./library";
import { chatAgentRoutes } from "./chat";
import { libraryOverview, markItemsUsed } from "../db/library";

// Routes for Claude routines (Access service token). A routine can create and
// edit posts in research/draft, score them, and report run status. It can never
// approve, schedule or post: transition() refuses with 403.
export const agent = new Hono<AppEnv>();

// Simple per-isolate limiter: 60 requests a minute. Good enough for one user;
// an isolate restart resets it, which only ever errs on the side of allowing.
const hits: number[] = [];
agent.use("*", requireActor("routine"), async (c, next) => {
  // The runner's log uploads don't count: they would starve Claude's own calls.
  if (c.req.path.endsWith("/events") || c.req.path.endsWith("/chat/claim")) return next();
  const now = Date.now();
  while (hits.length && hits[0]! < now - 60_000) hits.shift();
  if (hits.length >= 60) throw new ApiError(429, "rate_limited", "Slow down: 60 requests a minute");
  hits.push(now);
  await next();
});

agent.get("/projects", async (c) => {
  const projects = await listProjects(c.env.DB, c.get("workspaceId"));
  return c.json({ projects: projects.map(({ id, name, slug }) => ({ id, name, slug })) });
});

agent.get("/context", async (c) => {
  const ws = c.get("workspaceId");
  const project = await projectBy(c.env.DB, ws, parse(z.string().min(1), c.req.query("project")));
  return c.json({
    project: { id: project.id, name: project.name, slug: project.slug, scoreThreshold: project.score_threshold, rules: JSON.parse(project.rules_json) },
    ...(await agentContext(c.env.DB, ws, project.id)),
    library: await libraryContext(c.env.DB, ws),
  });
});

const AGENT_POST_FIELDS = ["id", "project_id", "account_id", "stage", "format", "output", "hook", "body", "thread_json", "alt_text", "research_json", "score", "score_json", "review_note", "version"] as const;

agent.get("/posts/:id", async (c) => {
  const post = await getPost(c.env.DB, c.get("workspaceId"), c.req.param("id"));
  if (!post) throw notFound("Post");
  const out: Record<string, unknown> = Object.fromEntries(AGENT_POST_FIELDS.map((k) => [k, post[k]]));
  // A judge session sees the post's text and the sources saved on it, not the research notes behind it.
  if (c.req.query("view") === "judge") {
    const research = (post.research_json ? JSON.parse(post.research_json) : {}) as { sources?: unknown[] };
    out.research_json = JSON.stringify({ sources: research.sources ?? [] });
    out.checks = post.checks_json ? JSON.parse(post.checks_json) : null;
  }
  return c.json({ post: out });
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
  /** The owner's notes (ids from context.notes) this post is built on. They stop showing up as new. */
  noteIds: z.array(z.string().max(40)).max(10).optional(),
  /** The owner's library items (ids from GET /agent/library) this post uses. They show "Used in a post". */
  libraryIds: z.array(z.string().max(40)).max(20).optional(),
});

agent.post("/posts", async (c) => {
  const body = parse(newPost, await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const project = await projectBy(c.env.DB, ws, body.projectId);
  if (body.runId) {
    // A judge session (a later leg with only checks) edits and scores this run's posts; it never adds posts.
    const run = await getRun(c.env.DB, ws, body.runId);
    const legs = run && legsOf(run);
    if (run && legs && legs[run.leg - 1]?.judge) throw new ApiError(403, "forbidden", "This session judges the run's posts: it can edit and score them, not create new ones");
  }
  if (body.accountId && !(await accountInProject(c.env.DB, ws, body.accountId, project.id))) {
    throw new ApiError(400, "invalid_input", "accountId does not belong to this project");
  }
  const post = await createPost(
    c.env.DB,
    {
      workspaceId: ws,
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
  if (body.noteIds?.length) await markNotesUsed(c.env.DB, ws, project.id, body.noteIds, post.id);
  if (body.libraryIds?.length) await markItemsUsed(c.env.DB, ws, body.libraryIds, post.id);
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
  /** The owner's library items (ids from GET /agent/library) this post uses, such as a Find clips step's picks. */
  libraryIds: z.array(z.string().max(40)).max(20).optional(),
});

agent.patch("/posts/:id", async (c) => {
  const body = parse(postPatch, await c.req.json().catch(() => ({})));
  const id = c.req.param("id");
  const ws = c.get("workspaceId");
  const current = await getPost(c.env.DB, ws, id);
  if (!current) throw notFound("Post");
  if (current.stage !== "research" && current.stage !== "draft") {
    throw new ApiError(403, "forbidden", "Routines can only edit posts in research or draft");
  }
  let post = await editPost(c.env.DB, ws, id, body.version, {
    hook: body.hook,
    body: body.body,
    altText: body.altText,
    threadJson: body.thread ? JSON.stringify(body.thread) : undefined,
    researchJson: body.research ? JSON.stringify(body.research) : undefined,
  });
  if (body.stage === "draft" && post.stage === "research") {
    post = await transition(c.env.DB, { workspaceId: ws, postId: id, to: "draft", actor: "routine", version: post.version });
  }
  if (body.libraryIds?.length) await markItemsUsed(c.env.DB, ws, body.libraryIds, id);
  return c.json({ post });
});

agent.post("/posts/:id/score", async (c) => {
  const input = parse(scoreInputSchema, await c.req.json().catch(() => ({})));
  return c.json(await applyScore(c.env.DB, c.get("workspaceId"), c.req.param("id"), input));
});

// The weekly review (routines/weekly.md): posted posts with their latest numbers.
agent.get("/results", async (c) => {
  const ws = c.get("workspaceId");
  const project = await projectBy(c.env.DB, ws, parse(z.string().min(1), c.req.query("project")));
  const names = new Map(readPipelines(project.pipeline_json).map((p) => [p.id, p.name]));
  const results = (await resultsTable(c.env.DB, ws, project.id)).map((r) => ({ ...r, pipeline: r.pipeline ? (names.get(r.pipeline) ?? r.pipeline) : null }));
  const { learnings } = await agentContext(c.env.DB, ws, project.id);
  return c.json({ project: { id: project.id, name: project.name }, results, earlierLearnings: learnings });
});

const learningsBody = z.object({
  projectId: z.string().min(1),
  learnings: z
    .array(z.object({ insight: plainText(300).pipe(z.string().min(1)), evidence: z.array(z.string().max(40)).max(10).default([]) }))
    .min(1)
    .max(3),
});

// Writes a week's learnings. Evidence must be posted posts of the project; others are dropped.
agent.post("/learnings", async (c) => {
  const body = parse(learningsBody, await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const project = await projectBy(c.env.DB, ws, body.projectId);
  const rows = await addLearnings(c.env.DB, ws, project.id, weekOf(), body.learnings);
  return c.json({ learnings: rows.map((r) => ({ ...r, evidence: JSON.parse(r.evidence_json ?? "[]") })) }, 201);
});

const runPatch = z.object({
  status: z.enum(["running", "done", "failed"]),
  /** The leg this report is about (payload.leg), for runs in several sessions. */
  leg: z.number().int().min(1).max(20).optional(),
  summary: plainText(1000).optional(),
  error: plainText(2000).optional(),
});

agent.post("/runs", async (c) => {
  // Scheduled runs have no run row yet; they create their own.
  const body = parse(z.object({ kind: z.enum(["create", "rescore", "weekly"]), projectId: z.string().optional(), pipelineId: z.string().max(40).optional() }), await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const project = body.projectId ? await projectBy(c.env.DB, ws, body.projectId) : null;
  // A create run gets the project's draft count, focus and plan, like a run started in the app.
  const payload = project && body.kind === "create" ? await runPayload(c.env.DB, ws, project, { pipelineId: body.pipelineId }) : null;
  const run = await createScheduledRun(c.env.DB, ws, body.kind, project?.id ?? null, payload);
  return c.json({ run, input: payload ? forClaude({ ...payload, runId: run.id }) : null }, 201);
});

// The runner on the owner's computer (runner/postline-runner.mjs) polls this.
// Each call also records that the runner is alive, for Settings > Claude.
agent.post("/runs/claim", async (c) => {
  const ws = c.get("workspaceId");
  await putSetting(c.env.DB, ws, K.localSeen, new Date().toISOString());
  const run = await claimLocalRun(c.env.DB, ws);
  return c.json({ run: run ? { id: run.id, kind: run.kind, projectId: run.project_id, payload: forClaude(JSON.parse(run.input_json ?? "{}")) } : null });
});

// Captured links wait here for the runner on the owner's computer, which reads
// each one with Claude Code on the owner's plan (transcript, length, views vs the
// account's usual) and reports back. One at a time, oldest first. Only ever
// writes the note's enrichment, never a post.
libraryAgentRoutes(agent);
chatAgentRoutes(agent);

agent.post("/notes/enrich/claim", async (c) => {
  const note = await claimEnrichment(c.env.DB, c.get("workspaceId"));
  return c.json({ note });
});

const enrichReport = z.object({
  status: z.enum(["done", "failed"]),
  enrichment: enrichmentSchema.partial().default({}),
});

agent.put("/notes/:id/enrichment", async (c) => {
  const body = parse(enrichReport, await c.req.json().catch(() => ({})));
  // Untrusted text from a web page: strip HTML from every string before it is stored.
  const clean = Object.fromEntries(Object.entries(body.enrichment).map(([k, v]) => [k, typeof v === "string" ? plain(v) : v]).filter(([, v]) => v !== "" && v != null));
  if (!(await saveEnrichment(c.env.DB, c.get("workspaceId"), c.req.param("id"), body.status, JSON.stringify(clean)))) throw notFound("Captured link");
  return c.json({ ok: true });
});

// The runner reports which connectors and skills Claude Code has on the owner's
// computer, so the step tool picker can offer them. Names only, nothing secret.
agent.put("/runner/inventory", async (c) => {
  const body = parse(runnerInventorySchema, await c.req.json().catch(() => ({})));
  await putSetting(c.env.DB, c.get("workspaceId"), K.localInventory, JSON.stringify(body));
  return c.json({ ok: true, connectors: body.connectors.length, skills: body.skills.length });
});

agent.patch("/runs/:id", async (c) => {
  const body = parse(runPatch, await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const run = await getRun(c.env.DB, ws, c.req.param("id"));
  // A run in several sessions moves on to its next leg when this one reports done.
  if (run && legsOf(run)) return c.json({ run: await reportLeg(c.env, ws, run, body) });
  const { leg: _leg, ...patch } = body;
  return c.json({ run: await updateRun(c.env.DB, ws, c.req.param("id"), patch) });
});

// The runner reports what Claude Code used (tokens, its cost estimate, time) once
// the session ends, for the run log. Allowed on closed runs: Claude closes the run first.
agent.put("/runs/:id/usage", async (c) => {
  const body = parse(runUsageSchema, await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const run = await getRun(c.env.DB, ws, c.req.param("id"));
  // A run in several sessions reports once per leg: add them up.
  const before = run && legsOf(run) ? readRunUsage(run.usage_json) : null;
  await setRunUsage(c.env.DB, ws, c.req.param("id"), before ? addUsage(before, body) : body);
  return c.json({ ok: true });
});

const runEvents = z.object({
  events: z
    .array(
      z.object({
        at: z.iso.datetime(),
        type: z.enum(["note", "search", "fetch", "api", "tool", "error", "result"]),
        text: plainText(2000),
        /** The pipeline step this belongs to (its id from the plan), to light up the live rail. */
        step: z.string().regex(/^[A-Za-z0-9_-]{1,40}$/).optional(),
      }),
    )
    .min(1)
    .max(100),
});

// The runner streams what Claude does during a run, for the run log in the dashboard.
agent.post("/runs/:id/events", async (c) => {
  const body = parse(runEvents, await c.req.json().catch(() => ({})));
  const kept = await addRunEvents(c.env.DB, c.get("workspaceId"), c.req.param("id"), body.events);
  return c.json({ kept });
});

// A pipeline step that made an image or video stores it on the post here:
// raw bytes (Content-Type + Content-Length), or JSON { url } / { data, mime }.
// Only on posts still in research, draft or scored, like every routine write.
const routinePost = async (db: D1Database, ws: string, id: string) => {
  const post = await getPost(db, ws, id);
  if (!post) throw notFound("Post");
  if (!ROUTINE_STAGES.includes(post.stage)) throw new ApiError(403, "forbidden", "Routines can only add files to posts in research, draft or scored");
  return post;
};

agent.post("/posts/:id/media", async (c) => {
  const ws = c.get("workspaceId");
  const post = await routinePost(c.env.DB, ws, c.req.param("id"));
  const media = await addMediaFromRequest(c.env, ws, post.id, c.req.raw, "routine", new URL(c.req.url).origin);
  return c.json({ media }, 201);
});

agent.delete("/media/:id", async (c) => {
  const ws = c.get("workspaceId");
  const m = await getMedia(c.env.DB, ws, c.req.param("id"));
  if (!m) throw notFound("File");
  await routinePost(c.env.DB, ws, m.post_id);
  await removeMediaById(c.env, ws, m.id);
  return c.json({ ok: true });
});

/**
 * What the owner's library holds, for a run's context: null when the Library
 * part is off or nothing is catalogued. Runs search it with GET /agent/library.
 */
async function libraryContext(db: D1Database, ws: string) {
  if (!readParts(await getSetting(db, ws, K.parts)).library) return null;
  const { counts, folders } = await libraryOverview(db, ws);
  if (!counts.total || counts.total === counts.never) return null;
  return { items: counts.total - counts.never, videos: counts.videos, photos: counts.photos, approved: counts.approved, folders: folders.slice(0, 20), search: "GET /agent/library?q=words&kind=video|photo&folder=&status=usable|approved" };
}
