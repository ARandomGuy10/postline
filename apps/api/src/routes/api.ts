import { Hono } from "hono";
import { z } from "zod";
import { AGENT_FORBIDDEN, FORMATS, needsMedia, PLATFORMS, postText, PRE_SCHEDULER, BUILTIN_SKILLS, parseSkillMd, SUGGESTED_SKILLS, pipelineProblems, pipelineSegments, skillInputSchema, stepSkillIds, emptySteps, newPipelineId, pipelineSchema, PIPELINES_MAX, pipelineWarnings, projectRulesSchema, readPipeline, readPipelines, pipelineChanges, STAGES, STEP_INFO, TEMPLATES, writePipelines, type Pipeline, CAPTURE_KINDS, CAPTURE_SOURCES, CAPTURE_PHOTO_MAX_CHARS, WALLPAPER_MAX_CHARS, firstUrl, OUTPUT_INFO, OUTPUTS, outputSchema, templateMakes, withMakes } from "@postline/shared";
import { runPayload } from "../lib/pipeline-run";
import { unschedule } from "../lib/outbox";
import { aiEngineOf } from "../lib/config";
import { schedulerFor } from "../scheduler";
import type { AppEnv } from "../env";
import { ownerOnly, requireActor } from "../auth/access";
import { deleteWallpaper, putWallpaper, wallpaperData, wallpaperInfo } from "../db/wallpapers";
import { createPost, editPost, getPost, listPosts, postDetail, transition } from "../db/posts";
import { checksFor } from "../lib/post-checks";
import { accountInProject, accountPlatform, listProjects, projectBy, setPipeline, updateProject } from "../db/projects";
import { getPipelineVersion, listPipelineVersions, savePipelinesWithHistory } from "../db/pipeline-history";
import { addNote, deleteNote, getNote, listNotes, notePhoto, notesForPost, updateNote } from "../db/notes";
import { addSkill, countSkills, deleteSkill, getSkill, listSkills, skillLookup, updateSkill } from "../db/skills";
import { fetchSkillText } from "../lib/skill-import";
import { activeRunOf, countRunPosts, getRun, listRunEvents, listRunPosts, listRuns, startRun } from "../db/runs";
import { retryLeg } from "../lib/run-legs";
import { ApiError, notFound } from "../lib/errors";
import { parse, plainText } from "../lib/text";
import { addMediaFromRequest, addMediaFromUrl, mediaUsage, removeMediaById } from "../lib/media";
import { getMedia, listPostMedia } from "../db/media";
import { latestMetrics, metricsForPost, metricsReport } from "../db/metrics";
import { listLearnings } from "../db/learnings";
import { itemsForPost } from "../db/library";
import { noteChat } from "../lib/chat-actions";

// Routes for the owner's browser, and for the owner's agents (agent tokens, /mcp)
// with fewer rights: an agent can't approve or schedule (see AGENT_FORBIDDEN).
export const api = new Hono<AppEnv>();
api.use("*", requireActor("me", "agent"));

api.get("/me", (c) => c.json({ actor: c.get("actor"), ...(c.get("agent") ? { agent: c.get("agent")!.name } : {}) }));

/** "agent:<token name>" for the audit trail when an agent acts, else null. */
const viaOf = (c: { get: (k: "agent") => { name: string } | undefined }) => {
  const a = c.get("agent");
  return a ? `agent:${a.name}` : null;
};
/** Who made a change, for history rows: "me", or "agent:<token name>". */
const savedBy = (c: { get: (k: "agent") => { name: string } | undefined }) => viaOf(c) ?? "me";

api.get("/projects", async (c) => {
  const projects = await listProjects(c.env.DB, c.get("workspaceId"));
  return c.json({
    projects: projects.map(({ rules_json, pipeline_json, ...p }) => ({ ...p, rules: JSON.parse(rules_json), pipeline: readPipeline(pipeline_json), pipelines: readPipelines(pipeline_json) })),
  });
});

// For agents building a pipeline: the JSON Schema of a pipeline, every step type and the templates.
// For agents building a pipeline from a sentence like "judge the drafts in a separate session".
const SESSIONS_HELP = {
  session:
    'step.session "new" starts a fresh Claude session at that step (default "same"). The steps from one new session to the next are a leg. A later session sees only this run\'s posts and the sources saved on them, not the research behind them, so it judges with fresh eyes. A later session with only check steps (facts, critic, score, custom, slop, rules) is a judge: it edits and scores the run\'s posts and can\'t create posts.',
  mode: 'cfg.mode "code" on a rules or slop step runs it in Postline itself: free, on every post of the run. Failures are stored on each post and handed to the next session as postChecks; with no session after it, failing posts go back to draft with the failures as the note. Absent means "claude". A code check needs a Claude step before it, and the next Claude step after it must start a new session (Claude can\'t pause mid-session).',
  handoff: "cfg.handoff on the last step of a session is what the next session is told it receives.",
  template: 'The "judge" template ("Make and judge") is the example: notes, web, angles, draft, slop (code), rules (code), then facts with session "new", score, review, schedule.',
  example: TEMPLATES.find((t) => t.id === "judge")?.steps.filter((s) => s.session || s.cfg.mode).map((s) => ({ id: s.id, type: s.type, session: s.session, cfg: s.cfg })),
};

