import { Hono } from "hono";
import type { AppEnv } from "../env";
import { requireActor } from "../auth/access";
import { skillLookup } from "../db/skills";
import { approvedNeedingMedia } from "../db/posts";
import { computeCoverage, pipelineProblems, projectRulesSchema, readPipelines } from "@postline/shared";
import { notFound } from "../lib/errors";
import { aiReady, fallbackReady, publicConfig, schedulerReady, workspaceTimeZone } from "../lib/config";
import { runnerQueue } from "../db/runs";
import { runnerProblem } from "../lib/runner-health";

// Read-only summaries for the dashboard's Today and Studio screens.
export const views = new Hono<AppEnv>();
views.use("*", requireActor("me", "agent"));

const DAY = 86_400_000;
export const HORIZON_DAYS = 14;

interface ProjectRow { id: string; name: string; slug: string; accent: string; rules_json: string; pipeline_json: string | null }

async function projectsFor(db: D1Database, project: string | undefined): Promise<ProjectRow[]> {
  if (!project || project === "all") {
    return (await db.prepare("SELECT id, name, slug, accent, rules_json, pipeline_json FROM projects WHERE archived_at IS NULL ORDER BY created_at").all<ProjectRow>()).results;
  }
  const row = await db.prepare("SELECT id, name, slug, accent, rules_json, pipeline_json FROM projects WHERE (id = ? OR slug = ?) AND archived_at IS NULL").bind(project, project).first<ProjectRow>();
  if (!row) throw notFound("Project");
  return [row];
}

const perDayOf = (rulesJson: string) => {
  try {
    const n = (JSON.parse(rulesJson) as { cadence?: { perDay?: number } }).cadence?.perDay;
    return n && n > 0 ? n : 1;
  } catch {
    return 1;
  }
};

/** YYYY-MM-DD for a moment, in the display timezone. */
const dateKey = (ms: number, tz: string) => new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(ms);

views.get("/accounts", async (c) => {
  const projects = await projectsFor(c.env.DB, c.req.query("project"));
  const ids = projects.map((p) => p.id);
  const { results } = await c.env.DB.prepare(
    `SELECT id, project_id, platform, handle, scheduler_channel_id FROM social_accounts WHERE active = 1 AND project_id IN (${ids.map(() => "?").join(",")}) ORDER BY created_at`,
  ).bind(...ids).all();
  return c.json({ accounts: results });
});

