import type { Channel } from "../../lib/api";
import "./home.css";

export interface WeekDay { date: string; out: number; gap: boolean }

/**
 * The next `days` days across every account: how many posts are scheduled or approved for each day,
 * and whether any account has an empty slot on it.
 */
export function weekOf(channels: Channel[], days = 7): WeekDay[] {
  const byDate = new Map<string, WeekDay>();
  for (const c of channels) {
    for (const d of c.days.slice(0, days)) {
      const w = byDate.get(d.date) ?? { date: d.date, out: 0, gap: false };
      w.out += d.scheduled + d.approved;
      if (d.slots > d.scheduled + d.approved) w.gap = true;
      byDate.set(d.date, w);
    }
  }
  return [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date)).slice(0, days);
}

const weekday = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" });

/** One tile per day: "2 out", or "Fill" in the accent when a slot is empty (starts a run). */
export function WeekStrip({ week, today, onFill }: { week: WeekDay[]; today: string; onFill: () => void }) {
  return (
    <div className="pl-week7" role="list">
      {week.map((d) => {
        const label = d.date === today ? "Today" : weekday(d.date);
        return d.gap ? (
          <button key={d.date} type="button" role="listitem" className="pl-week7__day" data-gap="" onClick={onFill} aria-label={`${label}: ${d.out} out, empty slot. Start a run to fill it`}>
            <small>{label}</small>
            <span>+ Fill</span>
          </button>
        ) : (
          <span key={d.date} role="listitem" className="pl-week7__day" data-today={d.date === today ? "" : undefined}>
            <small>{label}</small>
            <span>{d.out}<small> out</small></span>
          </span>
        );
      })}
    </div>
  );
}
