// How a sent post did, as the scheduler reports it. One row per capture
// (about +24h, +72h and +7d after it went out); the latest row is the one shown.

/** Hours after a post went out when the outbox reads its numbers again. */
export const METRIC_CHECKPOINTS_H = [24, 72, 168] as const;

export interface PostMetrics {
  impressions: number | null;
  reach: number | null;
  views: number | null;
  /** Reactions of any kind (likes, hearts, favourites). */
  likes: number | null;
  /** Comments and replies. */
  replies: number | null;
  reposts: number | null;
  shares: number | null;
  clicks: number | null;
  saves: number | null;
}

export const METRIC_KEYS = ["impressions", "reach", "views", "likes", "replies", "reposts", "shares", "clicks", "saves"] as const satisfies readonly (keyof PostMetrics)[];

/** People acting on the post: reactions, replies, reposts, shares, saves and clicks. */
export function engagements(m: Partial<PostMetrics>): number {
  return (m.likes ?? 0) + (m.replies ?? 0) + (m.reposts ?? 0) + (m.shares ?? 0) + (m.saves ?? 0) + (m.clicks ?? 0);
}

/** Engagements per impression, in percent with one decimal. Null without impressions. */
export function engagementRate(m: Partial<PostMetrics>): number | null {
  const seen = m.impressions ?? m.views ?? null;
  if (!seen) return null;
  return Math.round((engagements(m) / seen) * 1000) / 10;
}

/**
 * The checkpoint a post is due for now, or null when it has nothing due:
 * the latest checkpoint that has passed, unless a capture already happened after it.
 */
export function metricsDue(postedAt: string, lastCapturedAt: string | null, now: Date): number | null {
  const sent = Date.parse(postedAt);
  if (Number.isNaN(sent)) return null;
  const passed = METRIC_CHECKPOINTS_H.filter((h) => sent + h * 3_600_000 <= now.getTime());
  const due = passed.at(-1);
  if (due === undefined) return null;
  if (lastCapturedAt && Date.parse(lastCapturedAt) >= sent + due * 3_600_000) return null;
  return due;
}