views.get("/today", async (c) => {
  const projects = await projectsFor(c.env.DB, c.req.query("project"));
  const ids = projects.map((p) => p.id);
  const marks = ids.map(() => "?").join(",");
  const now = Date.now();
  const tz = await workspaceTimeZone(c.env, c.get("workspaceId"));
  const today = dateKey(now, tz);
  const [accounts, queued, counts, review, failed, learning, next, totals, everRun, refused] = await c.env.DB.batch([
    c.env.DB.prepare(`SELECT id, project_id, platform, handle, scheduler_channel_id FROM social_accounts WHERE active = 1 AND project_id IN (${marks}) ORDER BY created_at`).bind(...ids),
    c.env.DB.prepare(`SELECT account_id, scheduled_at FROM posts WHERE project_id IN (${marks}) AND stage = 'scheduled'`).bind(...ids),
    c.env.DB.prepare(`SELECT account_id, stage, COUNT(*) AS n FROM posts WHERE project_id IN (${marks}) AND output = 'post' AND stage IN ('review','approved') GROUP BY account_id, stage`).bind(...ids),
    c.env.DB.prepare(`SELECT COUNT(*) AS n FROM posts WHERE project_id IN (${marks}) AND stage = 'review'`).bind(...ids),
    c.env.DB.prepare(`SELECT id, project_id, kind, error, started_at FROM runs WHERE project_id IN (${marks}) AND status = 'failed' AND json_extract(input_json, '$.skipped') IS NULL AND started_at > ? ORDER BY started_at DESC LIMIT 3`).bind(...ids, new Date(now - 2 * DAY).toISOString()),
    c.env.DB.prepare(`SELECT insight FROM learnings WHERE project_id IN (${marks}) ORDER BY week_of DESC, created_at DESC LIMIT 1`).bind(...ids),
    c.env.DB.prepare(
      `SELECT id, project_id, account_id, format, hook, scheduled_at FROM posts WHERE project_id IN (${marks}) AND stage = 'scheduled' AND scheduled_at >= ? ORDER BY scheduled_at LIMIT 5`,
    ).bind(...ids, new Date(now).toISOString()),
    c.env.DB.prepare(
      `SELECT SUM(CASE WHEN stage = 'scheduled' THEN 1 ELSE 0 END) AS scheduled, ROUND(AVG(CASE WHEN stage = 'review' THEN score END)) AS avg_review FROM posts WHERE project_id IN (${marks})`,
    ).bind(...ids),
    c.env.DB.prepare(`SELECT DISTINCT project_id FROM runs WHERE kind = 'create' AND project_id IN (${marks})`).bind(...ids),
    c.env.DB.prepare(`SELECT COUNT(*) AS n, MAX(send_error) AS error FROM posts WHERE project_id IN (${marks}) AND stage = 'approved' AND send_error IS NOT NULL`).bind(...ids),
  ]);
  const byProject = new Map(projects.map((p) => [p.id, p]));
  const n = (acc: string, stage: string) =>
    (counts!.results as { account_id: string | null; stage: string; n: number }[]).find((r) => r.account_id === acc && r.stage === stage)?.n ?? 0;
  const datesFor = (acc: string) =>
    (queued!.results as { account_id: string | null; scheduled_at: string | null }[])
      .filter((r) => r.account_id === acc)
      .map((r) => (r.scheduled_at ? dateKey(Date.parse(r.scheduled_at), tz) : null));

  type Acc = { id: string; project_id: string; platform: string; handle: string; scheduler_channel_id: string | null };
  const channels = (accounts!.results as Acc[]).map((a) => {
    const p = byProject.get(a.project_id)!;
    // Slots per day come from the project's cadence until the scheduler adapters report real posting slots.
    const input = { today, horizonDays: HORIZON_DAYS, slotsPerDay: perDayOf(p.rules_json), scheduledDates: datesFor(a.id), approvedCount: n(a.id, "approved") };
    const now = computeCoverage(input);
    const withReview = computeCoverage({ ...input, approvedCount: input.approvedCount + n(a.id, "review") });
    return {
      accountId: a.id, projectId: p.id, projectName: p.name, accent: p.accent, platform: a.platform, handle: a.handle,
      days: now.days, coveredUntil: now.coveredUntil,
      _ifApproved: withReview.coveredUntil, _approved: input.approvedCount, _connected: !!a.scheduler_channel_id,
    };
  });

  // The headline is the channel that runs out first. A channel with a gap today makes it null.
  const earliest = (vals: (string | null)[]) => (vals.length === 0 || vals.includes(null) ? null : [...(vals as string[])].sort()[0]!);
  const needs = [
    ...channels.filter((ch) => !ch._connected && ch._approved > 0).map((ch) => ({
      kind: "unconnected", title: `${ch.projectName} ${ch.handle} isn't connected to your scheduler`,
      detail: `${ch._approved} approved ${ch._approved === 1 ? "post" : "posts"} can't be scheduled`, href: `/p/${byProject.get(ch.projectId)!.slug}/settings`, action: "Connect",
    })),
    ...(failed!.results as { id: string; project_id: string; kind: string; error: string | null }[]).map((r) => ({
      kind: "run_failed",
      title: r.kind === "weekly"
        ? `The weekly review for ${byProject.get(r.project_id)?.name ?? "a project"} didn't run`
        : `A research run for ${byProject.get(r.project_id)?.name ?? "a project"} failed`,
      detail: r.error ?? "No reason given", href: `/p/${byProject.get(r.project_id)?.slug ?? "all"}/make?tab=live&runlog=${r.id}`, action: "Look",
    })),
  ];

  // Setup steps that were skipped stay here until they are done.
  const config = await publicConfig(c.env, c.get("workspaceId"));

  // A new project's path to its first drafts: finish the pipeline, then try it once.
  const skills = await skillLookup(c.env.DB, c.get("workspaceId"));
  const ran = new Set((everRun!.results as { project_id: string }[]).map((r) => r.project_id));
  for (const p of projects) {
    const rules = projectRulesSchema.safeParse(JSON.parse(p.rules_json));
    if (!rules.success) continue;
    // Each pipeline that can't run yet, named when the project has several.
    const pipelines = readPipelines(p.pipeline_json);
    const notReady = pipelines.flatMap((pl) => pipelineProblems(pl, rules.data, skills.has).slice(0, 1).map((problem) => ({ pl, problem })));
    let askedSettings = false;
    for (const { pl, problem } of notReady) {
      const settings = problem.message.includes("project settings");
      // A missing project setting is one fix for every pipeline, so it shows once.
      if (settings && askedSettings) continue;
      askedSettings ||= settings;
      needs.push({
        kind: "pipeline_not_ready", title: pipelines.length > 1 && !settings ? `${p.name}: ${pl.name} isn't ready` : `${p.name}'s recipe isn't ready`, detail: problem.message,
        href: `/p/${p.slug}/${settings ? "settings?tab=project" : `make?tab=recipes&pipeline=${pl.id}`}`, action: settings ? "Add" : "Fix",
      });
    }
    if (notReady.length) continue;
    if (!ran.has(p.id) && aiReady(config)) {
      needs.push({
        kind: "first_run", title: `Try ${p.name}'s recipe`, detail: "A test run writes one draft, so you see what Claude makes before it runs for real",
        href: `/p/${p.slug}/make?tab=recipes`, action: "Open",
      });
    }
  }
  const r0 = refused!.results[0] as { n: number; error: string | null } | undefined;
  if (r0 && r0.n > 0) {
    needs.unshift({
      kind: "send_failed", title: `Your scheduler refused ${r0.n} approved ${r0.n === 1 ? "post" : "posts"}`,
      detail: `${r0.error ?? "No reason given"}. Trying again every hour`, href: `/p/${c.req.query("project") ?? "all"}/plan?view=board`, action: "Look",
    });
  }
  // Approved image or video posts with no file never leave: the outbox skips them.
  const noMedia = await approvedNeedingMedia(c.env.DB, c.get("workspaceId"), ids);
  if (noMedia.n > 0) {
    const slug = projects.length === 1 ? projects[0]!.slug : (byProject.get(noMedia.project_id ?? "")?.slug ?? "all");
    needs.unshift({
      kind: "needs_media", title: `${noMedia.n} approved ${noMedia.n === 1 ? "post needs" : "posts need"} media: won't be sent`,
      detail: "Image and video posts go to your scheduler only with their file. Add it, or send them back", href: `/p/${slug}/plan?view=board`, action: "Look",
    });
  }
  // Matched, approved posts only leave once the owner turns sending on.
  const waiting = channels.filter((ch) => ch._connected).reduce((sum, ch) => sum + ch._approved, 0);
  if (schedulerReady(config) && !config.scheduler.autoSend && waiting > 0) {
    needs.push({
      kind: "auto_send_off", title: `${waiting} approved ${waiting === 1 ? "post is" : "posts are"} waiting to go to your scheduler`,
      detail: "Turn on sending and they go to your scheduler's queue within the hour", href: "/p/all/settings#scheduler", action: "Turn on",
    });
  }
  const cantStart = await runsCantStart(c.env, c.get("workspaceId"), config, projects, now);
  if (cantStart) needs.unshift(cantStart);
  if (!schedulerReady(config)) {
    needs.unshift({ kind: "setup_scheduler", title: "Connect your scheduler", detail: "Approved posts wait here until a scheduler can post them", href: "/p/all/settings#scheduler", action: "Connect" });
  }
  if (!aiReady(config)) {
    needs.unshift({ kind: "setup_ai", title: "Run Claude on your computer", detail: "Claude researches and drafts on the Claude plan you already have, through the runner on your computer", href: "/p/all/settings#ai", action: "Set up" });
  }

  const t = totals!.results[0] as { scheduled: number | null; avg_review: number | null } | undefined;
  // Empty slots across every channel in the horizon: what the stat tile calls gaps.
  const gaps = channels.reduce((sum, ch) => sum + ch.days.reduce((s2, d) => s2 + Math.max(0, d.slots - d.scheduled - d.approved), 0), 0);

  return c.json({
    today,
    stats: { review: (review!.results[0] as { n: number } | undefined)?.n ?? 0, scheduled: t?.scheduled ?? 0, avgScore: t?.avg_review ?? null, gaps },
    coveredUntil: earliest(channels.map((ch) => ch.coveredUntil)),
    ifApproved: earliest(channels.map((ch) => ch._ifApproved)),
    reviewCount: (review!.results[0] as { n: number } | undefined)?.n ?? 0,
    channels: channels.map(({ _ifApproved, _approved, _connected, ...ch }) => ch),
    needs,
    nextUp: next!.results,
    learning: (learning!.results[0] as { insight: string } | undefined)?.insight ?? null,
    horizonDays: HORIZON_DAYS,
  });
});

