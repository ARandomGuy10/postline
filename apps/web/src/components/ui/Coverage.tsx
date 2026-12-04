import type { Channel } from "../../lib/api";
import { fmtDay } from "../../lib/format";
import { ProjectDot } from "./Misc";
import "./Coverage.css";

const PLATFORMS: Record<string, string> = { x: "X", instagram: "Instagram", tiktok: "TikTok", linkedin: "LinkedIn", threads: "Threads" };
export const platformName = (p: string) => PLATFORMS[p] ?? p;

/** One bar per channel over the next N days: in scheduler, approved and waiting, gap. */
export function Coverage({ channels, horizonDays, showProject }: { channels: Channel[]; horizonDays: number; showProject: boolean }) {
  const first = channels.reduce<string | null>((m, c) => (!m || c.until < m ? c.until : m), null);
  const end = new Date(Date.now() + (horizonDays - 1) * 86400000).toISOString();
  return (
    <div className="pl-cov">
      <div className="pl-cov__axis" aria-hidden="true">
        <span />
        <div><span>Today, {fmtDay(new Date().toISOString())}</span><span>{fmtDay(end)}</span></div>
        <span />
      </div>
      {channels.map((c) => {
        const q = Math.min(c.queuedDays, horizonDays);
        const a = Math.min(c.approvedDays, horizonDays - q);
        const g = horizonDays - q - a;
        return (
          <div className="pl-cov__row" key={c.accountId}>
            <span className="pl-cov__lab" title={`${c.projectName} ${c.handle}`}><ProjectDot accent={c.accent} />{showProject ? `${c.projectName} · ${platformName(c.platform)}` : `${platformName(c.platform)} ${c.handle}`}</span>
            <div className="pl-cov__bar" role="img" aria-label={`${q} days in your scheduler, ${a} approved and waiting, ${g} days with nothing`}>
              {q > 0 && <i className="pl-cov__q" style={{ flex: q }} />}
              {a > 0 && <i className="pl-cov__a" style={{ flex: a }} />}
              {g > 0 && <i className="pl-cov__g" style={{ flex: g }} />}
            </div>
            <span className="pl-cov__until" data-first={c.until === first && g > 0}>{fmtDay(c.until)}</span>
          </div>
        );
      })}
      <div className="pl-legend">
        <span><i className="pl-cov__q" />In your scheduler</span>
        <span><i className="pl-cov__a" />Approved, waiting for a slot</span>
        <span><i className="pl-cov__g" />Gap</span>
      </div>
    </div>
  );
}
