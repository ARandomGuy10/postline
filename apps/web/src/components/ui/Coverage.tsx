import type { CSSProperties } from "react";
import type { Channel } from "../../lib/api";
import { fmtDay } from "../../lib/format";
import { ProjectDot } from "./Misc";
import "./Coverage.css";

const PLATFORMS: Record<string, string> = { x: "X", instagram: "Instagram", tiktok: "TikTok", linkedin: "LinkedIn", threads: "Threads" };
export const platformName = (p: string) => PLATFORMS[p] ?? p;

const dayNum = (date: string) => Number(date.slice(8, 10));

/**
 * One row per channel, one cell per day, one block per posting slot.
 * Solid: in your scheduler. Outlined: approved, waiting for the scheduler. Hatched: empty slot.
 */
export function Coverage({ channels, showProject }: { channels: Channel[]; showProject: boolean }) {
  const first = channels.reduce<string | null>((m, c) => (c.coveredUntil && (!m || c.coveredUntil < m) ? c.coveredUntil : m), null);
  const dates = channels[0]?.days.map((d) => d.date) ?? [];
  return (
    <div className="pl-cov" style={{ "--days": dates.length } as CSSProperties}>
      <div className="pl-cov__axis" aria-hidden="true">
        <span />
        <div className="pl-cov__days">{dates.map((d, i) => <span key={d} title={fmtDay(d)}>{i === 0 ? "Today" : dayNum(d)}</span>)}</div>
        <span />
      </div>
      {channels.map((c) => {
        const gaps = c.days.reduce((n, d) => n + (d.slots - d.scheduled - d.approved), 0);
        return (
          <div className="pl-cov__row" key={c.accountId}>
            <span className="pl-cov__lab" title={`${c.projectName} ${c.handle}`}>
              <ProjectDot accent={c.accent} />
              {showProject ? `${c.projectName} · ${platformName(c.platform)}` : `${platformName(c.platform)} ${c.handle}`}
            </span>
            <div className="pl-cov__days" role="img" aria-label={`${platformName(c.platform)}: covered ${c.coveredUntil ? `until ${fmtDay(c.coveredUntil)}` : "not even today"}, ${gaps} empty slots in the next ${c.days.length} days`}>
              {c.days.map((d) => (
                <span key={d.date} className="pl-cov__day" title={`${fmtDay(d.date)}: ${d.scheduled} in your scheduler, ${d.approved} approved, ${d.slots - d.scheduled - d.approved} empty`}>
                  {Array.from({ length: d.slots }, (_, k) => (
                    <i key={k} className={k < d.scheduled ? "pl-cov__q" : k < d.scheduled + d.approved ? "pl-cov__a" : "pl-cov__g"} />
                  ))}
                </span>
              ))}
            </div>
            <span className="pl-cov__until" data-first={c.coveredUntil === first || !c.coveredUntil}>
              {c.coveredUntil ? fmtDay(c.coveredUntil) : "Gap today"}
            </span>
          </div>
        );
      })}
      <div className="pl-legend">
        <span><i className="pl-cov__q" />In your scheduler</span>
        <span><i className="pl-cov__a" />Approved, waiting for the scheduler</span>
        <span><i className="pl-cov__g" />Empty slot</span>
      </div>
    </div>
  );
}