api.get("/pipeline/schema", (c) =>
  c.json({ schema: z.toJSONSchema(pipelineSchema, { io: "input", unrepresentable: "any" }), steps: STEP_INFO, templates: TEMPLATES.map((t) => ({ ...t, makes: templateMakes(t) })), outputs: OUTPUT_INFO, skills: BUILTIN_SKILLS.map(({ id, name, description }) => ({ id, name, description })), suggestedSkills: SUGGESTED_SKILLS, sessions: SESSIONS_HELP, docs: "docs/PIPELINE.md in the Postline repo" }),
);

// One of the project's pipelines (steps and when it starts), matched by pipeline.id
// ("main" when left out), and the score bar, which the Score step edits.
// An id the project doesn't have yet adds it as a new pipeline.
api.put("/projects/:id/pipeline", async (c) => {
  const body = parse(z.object({ pipeline: pipelineSchema, scoreThreshold: z.number().int().min(0).max(100).optional() }), await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const project = await projectBy(c.env.DB, ws, c.req.param("id"));
  const { scoreThreshold, pipeline } = body;
  const all = readPipelines(project.pipeline_json);
  const at = all.findIndex((p) => p.id === pipeline.id);
  if (at < 0 && all.length >= PIPELINES_MAX) throw new ApiError(409, "too_many_pipelines", `A project can have ${PIPELINES_MAX} pipelines`);
  const json = writePipelines(at < 0 ? [...all, pipeline] : all.map((p, i) => (i === at ? pipeline : p)));
  // A project that never saved a pipeline reads as the default one: nothing to keep from before.
  const previous = at < 0 || !project.pipeline_json ? null : all[at]!;
  // A save that only moves the score bar (or changes nothing) adds no version.
  if (previous && JSON.stringify(previous) === JSON.stringify(pipeline)) await setPipeline(c.env.DB, ws, project.id, json);
  else await savePipelinesWithHistory(c.env.DB, ws, project.id, json, { pipeline, previous, action: "save", savedBy: savedBy(c) });
  const saved = await updateProject(c.env.DB, ws, project.id, { scoreThreshold });
  return c.json(await pipelineOut(c.env.DB, ws, saved, pipeline.id));
});

// A new pipeline in the project: a copy of one it has, or a template's steps (the basic one by default).
// It starts without a schedule, so it never runs before the owner looks at it.
api.post("/projects/:id/pipelines", async (c) => {
  const body = parse(z.object({ name: plainText(60).pipe(z.string().min(1, "Give the pipeline a name")), template: z.string().max(40).optional(), copyOf: z.string().max(40).optional(), makes: outputSchema.optional() }), await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const project = await projectBy(c.env.DB, ws, c.req.param("id"));
  const all = readPipelines(project.pipeline_json);
  if (all.length >= PIPELINES_MAX) throw new ApiError(409, "too_many_pipelines", `A project can have ${PIPELINES_MAX} pipelines`);
  const source = body.copyOf ? all.find((p) => p.id === body.copyOf) : undefined;
  if (body.copyOf && !source) throw notFound("Pipeline");
  // "empty" keeps only Your review and Schedule, for a pipeline the owner builds from scratch.
  // makes picks what it ends in (posts, scripts, clip picks, reels); without it, the copy's or the template's.
  const template = body.template === "empty" ? { id: "empty", steps: emptySteps(body.makes), makes: body.makes } : TEMPLATES.find((t) => t.id === (body.template ?? "basic"));
  if (!source && !template) throw new ApiError(400, "invalid_input", "Unknown template");
  const made: Pipeline = {
    ...(source ?? { template: template!.id, keepDays: 0, steps: template!.steps, makes: templateMakes(template!) }),
    id: newPipelineId(body.name, all.map((p) => p.id)),
    name: body.name,
    schedule: { enabled: false, days: source?.schedule.days ?? ["mon", "thu"], hour: source?.schedule.hour ?? 8 },
  };
  const pipeline = body.makes && body.makes !== made.makes ? withMakes(made, body.makes) : made;
  await savePipelinesWithHistory(c.env.DB, ws, project.id, writePipelines([...all, pipeline]), { pipeline, previous: null, action: "save", savedBy: savedBy(c) });
  return c.json(await pipelineOut(c.env.DB, ws, await projectBy(c.env.DB, ws, project.id), pipeline.id), 201);
});

// Pipeline history: the last saves of one pipeline, newest first, each with who
// saved it and what it changed from the save before. The newest is the current one.
api.get("/projects/:id/pipelines/:pipelineId/versions", async (c) => {
  const ws = c.get("workspaceId");
  const project = await projectBy(c.env.DB, ws, c.req.param("id"));
  const pipelineId = c.req.param("pipelineId");
  const rows = await listPipelineVersions(c.env.DB, ws, project.id, pipelineId);
  const current = readPipelines(project.pipeline_json).find((p) => p.id === pipelineId) ?? null;
  if (!rows.length && !current) throw notFound("Pipeline");
  const parsed = rows.map((r) => ({ row: r, pipeline: pipelineSchema.safeParse(JSON.parse(r.pipeline_json)) }));
  const versions = parsed.map(({ row, pipeline }, i) => {
    const older = parsed[i + 1]?.pipeline;
    return {
      id: row.id,
      action: row.action,
      savedBy: row.saved_by,
      restoredFrom: row.restored_from,
      createdAt: row.created_at,
      // Saves the current schema can't read any more can't be restored.
      restorable: pipeline.success,
      current: i === 0 && pipeline.success && !!current && JSON.stringify(pipeline.data) === JSON.stringify(current),
      changes: pipeline.success && older?.success ? pipelineChanges(older.data, pipeline.data) : [],
      pipeline: pipeline.success ? pipeline.data : null,
    };
  });
  return c.json({ pipelineId, versions });
});

// Puts an older version back as the pipeline's current one. It's a save like any
// other, so it shows in the history and can itself be undone by restoring again.
api.post("/projects/:id/pipelines/:pipelineId/versions/:versionId/restore", async (c) => {
  const ws = c.get("workspaceId");
  const project = await projectBy(c.env.DB, ws, c.req.param("id"));
  const pipelineId = c.req.param("pipelineId");
  const row = await getPipelineVersion(c.env.DB, ws, project.id, pipelineId, c.req.param("versionId"));
  if (!row) throw notFound("Version");
  const parsed = pipelineSchema.safeParse(JSON.parse(row.pipeline_json));
  if (!parsed.success) throw new ApiError(409, "version_unreadable", "This version was saved in an older format and can't be restored");
  const pipeline = { ...parsed.data, id: pipelineId };
  const all = readPipelines(project.pipeline_json);
  const at = all.findIndex((p) => p.id === pipelineId);
  // A pipeline deleted since comes back, if the project has room.
  if (at < 0 && all.length >= PIPELINES_MAX) throw new ApiError(409, "too_many_pipelines", `A project can have ${PIPELINES_MAX} pipelines`);
  const json = writePipelines(at < 0 ? [...all, pipeline] : all.map((p, i) => (i === at ? pipeline : p)));
  await savePipelinesWithHistory(c.env.DB, ws, project.id, json, { pipeline, previous: at < 0 ? null : all[at]!, action: "restore", savedBy: savedBy(c), restoredFrom: row.id });
  return c.json(await pipelineOut(c.env.DB, ws, await projectBy(c.env.DB, ws, project.id), pipelineId));
});

// Removes a pipeline. Its past runs and drafts stay. A project keeps at least one.
api.delete("/projects/:id/pipelines/:pipelineId", async (c) => {
  const ws = c.get("workspaceId");
  const project = await projectBy(c.env.DB, ws, c.req.param("id"));
  const all = readPipelines(project.pipeline_json);
  const id = c.req.param("pipelineId");
  if (!all.some((p) => p.id === id)) throw notFound("Pipeline");
  if (all.length === 1) throw new ApiError(409, "last_pipeline", "A project needs at least one pipeline");
  await setPipeline(c.env.DB, ws, project.id, writePipelines(all.filter((p) => p.id !== id)));
  return c.json({ ok: true, pipelines: all.filter((p) => p.id !== id) });
});

/** One saved pipeline, the project's others, the score bar and what would stop that pipeline from running. */
async function pipelineOut(db: D1Database, ws: string, project: Awaited<ReturnType<typeof projectBy>>, pipelineId: string) {
  const pipeline = readPipeline(project.pipeline_json, pipelineId);
  const rules = projectRulesSchema.safeParse(JSON.parse(project.rules_json));
  const problems = rules.success ? pipelineProblems(pipeline, rules.data, (await skillLookup(db, ws)).has) : [];
  return { pipeline, pipelines: readPipelines(project.pipeline_json), scoreThreshold: project.score_threshold, problems, warnings: pipelineWarnings(pipeline, await aiEngineOf(db, ws)) };
}

// Checks a pipeline without saving it: schema errors, then what would stop a run
// (the same ready check the editor shows), then warnings that don't block a run.
// Give a project to check its settings too.
api.post("/pipeline/validate", async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as { pipeline?: unknown; project?: unknown };
  const parsed = pipelineSchema.safeParse(body.pipeline);
  if (!parsed.success) return c.json({ ok: false, errors: z.prettifyError(parsed.error), problems: [], warnings: [] });
  let themes: string[] = ["(any)"];
  if (typeof body.project === "string" && body.project) {
    const project = await projectBy(c.env.DB, c.get("workspaceId"), body.project);
    const rules = projectRulesSchema.safeParse(JSON.parse(project.rules_json));
    themes = rules.success ? rules.data.themes : [];
  }
  const problems = pipelineProblems(parsed.data, { themes }, (await skillLookup(c.env.DB, c.get("workspaceId"))).has);
  // How a run of it would go: one session, or legs (sessions with Postline's checks between them).
  const legs = pipelineSegments(parsed.data).map((g, i) => ({ leg: i + 1, runsIn: g.kind === "claude" ? "Claude session" : "Postline", steps: g.steps.map((s) => s.id) }));
  return c.json({ ok: problems.length === 0, errors: null, problems, warnings: pipelineWarnings(parsed.data, await aiEngineOf(c.env.DB, c.get("workspaceId"))), legs, pipeline: parsed.data });
});

const listQuery = z.object({
  project: z.string().optional(),
  // One stage or a comma-separated list (board columns span two stages).
  stage: z.string().optional().transform((v) => (v ? v.split(",") : undefined)).pipe(z.array(z.enum(STAGES)).max(STAGES.length).optional()),
  // One kind or a comma-separated list: post, script, clips, reel.
  output: z.string().optional().transform((v) => (v ? v.split(",") : undefined)).pipe(z.array(outputSchema).max(OUTPUTS.length).optional()),
  q: z.string().trim().max(200).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().pipe(z.union([z.literal(10), z.literal(25), z.literal(50)])).default(10),
});

api.get("/posts", async (c) => {
  const q = parse(listQuery, c.req.query());
  const ws = c.get("workspaceId");
  const { posts, total } = await listPosts(c.env.DB, ws, { project: q.project, stages: q.stage, outputs: q.output, q: q.q, page: q.page, pageSize: q.pageSize });
  // Posted posts carry their latest numbers from the scheduler.
  const latest = await latestMetrics(c.env.DB, ws, posts.filter((p) => p.stage === "posted").map((p) => p.id));
  return c.json({ posts: posts.map((p) => (p.stage === "posted" ? { ...p, metrics: latest.get(p.id) ?? null } : p)), total, page: q.page, pageSize: q.pageSize });
});

api.get("/posts/:id", async (c) => {
  const ws = c.get("workspaceId");
  const detail = await postDetail(c.env.DB, ws, c.req.param("id"));
  if (!detail) throw notFound("Post");
  // An image, video or carousel post with no file never goes to the scheduler: say so.
  // Scripts and clip picks have no file of their own; they never go to the scheduler.
  const row = detail.post as { format: string; output?: string };
  const needs = (row.output ?? "post") === "post" && needsMedia(row.format, detail.media.length);
  return c.json({ ...detail, needsMedia: needs, notes: await notesForPost(c.env.DB, ws, c.req.param("id")), clips: await itemsForPost(c.env.DB, ws, c.req.param("id")), metrics: await metricsForPost(c.env.DB, ws, c.req.param("id")) });
});

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}(T[\d:.]+Z)?$/, "Use YYYY-MM-DD");
const metricsQuery = z.object({
  project: z.string().optional(),
  from: day.optional(),
  to: day.optional(),
  limit: z.coerce.number().int().min(1).max(500).optional(),
});