/**
 * "Runs can't start": the local engine's runner is offline while a run waits
 * for it, or while a schedule or top-up is on. Names the scheduled run the
 * cron skipped last, since each pipeline of a project schedules on its own.
 */
async function runsCantStart(env: AppEnv["Bindings"], ws: string, config: Awaited<ReturnType<typeof publicConfig>>, projects: ProjectRow[], now: number) {
  if (config.ai.engine !== "local") return null;
  const pipelines = projects.flatMap((p) => readPipelines(p.pipeline_json).map((pl) => ({ p, pl })));
  const scheduled = pipelines.some(({ pl }) => pl.schedule.enabled || pl.keepDays > 0);
  const queue = await runnerQueue(env.DB, ws, projects.map((p) => p.id), now);
  const problem = runnerProblem({ engine: config.ai.engine, lastSeen: config.ai.localSeen, now, waitingRuns: queue.waiting, scheduled, fallbackReady: fallbackReady(config) });
  if (!problem && (!queue.skipped || fallbackReady(config))) return null;
  // A skip shows until the runner is back.
  if (!problem && config.ai.localSeen && Date.parse(config.ai.localSeen) > Date.parse(queue.skipped!.started_at)) return null;
  const seen = config.ai.localSeen
    ? `The runner on your computer last checked in ${new Intl.DateTimeFormat("en-GB", { timeZone: await workspaceTimeZone(env, ws), day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(Date.parse(config.ai.localSeen))}`
    : "The runner on your computer hasn't checked in yet";
  const skipped = queue.skipped && pipelines.find(({ p, pl }) => p.id === queue.skipped!.project_id && pl.id === (queue.skipped!.pipeline_id ?? "main"));
  const what = problem === "waiting"
    ? `${queue.waiting} ${queue.waiting === 1 ? "run is" : "runs are"} waiting. `
    : skipped
      ? `Skipped the scheduled run of ${skipped.p.name}${readPipelines(skipped.p.pipeline_json).length > 1 ? `: ${skipped.pl.name}` : ""}. `
      : "Scheduled runs will be skipped. ";
  return {
    kind: "runs_cant_start", title: "Runs can't start",
    detail: `${what}${seen}. Start the runner, or switch engine`, href: "/p/all/settings#ai", action: "Fix",
  };
}

