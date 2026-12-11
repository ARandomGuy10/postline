import { engagementRate, ulid } from "@postline/shared";

// Weekly learnings: 1-3 short findings per project, each with the posts that
// show it. The weekly run writes them; every create run reads the latest ten.

export interface LearningRow {
  id: string;
  project_id: string;
  week_of: string;
  insight: string;
  evidence_json: string | null;
  created_at: string;
}

/** A learning run needs at least this many posted posts with numbers. */
export const LEARNING_MIN_POSTS = 5;

/** One posted post, compact, for the weekly review. */
export interface ResultLine {
  postId: string;
  pipeline: string | null;
  format: string;
  hook: string;
  angle: string | null;
  length: number;
  score: number | null;
  postedAt: string;
  impressions: number | null;
  engagementRate: number | null;
}

/** Posted posts of a project with their latest numbers, newest first (at most 60, last 90 days). */
export async function resultsTable(db: D1Database, ws: string, projectId: string, now = new Date()): Promise<ResultLine[]> {
  const since = new Date(now.getTime() - 90 * 86_400_000).toISOString();
  const { results } = await db
    .prepare(
      `SELECT p.id, p.pipeline_id, p.format, p.hook, p.body, p.score, p.posted_at, json_extract(p.research_json, '$.angle') AS angle,
              m.impressions, m.views, m.likes, m.replies, m.reposts, m.shares, m.saves, m.clicks
       FROM posts p
       JOIN metrics m ON m.post_id = p.id AND m.captured_at = (SELECT MAX(captured_at) FROM metrics x WHERE x.post_id = p.id)
       WHERE p.workspace_id = ? AND p.project_id = ? AND p.stage = 'posted' AND p.posted_at >= ?
       ORDER BY p.posted_at DESC LIMIT 60`,
    )
    .bind(ws, projectId, since)
    .all<Record<string, string | number | null>>();
  return results.map((r) => ({
    postId: String(r.id),
    pipeline: (r.pipeline_id as string | null) ?? null,
    format: String(r.format),
    hook: String(r.hook ?? "").slice(0, 140),
    angle: r.angle ? String(r.angle).slice(0, 140) : null,
    length: String(r.body ?? "").length,
    score: (r.score as number | null) ?? null,
    postedAt: String(r.posted_at),
    impressions: (r.impressions as number | null) ?? (r.views as number | null) ?? null,
    engagementRate: engagementRate(r as never),
  }));
}

/** Projects of every workspace with enough measured posts for a weekly review. */
export async function projectsReadyToLearn(db: D1Database): Promise<{ id: string; workspace_id: string; name: string }[]> {
  const { results } = await db
    .prepare(
      `SELECT pr.id, pr.workspace_id, pr.name FROM projects pr
       WHERE pr.archived_at IS NULL AND (
         SELECT COUNT(DISTINCT p.id) FROM posts p JOIN metrics m ON m.post_id = p.id
         WHERE p.project_id = pr.id AND p.workspace_id = pr.workspace_id AND p.stage = 'posted'
       ) >= ?`,
    )
    .bind(LEARNING_MIN_POSTS)
    .all<{ id: string; workspace_id: string; name: string }>();
  return results;
}

/** True when this project had a weekly run started since `since`. */
export async function weeklyRunSince(db: D1Database, ws: string, projectId: string, since: Date): Promise<boolean> {
  return !!(await db
    .prepare("SELECT 1 FROM runs WHERE workspace_id = ? AND project_id = ? AND kind = 'weekly' AND started_at > ? LIMIT 1")
    .bind(ws, projectId, since.toISOString())
    .first());
}

export interface NewLearning { insight: string; evidence: string[] }

/**
 * Saves a week's learnings. Evidence ids that aren't posted posts of this
 * project are dropped, so a learning can only point at real results.
 */
export async function addLearnings(db: D1Database, ws: string, projectId: string, weekOf: string, items: NewLearning[]): Promise<LearningRow[]> {
  const ids = [...new Set(items.flatMap((i) => i.evidence))];
  const valid = new Set<string>();
  if (ids.length) {
    const { results } = await db
      .prepare(`SELECT id FROM posts WHERE workspace_id = ? AND project_id = ? AND stage = 'posted' AND id IN (${ids.map(() => "?").join(",")})`)
      .bind(ws, projectId, ...ids)
      .all<{ id: string }>();
    for (const r of results) valid.add(r.id);
  }
  const now = new Date().toISOString();
  const rows: LearningRow[] = items.map((i) => ({
    id: ulid(),
    project_id: projectId,
    week_of: weekOf,
    insight: i.insight,
    evidence_json: JSON.stringify(i.evidence.filter((e) => valid.has(e))),
    created_at: now,
  }));
  if (rows.length) {
    await db.batch(
      rows.map((r) =>
        db
          .prepare("INSERT INTO learnings (id, workspace_id, project_id, week_of, insight, evidence_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
          .bind(r.id, ws, r.project_id, r.week_of, r.insight, r.evidence_json, r.created_at),
      ),
    );
  }
  return rows;
}

/** Latest learnings, of one project or of every project. */
export async function listLearnings(db: D1Database, ws: string, projectId?: string, limit = 20): Promise<LearningRow[]> {
  const stmt = projectId
    ? db.prepare("SELECT id, project_id, week_of, insight, evidence_json, created_at FROM learnings WHERE workspace_id = ? AND project_id = ? ORDER BY week_of DESC, created_at DESC LIMIT ?").bind(ws, projectId, limit)
    : db.prepare("SELECT id, project_id, week_of, insight, evidence_json, created_at FROM learnings WHERE workspace_id = ? ORDER BY week_of DESC, created_at DESC LIMIT ?").bind(ws, limit);
  return (await stmt.all<LearningRow>()).results;
}

/** Monday of the week `now` falls in (UTC date), the `week_of` of learnings written now. */
export function weekOf(now = new Date()): string {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}
