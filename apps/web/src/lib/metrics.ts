import { engagementRate, engagements, type PostMetrics } from "@postline/shared";
import { fmtCount } from "./format";

export const METRIC_LABELS: [keyof PostMetrics, string][] = [
  ["impressions", "Impressions"],
  ["reach", "Reach"],
  ["views", "Views"],
  ["likes", "Reactions"],
  ["replies", "Replies"],
  ["reposts", "Reposts"],
  ["shares", "Shares"],
  ["saves", "Saves"],
  ["clicks", "Clicks"],
];

/** "1.2K impressions, 4.1% engaged", or what the scheduler did report. */
export function metricsLine(m: Partial<PostMetrics> | null | undefined): string {
  if (!m) return "No numbers yet";
  const seen = m.impressions ?? m.views;
  const rate = engagementRate(m);
  const parts = [seen != null ? `${fmtCount(seen)} ${m.impressions != null ? "impressions" : "views"}` : `${fmtCount(engagements(m))} engagements`];
  if (rate != null) parts.push(`${rate}% engaged`);
  return parts.join(", ");
}