// How posted posts did: totals and one row per post with its latest numbers. Read only.
api.get("/metrics", async (c) => {
  const q = parse(metricsQuery, c.req.query());
  const ws = c.get("workspaceId");
  const project = q.project && q.project !== "all" ? await projectBy(c.env.DB, ws, q.project) : null;
  return c.json(await metricsReport(c.env.DB, ws, { projectId: project?.id, from: q.from, to: q.to, limit: q.limit }));
});

// What the weekly review learned, newest first, with the posts that show each one.
api.get("/learnings", async (c) => {
  const ws = c.get("workspaceId");
  const q = c.req.query("project");
  const project = q && q !== "all" ? await projectBy(c.env.DB, ws, q) : null;
  const rows = await listLearnings(c.env.DB, ws, project?.id, 20);
  return c.json({ learnings: rows.map(({ evidence_json, ...r }) => ({ ...r, evidence: evidence_json ? (JSON.parse(evidence_json) as string[]) : [] })) });
});

// A post written by hand, by the owner or their agent: lands at draft (default)
// or review, never further, so approving stays a tap in the app. Gets the same
// free checks (guardrails, slop) a pipeline's draft shows in Review.
const newPostBody = z.object({
  projectId: z.string().min(1).max(60),
  accountId: z.string().min(1).max(60),
  format: z.enum(FORMATS),
  body: plainText(10_000).pipe(z.string().min(1, "Write the post first")),
  hook: plainText(300).optional(),
  thread: z.array(plainText(1000)).max(25).optional(),
  altText: plainText(1000).optional(),
  notes: plainText(2000).optional(),
  sources: z.array(z.object({ title: plainText(200), url: z.url().max(2000) })).max(10).optional(),
  mediaUrls: z.array(z.url().max(2000)).max(10).optional(),
  stage: z.enum(["draft", "review"]).default("draft"),
  /** A script to film (or clip picks) the owner wrote by hand: reviewed like a post, never sent to the scheduler. */
  output: outputSchema.default("post"),
});