/** What the agents are doing right now, for the status pill at the top of every screen. */
views.get("/activity", async (c) => {
  const projects = await projectsFor(c.env.DB, c.req.query("project"));
  const ids = projects.map((p) => p.id);
  const marks = ids.map(() => "?").join(",");
  const since = new Date(Date.now() - 2 * 3_600_000).toISOString();
  const [active, review] = await c.env.DB.batch([
    c.env.DB.prepare(
      `SELECT id, project_id, kind, status, started_at, session_url FROM runs WHERE project_id IN (${marks}) AND status IN ('requested','running') AND started_at > ? ORDER BY started_at`,
    ).bind(...ids, since),
    c.env.DB.prepare(`SELECT COUNT(*) AS n FROM posts WHERE project_id IN (${marks}) AND stage = 'review'`).bind(...ids),
  ]);
  const names = new Map(projects.map((p) => [p.id, p]));
  return c.json({
    runs: (active!.results as { id: string; project_id: string; kind: string; status: string; started_at: string; session_url: string | null }[]).map((r) => ({
      ...r, projectName: names.get(r.project_id)?.name ?? "", projectSlug: names.get(r.project_id)?.slug ?? "all",
    })),
    reviewCount: (review!.results[0] as { n: number } | undefined)?.n ?? 0,
  });
});

