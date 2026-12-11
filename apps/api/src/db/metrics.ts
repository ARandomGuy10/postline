import { METRIC_KEYS, engagementRate, engagements, metricsDue, type PostMetrics } from "@postline/shared";

// Metrics the outbox reads from the scheduler: one row per capture.

export interface MetricsRow extends PostMetrics {
  post_id: string;
  captured_at: string;
}

const COLS = METRIC_KEYS.join(", ");

/** Stop reading numbers for a post this long after it went out. */
const MAX_AGE_DAYS = 30;

/**
 * Posted posts whose next metrics checkpoint (+24h, +72h, +7d) has passed
 * without a capture after it, oldest checkpoint first.
 */
export async function postsDueForMetrics(db: D1Database, ws: string, now: Date, limit: number): Promise<{ id: string; scheduler_post_id: string }[]> {
  const oldest = new Date(now.getTime() - MAX_AGE_DAYS * 86_400_000).toISOString();
  const { results } = await db
    .prepare(
      `SELECT p.id, p.scheduler_post_id, p.posted_at, (SELECT MAX(captured_at) FROM metrics m WHERE m.post_id = p.id) AS last
       FROM posts p
       WHERE p.workspace_id = ? AND p.stage = 'posted' AND p.scheduler_post_id IS NOT NULL AND p.posted_at IS NOT NULL AND p.posted_at >= ?
       ORDER BY p.posted_at LIMIT 500`,
    )
    .bind(ws, oldest)
    .all<{ id: string; scheduler_post_id: string; posted_at: string; last: string | null }>();
  return results
    .filter((r) => metricsDue(r.posted_at, r.last, now) !== null)
    .slice(0, limit)
    .map(({ id, scheduler_post_id }) => ({ id, scheduler_post_id }));
}

export async function insertMetrics(db: D1Database, ws: string, postId: string, m: PostMetrics, capturedAt: string): Promise<void> {
  await db
    .prepare(`INSERT OR REPLACE INTO metrics (workspace_id, post_id, captured_at, ${COLS}) VALUES (?, ?, ?, ${METRIC_KEYS.map(() => "?").join(", ")})`)
    .bind(ws, postId, capturedAt, ...METRIC_KEYS.map((k) => m[k] ?? null))
    .run();
}

/** Every capture of one post, oldest first. */
export async function metricsForPost(db: D1Database, ws: string, postId: string): Promise<MetricsRow[]> {
  const { results } = await db
    .prepare(`SELECT post_id, captured_at, ${COLS} FROM metrics WHERE workspace_id = ? AND post_id = ? ORDER BY captured_at`)
    .bind(ws, postId)
    .all<MetricsRow>();
  return results;
}

/** The latest capture of each of these posts. */
export async function latestMetrics(db: D1Database, ws: string, postIds: string[]): Promise<Map<string, MetricsRow>> {
  const out = new Map<string, MetricsRow>();
  if (!postIds.length) return out;
  const { results } = await db
    .prepare(
      `SELECT m.post_id, m.captured_at, ${METRIC_KEYS.map((k) => `m.${k}`).join(", ")} FROM metrics m
       WHERE m.workspace_id = ? AND m.post_id IN (${postIds.map(() => "?").join(",")})
         AND m.captured_at = (SELECT MAX(captured_at) FROM metrics x WHERE x.post_id = m.post_id)`,
    )
    .bind(ws, ...postIds)
    .all<MetricsRow>();
  for (const r of results) out.set(r.post_id, r);
  return out;
}

export interface MetricsQuery {
  /** Project id (already resolved), or undefined for every project. */
  projectId?: string;
  /** ISO dates, inclusive, on posted_at. */
  from?: string;
  to?: string;
  limit?: number;
}

export interface MetricsReportRow extends PostMetrics {
  postId: string;
  projectId: string;
  pipelineId: string | null;
  format: string;
  hook: string;
  score: number | null;
  postedAt: string;
  url: string | null;
  capturedAt: string | null;
  engagements: number;
  engagementRate: number | null;
}

/** Posted posts in a date range with their latest numbers, plus totals. */
export async function metricsReport(db: D1Database, ws: string, q: MetricsQuery) {
  const where = ["p.workspace_id = ?", "p.stage = 'posted'", "p.posted_at IS NOT NULL"];
  const args: unknown[] = [ws];
  if (q.projectId) { where.push("p.project_id = ?"); args.push(q.projectId); }
  if (q.from) { where.push("p.posted_at >= ?"); args.push(q.from); }
  if (q.to) { where.push("p.posted_at <= ?"); args.push(q.to.length === 10 ? `${q.to}T23:59:59.999Z` : q.to); }
  const { results } = await db
    .prepare(
      `SELECT p.id, p.project_id, p.pipeline_id, p.format, p.hook, p.score, p.posted_at, p.platform_url, m.captured_at,
              ${METRIC_KEYS.map((k) => `m.${k}`).join(", ")}
       FROM posts p
       LEFT JOIN metrics m ON m.post_id = p.id AND m.captured_at = (SELECT MAX(captured_at) FROM metrics x WHERE x.post_id = p.id)
       WHERE ${where.join(" AND ")}
       ORDER BY p.posted_at DESC LIMIT ?`,
    )
    .bind(...args, Math.min(q.limit ?? 200, 500))
    .all<PostMetrics & { id: string; project_id: string; pipeline_id: string | null; format: string; hook: string; score: number | null; posted_at: string; platform_url: string | null; captured_at: string | null }>();
  const rows: MetricsReportRow[] = results.map((r) => ({
    postId: r.id,
    projectId: r.project_id,
    pipelineId: r.pipeline_id,
    format: r.format,
    hook: r.hook,
    score: r.score,
    postedAt: r.posted_at,
    url: r.platform_url,
    capturedAt: r.captured_at,
    ...Object.fromEntries(METRIC_KEYS.map((k) => [k, r[k] ?? null])) as unknown as PostMetrics,
    engagements: engagements(r),
    engagementRate: engagementRate(r),
  }));
  const measured = rows.filter((r) => r.capturedAt);
  const sum = (k: keyof PostMetrics) => measured.reduce((n, r) => n + (r[k] ?? 0), 0);
  const totals = {
    posts: rows.length,
    measured: measured.length,
    impressions: sum("impressions"),
    engagements: measured.reduce((n, r) => n + r.engagements, 0),
    engagementRate: null as number | null,
  };
  totals.engagementRate = totals.impressions ? Math.round((totals.engagements / totals.impressions) * 1000) / 10 : null;
  return { totals, posts: rows };
}