api.post("/posts", async (c) => {
  const body = parse(newPostBody, await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const project = await projectBy(c.env.DB, ws, body.projectId);
  const platform = await accountPlatform(c.env.DB, ws, body.accountId, project.id);
  if (!platform) throw new ApiError(400, "invalid_input", "That account isn't one of this project's accounts");
  const rules = projectRulesSchema.safeParse(JSON.parse(project.rules_json));
  const max = rules.success && (PLATFORMS as readonly string[]).includes(platform) ? rules.data.platforms[platform as (typeof PLATFORMS)[number]].maxChars : undefined;
  // The limit counts what goes out: a hook that isn't the body's first line is sent in front of it.
  const sent = postText({ hook: body.hook, body: body.body }).length;
  if (max && sent > max) throw new ApiError(400, "too_long", `The post is ${sent} characters; this account's limit is ${max}`);
  const checks = checksFor(project.rules_json, platform, body.body, body.thread);
  const research = body.notes || body.sources?.length ? { notes: body.notes ?? null, sources: body.sources ?? [] } : null;
  const via = viaOf(c);
  const post = await createPost(
    c.env.DB,
    {
      workspaceId: ws, projectId: project.id, accountId: body.accountId, stage: body.stage, format: body.format,
      hook: body.hook ?? body.body.split("\n")[0]!.slice(0, 300), body: body.body,
      threadJson: body.thread?.length ? JSON.stringify(body.thread) : null, altText: body.altText ?? null,
      researchJson: research ? JSON.stringify(research) : null, checksJson: checks ? JSON.stringify(checks) : null, output: body.output,
    },
    "me",
    via,
  );
  // Files go on after the post exists. One that fails is reported, and the post
  // then shows "Needs media" until a file is added, so nothing is lost silently.
  const origin = new URL(c.req.url).origin;
  const media = [];
  const mediaErrors: { url: string; error: string }[] = [];
  for (const url of body.mediaUrls ?? []) {
    try {
      media.push(await addMediaFromUrl(c.env, ws, post.id, url, via ?? "me", origin));
    } catch (e) {
      mediaErrors.push({ url, error: e instanceof Error ? e.message : "Couldn't add the file" });
    }
  }
  await noteChat(c, { kind: "post", refId: post.id, projectId: project.id, after: { hook: post.hook, stage: post.stage } });
  return c.json({ post, media, checks, ...(mediaErrors.length ? { mediaErrors } : {}) }, 201);
});

const transitionBody = z.object({
  to: z.enum(STAGES),
  note: z.string().trim().max(1000).optional(),
  version: z.number().int().positive(),
});

api.post("/posts/:id/transition", async (c) => {
  const body = parse(transitionBody, await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const current = await getPost(c.env.DB, ws, c.req.param("id"));
  if (c.get("actor") === "agent" && AGENT_FORBIDDEN.includes(body.to)) {
    throw new ApiError(403, "owner_only", `Only you can move a post to ${body.to}, in the app`);
  }
  if (current?.stage === "scheduled" && body.to === "approved") {
    // Unschedule deletes the post from the scheduler first, then puts it back in review.
    const scheduler = await schedulerFor(c.env, ws);
    return c.json({ post: await unschedule(c.env, ws, current.id, body.version, scheduler) });
  }
  const post = await transition(c.env.DB, { workspaceId: ws, postId: c.req.param("id"), actor: "me", via: viaOf(c), ...body });
  if (current) await noteChat(c, { kind: "move", refId: post.id, projectId: post.project_id, before: { stage: current.stage }, after: { stage: post.stage, version: post.version, hook: post.hook, note: body.note ?? null } });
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
  const ws = c.get("workspaceId");
  const current = await getPost(c.env.DB, ws, id);
  if (!current) throw notFound("Post");
  if (["scheduled", "posted"].includes(current.stage)) {
    throw new ApiError(409, "locked", "This post is already in your scheduler. Unschedule it first");
  }
  if (body.accountId && !(await accountInProject(c.env.DB, ws, body.accountId, current.project_id))) {
    throw new ApiError(400, "invalid_input", "That account belongs to another project");
  }
  // Text or account changed: run the free checks again on what will be sent.
  let checksJson: string | undefined;
  if (body.body !== undefined || body.thread !== undefined || body.accountId !== undefined) {
    const project = await projectBy(c.env.DB, ws, current.project_id).catch(() => null);
    const accountId = body.accountId === undefined ? current.account_id : body.accountId;
    const platform = accountId ? await accountPlatform(c.env.DB, ws, accountId, current.project_id) : null;
    const thread = body.thread ?? (current.thread_json ? (JSON.parse(current.thread_json) as string[]) : []);
    const checks = project && checksFor(project.rules_json, platform, body.body ?? current.body, thread);
    checksJson = checks ? JSON.stringify(checks) : undefined;
  }
  const post = await editPost(c.env.DB, ws, id, body.version, {
    hook: body.hook,
    body: body.body,
    altText: body.altText,
    accountId: body.accountId,
    threadJson: body.thread ? JSON.stringify(body.thread) : undefined,
    checksJson,
  });
  await noteChat(c, {
    kind: "edit",
    refId: id,
    projectId: current.project_id,
    before: { hook: current.hook, body: current.body, thread_json: current.thread_json },
    after: { hook: post.hook, body: post.body, thread_json: post.thread_json, version: post.version, stage: post.stage, scheduled_at: post.scheduled_at },
  });
  return c.json({ post });
});

const runBody = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("create"), projectId: z.string().min(1), pipelineId: z.string().max(40).optional(), count: z.number().int().min(1).max(12).optional(), focus: plainText(500).optional() }),
  z.object({ kind: z.literal("rescore"), postId: z.string().min(1) }),
  z.object({ kind: z.literal("weekly"), projectId: z.string().min(1).optional() }),
]);

