import { Hono } from "hono";
import type { AppEnv } from "../env";
import { requireActor } from "../auth/access";
import { notFound } from "../lib/errors";

// Read-only summaries for the dashboard's Today and Studio screens.
export const views = new Hono<AppEnv>();
views.use("*", requireActor("me"));

const DAY = 86_400_000;
export const HORIZON_DAYS = 14;

interface ProjectRow { id: string; name: string; slug: string; accent: string; rules_json: string }

async function projectsFor(db: D1Database, project: string | undefined): Promise<ProjectRow[]> {
  if (!project || project === "all") {
    return (await db.prepare("SELECT id, name, slug, accent, rules_json FROM projects WHERE archived_at IS NULL ORDER BY created_at").all<ProjectRow>()).results;
  }
  const row = await db.prepare("SELECT id, name, slug, accent, rules_json FROM projects WHERE (id = ? OR slug = ?) AND archived_at IS NULL").bind(project, project).first<ProjectRow>();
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

/** Last day covered, counting today as day 1. Null when nothing covers today. */
const untilFrom = (now: number, days: number) => (days > 0 ? new Date(now + (days - 1) * DAY).toISOString() : null);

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
  const [accounts, counts, review, failed, learning] = await c.env.DB.batch([
    c.env.DB.prepare(`SELECT id, project_id, platform, handle, scheduler_channel_id FROM social_accounts WHERE active = 1 AND project_id IN (${marks}) ORDER BY created_at`).bind(...ids),
    c.env.DB.prepare(`SELECT account_id, stage, COUNT(*) AS n FROM posts WHERE project_id IN (${marks}) AND stage IN ('review','approved','scheduled') GROUP BY account_id, stage`).bind(...ids),
    c.env.DB.prepare(`SELECT COUNT(*) AS n FROM posts WHERE project_id IN (${marks}) AND stage = 'review'`).bind(...ids),
    c.env.DB.prepare(`SELECT id, project_id, error, started_at FROM runs WHERE project_id IN (${marks}) AND status = 'failed' AND started_at > ? ORDER BY started_at DESC LIMIT 3`).bind(...ids, new Date(now - 2 * DAY).toISOString()),
    c.env.DB.prepare(`SELECT insight FROM learnings WHERE project_id IN (${marks}) ORDER BY week_of DESC, created_at DESC LIMIT 1`).bind(...ids),
  ]);
  const byProject = new Map(projects.map((p) => [p.id, p]));
  const n = (acc: string, stage: string) =>
    (counts!.results as { account_id: string | null; stage: string; n: number }[]).find((r) => r.account_id === acc && r.stage === stage)?.n ?? 0;

  type Acc = { id: string; project_id: string; platform: string; handle: string; scheduler_channel_id: string | null };
  const channels = (accounts!.results as Acc[]).map((a) => {
    const p = byProject.get(a.project_id)!;
    const perDay = perDayOf(p.rules_json);
    const scheduled = n(a.id, "scheduled");
    const approved = n(a.id, "approved");
    const queuedDays = Math.floor(scheduled / perDay);
    const approvedDays = Math.floor((scheduled + approved) / perDay) - queuedDays;
    const withReview = Math.floor((scheduled + approved + n(a.id, "review")) / perDay);
    return {
      accountId: a.id, projectId: p.id, projectName: p.name, accent: p.accent, platform: a.platform, handle: a.handle,
      queuedDays, approvedDays, until: untilFrom(now, queuedDays + approvedDays) ?? new Date(now - DAY).toISOString(),
      covered: queuedDays + approvedDays, withReview, approved, connected: !!a.scheduler_channel_id,
    };
  });

  const minDays = (k: "covered" | "withReview") => (channels.length ? Math.min(...channels.map((ch) => ch[k])) : 0);
  const needs = [
    ...channels.filter((ch) => !ch.connected && ch.approved > 0).map((ch) => ({
      kind: "unconnected", title: `${ch.projectName} ${ch.handle} isn't connected to your scheduler`,
      detail: `${ch.approved} approved ${ch.approved === 1 ? "post" : "posts"} can't be scheduled`, href: `/p/${byProject.get(ch.projectId)!.slug}/settings`, action: "Connect",
    })),
    ...(failed!.results as { project_id: string; error: string | null }[]).map((r) => ({
      kind: "run_failed", title: `A research run for ${byProject.get(r.project_id)?.name ?? "a project"} failed`,
      detail: r.error ?? "No reason given", href: `/p/${byProject.get(r.project_id)?.slug ?? "all"}/studio`, action: "Look",
    })),
  ];

  return c.json({
    coveredUntil: channels.length ? untilFrom(now, minDays("covered")) : null,
    ifApproved: channels.length ? untilFrom(now, minDays("withReview")) : null,
    reviewCount: (review!.results[0] as { n: number } | undefined)?.n ?? 0,
    channels: channels.map(({ covered: _c, withReview: _w, approved: _a, connected: _x, ...ch }) => ch),
    needs,
    learning: (learning!.results[0] as { insight: string } | undefined)?.insight ?? null,
    horizonDays: HORIZON_DAYS,
  });
});

views.get("/studio", async (c) => {
  const [p] = await projectsFor(c.env.DB, c.req.query("project") ?? "all");
  if (!p || c.req.query("project") === "all" || !c.req.query("project")) throw notFound("Project");
  const [stages, designer, sentBack, runs, learnings] = await c.env.DB.batch([
    c.env.DB.prepare("SELECT stage, COUNT(*) AS n FROM posts WHERE project_id = ? GROUP BY stage").bind(p.id),
    c.env.DB.prepare(
      "SELECT COUNT(*) AS n FROM posts p WHERE p.project_id = ? AND p.stage IN ('draft','scored') AND p.format IN ('image','video','carousel') AND NOT EXISTS (SELECT 1 FROM media m WHERE m.post_id = p.id)",
    ).bind(p.id),
    c.env.DB.prepare("SELECT COUNT(*) AS n FROM posts WHERE project_id = ? AND stage = 'draft' AND review_note IS NOT NULL").bind(p.id),
    c.env.DB.prepare("SELECT * FROM runs WHERE project_id = ? ORDER BY started_at DESC LIMIT 10").bind(p.id),
    c.env.DB.prepare("SELECT COUNT(*) AS n FROM learnings WHERE project_id = ?").bind(p.id),
  ]);
  const s = (k: string) => (stages!.results as { stage: string; n: number }[]).find((r) => r.stage === k)?.n ?? 0;
  const one = (r: D1Result | undefined) => (r!.results[0] as { n: number } | undefined)?.n ?? 0;
  const runRows = runs!.results as { status: string; started_at: string }[];
  const active = runRows.find((r) => ["requested", "running"].includes(r.status) && Date.parse(r.started_at) > Date.now() - 2 * 3_600_000) ?? null;
  return c.json({
    counts: {
      researcher: s("research"), writer: s("draft"), designer: one(designer), critic: s("scored"),
      you: s("review"), scheduler: s("approved") + s("scheduled"), analyst: s("posted"),
    },
    sentBack: one(sentBack),
    waitingForSlot: s("approved"),
    activeRun: active,
    runs: runRows,
    learnings: one(learnings),
  });
});
