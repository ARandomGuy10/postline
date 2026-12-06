import type { ReactNode } from "react";
import "./StatTile.css";

/** A row of small number tiles under a page's answer. */
export function StatTiles({ label, children }: { label: string; children: ReactNode }) {
  return <section className="pl-stats" aria-label={label}>{children}</section>;
}

/** One number with its label; `tone` colours the number when it needs attention. */
export function StatTile({ label, value, unit, tone, hint }: { label: string; value: ReactNode; unit?: string; tone?: "accent" | "positive"; hint?: string }) {
  return (
    <div className="pl-stat" title={hint}>
      <span className="pl-stat__label">{label}</span>
      <b className="pl-stat__value" data-tone={tone}>{value}{unit && <small>{unit}</small>}</b>
    </div>
  );
}