api.post("/runs", async (c) => {
  const body = parse(runBody, await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  let projectId: string | null = null;
  let payload: Record<string, unknown> = {};
  if (body.kind === "rescore") {
    const post = await getPost(c.env.DB, ws, body.postId);
    if (!post) throw notFound("Post");
    projectId = post.project_id;
    payload = { postId: body.postId };
  } else if (body.projectId) {
    const project = await projectBy(c.env.DB, ws, body.projectId);
    projectId = project.id;
    if (body.kind === "create") payload = await runPayload(c.env.DB, ws, project, { count: body.count, focus: body.focus, pipelineId: body.pipelineId });
  }
  const run = await startRun(c.env, { workspaceId: ws, projectId, kind: body.kind, requestedBy: c.get("actor") === "agent" ? viaOf(c)! : "me", payload });
  await noteChat(c, { kind: "run", refId: run.id, projectId, after: { kind: body.kind, focus: body.kind === "create" ? (body.focus ?? null) : null } });
  return c.json({ run }, 201);
});

// Try a failed (or empty) run again with the same settings, plus an optional note for Claude.
// The last run's error goes into the focus, so Claude can avoid the same dead end.
api.post("/runs/:id/retry", async (c) => {
  const body = parse(z.object({ note: plainText(500).optional(), leg: z.number().int().min(1).max(20).optional() }), await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const old = await getRun(c.env.DB, ws, c.req.param("id"));
  if (!old) throw notFound("Run");
  if (old.status === "requested" || old.status === "running") throw new ApiError(409, "run_active", "This run is still going");
  if (body.leg !== undefined) {
    // Retry one leg of a run in several sessions, in the same run: what earlier legs made stays.
    const pipelineId = (JSON.parse(old.input_json ?? "{}") as { pipelineId?: string }).pipelineId ?? null;
    if (await activeRunOf(c.env.DB, ws, old.kind, old.project_id, pipelineId, old.id)) throw new ApiError(409, "run_active", "Another run of this pipeline is going. Wait for it to finish");
    return c.json({ run: await retryLeg(c.env, ws, old, body.leg) }, 201);
  }
  const input = (old.input_json ? JSON.parse(old.input_json) : {}) as { count?: number; focus?: string | null; postId?: string; pipelineId?: string };
  let payload: Record<string, unknown> = {};
  if (old.kind === "create") {
    if (!old.project_id) throw new ApiError(400, "invalid_input", "This run has no project");
    const project = await projectBy(c.env.DB, ws, old.project_id);
    const base = await runPayload(c.env.DB, ws, project, { count: input.count, pipelineId: input.pipelineId });
    const hint = old.error ? `The last run failed with: ${old.error.slice(0, 200)}` : null;
    const focus = [input.focus ?? base.focus, body.note, hint].filter(Boolean).join(". ");
    payload = { ...base, focus: focus || null };
  } else if (old.kind === "rescore") {
    if (!input.postId) throw new ApiError(400, "invalid_input", "This run has no post");
    payload = { postId: input.postId };
  }
  const run = await startRun(c.env, { workspaceId: ws, projectId: old.project_id, kind: old.kind, requestedBy: c.get("actor") === "agent" ? viaOf(c)! : "me", payload: { ...payload, retryOf: old.id } });
  return c.json({ run }, 201);
});

api.get("/runs", async (c) => {
  const ws = c.get("workspaceId");
  const project = c.req.query("project");
  const projectId = project ? (await projectBy(c.env.DB, ws, project)).id : undefined;
  return c.json({ runs: await listRuns(c.env.DB, ws, projectId) });
});

api.get("/runs/:id", async (c) => {
  const run = await getRun(c.env.DB, c.get("workspaceId"), c.req.param("id"));
  if (!run) throw notFound("Run");
  const ws = c.get("workspaceId");
  const [events, postCount, posts] = await Promise.all([listRunEvents(c.env.DB, ws, run.id), countRunPosts(c.env.DB, ws, run.id), listRunPosts(c.env.DB, ws, run.id)]);
  return c.json({ run, events, postCount, posts });
});

// The owner's notes: raw material (what they did, saw or think) that a
// "From your notes" step builds posts on. Agents may add and list them too.
const noteStatus = z.enum(["new", "used", "archived", "all"]);
const noteUrl = z.union([z.url().max(2000), z.literal("")]).optional().transform((v) => v || null);

api.get("/notes", async (c) => {
  const q = parse(
    z.object({
      project: z.string().optional(),
      status: noteStatus.default("all"),
      q: z.string().trim().max(200).optional(),
      page: z.coerce.number().int().min(1).default(1),
      pageSize: z.coerce.number().pipe(z.union([z.literal(10), z.literal(25), z.literal(50)])).default(25),
    }),
    c.req.query(),
  );
  const ws = c.get("workspaceId");
  const projectId = q.project && q.project !== "all" ? (await projectBy(c.env.DB, ws, q.project)).id : undefined;
  const { notes, total } = await listNotes(c.env.DB, ws, { projectId, status: q.status, q: q.q, page: q.page, pageSize: q.pageSize });
  return c.json({ notes, total, page: q.page, pageSize: q.pageSize });
});

api.post("/notes", async (c) => {
  const body = parse(z.object({ project: z.string().min(1), body: plainText(2000).pipe(z.string().min(1, "Write something first")), url: noteUrl }), await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const project = await projectBy(c.env.DB, ws, body.project);
  const note = await addNote(c.env.DB, ws, project.id, { body: body.body, url: body.url ?? null, source: viaOf(c) ? "agent" : "app" });
  await noteChat(c, { kind: "note", refId: note.id, projectId: project.id, after: { body: note.body, url: note.url } });
  return c.json({ note }, 201);
});

// Quick capture: one idea from the capture sheet, the Android share sheet, the
// iPhone Shortcut or an agent. Text, spoken words (the browser turned speech into
// text; no audio is sent), a link, or a small photo. It lands in the notes, so
// runs build on it. A link is saved now and read later by the runner on the
// owner's computer. With no project, it goes to the first project.
const capturePhoto = z
  .string()
  .max(CAPTURE_PHOTO_MAX_CHARS, "That photo is too big. Pick a smaller one")
  .regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/, "A photo must be a JPEG, PNG or WebP data URL");
const captureBody = z.object({
  project: z.string().max(80).optional(),
  text: plainText(2000).optional(),
  url: z.string().max(2000).optional(),
  photo: capturePhoto.optional(),
  kind: z.enum(CAPTURE_KINDS).optional(),
  source: z.enum(CAPTURE_SOURCES).optional(),
});

api.post("/capture", async (c) => {
  const b = parse(captureBody, await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  // Shared text often carries the link (Android, Shortcuts); pull it out so the runner can read it.
  const rawUrl = b.url?.trim() || firstUrl(b.text);
  const url = rawUrl ? parse(z.url({ protocol: /^https?$/ }).max(2000), rawUrl) : null;
  let text = (b.text ?? "").trim();
  if (url && !b.url && text) text = text.replace(rawUrl!, "").replace(/[ \t]{2,}/g, " ").trim();
  if (!text && !url && !b.photo) throw new ApiError(400, "invalid_input", "Write, say, paste a link or add a photo first");
  const project = b.project ? await projectBy(c.env.DB, ws, b.project) : (await listProjects(c.env.DB, ws))[0];
  if (!project) throw new ApiError(400, "no_project", "Add a project first, then capture ideas into it");
  // Agents say they are agents; an agent token can't pass itself off as the app.
  const source = viaOf(c) ? (b.source === "shortcut" ? "shortcut" : "agent") : (b.source ?? "app");
  const note = await addNote(c.env.DB, ws, project.id, { body: text, url, photo: b.photo ?? null, kind: b.kind, source });
  await noteChat(c, { kind: "note", refId: note.id, projectId: project.id, after: { body: note.body, url: note.url } });
  return c.json({ note, project: { id: project.id, slug: project.slug, name: project.name } }, 201);
});

api.get("/notes/:id/photo", async (c) => {
  const data = await notePhoto(c.env.DB, c.get("workspaceId"), c.req.param("id"));
  const m = data?.match(/^data:(image\/[a-z]+);base64,(.*)$/);
  if (!m) throw notFound("Photo");
  const bytes = Uint8Array.from(atob(m[2]!), (ch) => ch.charCodeAt(0));
  // A note's photo never changes, so the browser may keep it.
  return c.body(bytes, 200, { "Content-Type": m[1]!, "Cache-Control": "private, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" });
});

// The owner's own wallpaper (Settings > Appearance). One per workspace, kept in D1.
// Only the owner changes it; reading it is fine for anyone who can open the app.
api.get("/wallpaper/info", async (c) => c.json({ wallpaper: await wallpaperInfo(c.env.DB, c.get("workspaceId")) }));

api.get("/wallpaper", async (c) => {
  const data = await wallpaperData(c.env.DB, c.get("workspaceId"));
  const m = data?.match(/^data:(image\/[a-z]+);base64,(.*)$/);
  if (!m) throw notFound("Wallpaper");
  const bytes = Uint8Array.from(atob(m[2]!), (ch) => ch.charCodeAt(0));
  // The app asks for it with ?v=<save time>, so a new upload is a new address and this one may be kept.
  return c.body(bytes, 200, { "Content-Type": m[1]!, "Cache-Control": "private, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" });
});

api.put("/wallpaper", ownerOnly, async (c) => {
  const body = parse(
    z.object({
      photo: z
        .string()
        .max(WALLPAPER_MAX_CHARS, "That picture is too big. Pick a smaller one")
        .regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/, "A wallpaper must be a JPEG, PNG or WebP data URL"),
      hue: z.number().int().min(0).max(359).nullable().optional(),
    }),
    await c.req.json().catch(() => ({})),
  );
  return c.json({ wallpaper: await putWallpaper(c.env.DB, c.get("workspaceId"), body.photo, body.hue ?? null) });
});

api.delete("/wallpaper", ownerOnly, async (c) => {
  await deleteWallpaper(c.env.DB, c.get("workspaceId"));
  return c.json({ ok: true });
});

api.patch("/notes/:id", async (c) => {
  const body = parse(
    z.object({ body: plainText(2000).pipe(z.string().min(1)).optional(), url: noteUrl, archived: z.boolean().optional(), used: z.boolean().optional() }),
    await c.req.json().catch(() => ({})),
  );
  const ws = c.get("workspaceId");
  if (!(await getNote(c.env.DB, ws, c.req.param("id")))) throw notFound("Note");
  const raw = (await c.req.json().catch(() => ({}))) as Record<string, unknown>;
  const note = await updateNote(c.env.DB, ws, c.req.param("id"), { ...body, url: "url" in raw ? body.url : undefined });
  return c.json({ note });
});

api.delete("/notes/:id", async (c) => {
  if (!(await deleteNote(c.env.DB, c.get("workspaceId"), c.req.param("id")))) throw notFound("Note");
  return c.json({ ok: true });
});

// Skills: know-how a pipeline step follows (cfg.skillIds). Postline's built-in
// skills plus the owner's own, added from SKILL.md text or a link. Agents may
// manage them too; a skill is only instructions and never adds rights.
const MAX_OWN_SKILLS = 200;
const skillSource = z.object({
  text: z.string().max(48_000).optional(),
  url: z.url().max(2000).optional(),
  name: z.string().optional(),
  description: z.string().optional(),
  body: z.string().optional(),
  /** Parse and return the skill without saving it. */
  preview: z.boolean().optional(),
});

api.get("/skills", async (c) => {
  const q = (c.req.query("q") ?? "").trim().toLowerCase();
  const all = await listSkills(c.env.DB, c.get("workspaceId"));
  const skills = q ? all.filter((s) => `${s.name} ${s.description}`.toLowerCase().includes(q)) : all;
  return c.json({ skills });
});

api.get("/skills/:id", async (c) => {
  const skill = await getSkill(c.env.DB, c.get("workspaceId"), c.req.param("id"));
  if (!skill) throw notFound("Skill");
  return c.json({ skill });
});

api.post("/skills", async (c) => {
  const src = parse(skillSource, await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  let sourceUrl: string | null = null;
  let parsed = { name: src.name ?? "", description: src.description ?? "", body: src.body ?? "" };
  if (src.url) {
    const got = await fetchSkillText(src.url);
    sourceUrl = src.url;
    parsed = parseSkillMd(got.text);
  } else if (src.text) {
    parsed = parseSkillMd(src.text);
  }
  // Fields given alongside text or a link win over what the file says.
  const input = parse(skillInputSchema, { name: src.name || parsed.name, description: src.description ?? parsed.description, body: src.body || parsed.body });
  if (src.preview) return c.json({ skill: { ...input, sourceUrl } });
  if ((await countSkills(c.env.DB, ws)) >= MAX_OWN_SKILLS) throw new ApiError(409, "too_many_skills", `You have ${MAX_OWN_SKILLS} skills. Delete one first`);
  return c.json({ skill: await addSkill(c.env.DB, ws, input, sourceUrl) }, 201);
});

api.patch("/skills/:id", async (c) => {
  const patch = parse(skillInputSchema.partial(), await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const id = c.req.param("id");
  if ((await getSkill(c.env.DB, ws, id))?.builtIn) throw new ApiError(403, "builtin_skill", "Built-in skills can't be changed. Add your own copy instead");
  const skill = await updateSkill(c.env.DB, ws, id, patch);
  if (!skill) throw notFound("Skill");
  return c.json({ skill });
});

// Refuses while a pipeline step still uses the skill, and says which, so nothing breaks silently.
api.delete("/skills/:id", async (c) => {
  const ws = c.get("workspaceId");
  const id = c.req.param("id");
  const skill = await getSkill(c.env.DB, ws, id);
  if (!skill) throw notFound("Skill");
  if (skill.builtIn) throw new ApiError(403, "builtin_skill", "Built-in skills can't be deleted");
  const usedBy = (await listProjects(c.env.DB, ws)).flatMap((p) =>
    readPipelines(p.pipeline_json).flatMap((pl) => pl.steps.filter((s) => stepSkillIds(s).includes(id)).map((s) => `${p.name}, ${pl.name}: ${s.name || STEP_INFO[s.type].name}`)),
  );
  if (usedBy.length) throw new ApiError(409, "skill_in_use", `Still used by ${usedBy.join(", ")}. Remove it from those steps first`);
  await deleteSkill(c.env.DB, ws, id);
  return c.json({ ok: true });
});

// Media: images and video on a post, stored in R2 under the free-tier guard (lib/media.ts).
// Files can be added or removed until the post goes to the scheduler.
const editableForMedia = async (c: { env: AppEnv["Bindings"]; get: (k: "workspaceId") => string }, postId: string) => {
  const post = await getPost(c.env.DB, c.get("workspaceId"), postId);
  if (!post) throw notFound("Post");
  if (!PRE_SCHEDULER.includes(post.stage)) throw new ApiError(409, "post_locked", `Files can't change on a ${post.stage} post`);
  return post;
};

api.get("/media/usage", async (c) => c.json(await mediaUsage(c.env, c.get("workspaceId"))));

api.get("/posts/:id/media", async (c) => {
  const ws = c.get("workspaceId");
  if (!(await getPost(c.env.DB, ws, c.req.param("id")))) throw notFound("Post");
  return c.json({ media: await listPostMedia(c.env.DB, ws, c.req.param("id")) });
});

api.post("/posts/:id/media", async (c) => {
  const post = await editableForMedia(c, c.req.param("id"));
  const media = await addMediaFromRequest(c.env, c.get("workspaceId"), post.id, c.req.raw, viaOf(c) ?? "me", new URL(c.req.url).origin);
  return c.json({ media }, 201);
});

api.delete("/media/:id", async (c) => {
  const m = await getMedia(c.env.DB, c.get("workspaceId"), c.req.param("id"));
  if (!m) throw notFound("File");
  await editableForMedia(c, m.post_id);
  await removeMediaById(c.env, c.get("workspaceId"), m.id);
  return c.json({ ok: true });
});
