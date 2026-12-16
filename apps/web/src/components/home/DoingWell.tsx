import type { CSSProperties } from "react";
import type { MetricsRow, Project } from "../../lib/api";
import { accentVar } from "../ui";
import "./home.css";

export interface Standout { row: MetricsRow; ratio: number; measure: "views" | "impressions" | "engagements" }

const reachOf = (r: MetricsRow) => r.views ?? r.impressions ?? null;

/**
 * Posts that beat your usual: each post's views (or impressions) against the median of the measured
 * posts. Up to `n` posts at 1.2x or more, best first. Needs at least three measured posts.
 */
export function standouts(rows: MetricsRow[], n = 2): Standout[] {
  const measured = rows.filter((r) => (reachOf(r) ?? 0) > 0);
  if (measured.length < 3) return [];
  const sorted = measured.map((r) => reachOf(r)!).sort((a, b) => a - b);
  const mid = sorted.length / 2;
  const median = sorted.length % 2 ? sorted[Math.floor(mid)]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
  if (median <= 0) return [];
  return measured
    .map((row): Standout => ({ row, ratio: reachOf(row)! / median, measure: row.views !== null ? "views" : "impressions" }))
    .filter((s) => s.ratio >= 1.2)
    .sort((a, b) => b.ratio - a.ratio)
    .slice(0, n);
}

/** "2.4x your usual views", with the post's hook. Tapping one opens the post. */
export function DoingWell({ items, projects, onOpen }: { items: Standout[]; projects: Project[]; onOpen: (id: string) => void }) {
  return (
    <div className="pl-well" role="list">
      {items.map((s) => (
        <button key={s.row.postId} type="button" role="listitem" className="pl-well__row" onClick={() => onOpen(s.row.postId)}>
          <span className="pl-well__swatch" style={{ "--dot": accentVar(projects.find((p) => p.id === s.row.projectId)?.accent ?? "1") } as CSSProperties} aria-hidden="true" />
          <b>{s.ratio.toFixed(1)}×</b>
          <span className="pl-well__what">
            <small>your usual {s.measure}</small>
            <span>{s.row.hook}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