views.get("/studio", async (c) => {
  const [p] = await projectsFor(c.env.DB, c.req.query("project") ?? "all");
  if (!p || c.req.query("project") === "all" || !c.req.query("project")) throw notFound("Project");
  const [stages, designer, sentBack, runs, learnings, waiting] = await c.env.DB.batch([
    c.env.DB.prepare("SELECT stage, COUNT(*) AS n FROM posts WHERE project_id = ? GROUP BY stage").bind(p.id),
    c.env.DB.prepare(
      "SELECT COUNT(*) AS n FROM posts p WHERE p.project_id = ? AND p.stage IN ('draft','scored') AND p.format IN ('image','video','carousel') AND NOT EXISTS (SELECT 1 FROM media m WHERE m.post_id = p.id)",
    ).bind(p.id),
    c.env.DB.prepare("SELECT COUNT(*) AS n FROM posts WHERE project_id = ? AND stage = 'draft' AND review_note IS NOT NULL").bind(p.id),
    c.env.DB.prepare("SELECT * FROM runs WHERE project_id = ? ORDER BY started_at DESC LIMIT 10").bind(p.id),
    c.env.DB.prepare("SELECT COUNT(*) AS n FROM learnings WHERE project_id = ?").bind(p.id),
    // Approved scripts, clip picks and reels stay in Postline, so only posts wait for a slot.
    c.env.DB.prepare("SELECT COUNT(*) AS n FROM posts WHERE project_id = ? AND stage = 'approved' AND output = 'post'").bind(p.id),
  ]);
  const s = (k: string) => (stages!.results as { stage: string; n: number }[]).find((r) => r.stage === k)?.n ?? 0;
  const one = (r: D1Result | undefined) => (r!.results[0] as { n: number } | undefined)?.n ?? 0;
  const runRows = runs!.results as { status: string; started_at: string }[];
  const active = runRows.find((r) => ["requested", "running"].includes(r.status) && Date.parse(r.started_at) > Date.now() - 2 * 3_600_000) ?? null;
  return c.json({
    counts: {
      researcher: s("research"), writer: s("draft"), designer: one(designer), critic: s("scored"),
      you: s("review"), scheduler: one(waiting) + s("scheduled"), analyst: s("posted"),
    },
    sentBack: one(sentBack),
    waitingForSlot: one(waiting),
    activeRun: active,
    runs: runRows,
    learnings: one(learnings),
  });
});
