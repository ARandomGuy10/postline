import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Icon, Sheet, type IconName } from "../ui";
import { CaptureButton } from "../CaptureButton";
import { EditOnComputer } from "../phone/EditOnComputer";
import { PHASES, visibleNav, type NavItem } from "../../lib/nav";
import { useOverlayParam, useProject } from "../../lib/project";
import { useActivity, useParts, useToday } from "../../lib/queries";
import { plural } from "../../lib/format";

/** What each tab is for, under its name in the More sheet. */
const BLURB: Record<string, string> = {
  ideas: "Everything you caught",
  library: "Your own footage",
  make: "Run, pause, see progress",
  review: "Approve or change",
  plan: "This week, empty days",
  learn: "What worked",
};

/**
 * The phone's own tab bar: Home, Review, the capture +, Claude and More. More opens a sheet with
 * every other tab grouped by phase (Collect, Create, Grow). The phone is for quick work, so the
 * sheet also says what stays on a computer.
 */
export function PhoneTabs() {
  const { slug } = useProject();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const base = `/p/${slug}`;
  const parts = useParts();
  const today = useToday(slug).data;
  const running = (useActivity(slug === "all" ? undefined : slug).data?.runs ?? []).filter((r) => r.kind === "create").length;
  const [claude, setClaude] = useOverlayParam("claude");
  const [more, setMore] = useState(false);
  const reviewCount = today?.reviewCount ?? 0;
  const at = (to: string) => pathname.startsWith(`${base}/${to}`);
  const items = visibleNav((p) => p === "make" || parts[p]);
  const inMore = items.filter((n) => n.phase);
  const go = (to: string) => { setMore(false); nav(`${base}/${to}`); };

  const count = (n: NavItem): string | undefined => {
    if (n.to === "review") return reviewCount ? String(reviewCount) : undefined;
    if (n.to === "make") return running ? `${running} running` : undefined;
    if (n.to === "plan") return today?.stats.scheduled ? plural(today.stats.scheduled, "post") : undefined;
    return undefined;
  };
  const tab = (key: string, icon: IconName, label: string, current: boolean, onClick: () => void, badge?: number) => (
    <button type="button" className="pl-tab" aria-current={current ? "page" : undefined} onClick={onClick}>
      <span className="pl-tab__icon"><Icon name={icon} />{badge ? <span className="pl-tab__badge">{badge > 99 ? "99" : badge}</span> : null}</span>
      {label}
    </button>
  );

  return (
    <>
      <nav className="pl-tabs" aria-label="Main">
        {tab("home", "home", "Home", at("home") && !claude, () => nav(`${base}/home`))}
        {tab("review", "review", "Review", at("review"), () => nav(`${base}/review`), reviewCount)}
        <CaptureButton variant="tab" />
        {tab("claude", "sparkle", "Claude", !!claude, () => setClaude("1"))}
        {tab("more", "more", "More", more || (!claude && [...inMore.map((n) => n.to), "settings"].some(at) && !at("review")), () => setMore(true))}
      </nav>
      <Sheet open={more} onClose={() => setMore(false)} title="More">
        <div className="pl-more">
          {PHASES.map((ph) => {
            const list = inMore.filter((n) => n.phase === ph.id);
            if (!list.length) return null;
            return (
              <section key={ph.id} aria-label={ph.label}>
                <h3 className="pl-more__phase">{ph.label}</h3>
                {list.map((n) => (
                  <button key={n.to} type="button" className="pl-more__row" aria-current={at(n.to) ? "page" : undefined} onClick={() => go(n.to)}>
                    <span className="pl-more__icon"><Icon name={n.icon} /></span>
                    <span className="pl-more__text"><b>{n.label}</b>{BLURB[n.to]}</span>
                    {count(n) && <span className="pl-more__count">{count(n)}</span>}
                  </button>
                ))}
              </section>
            );
          })}
          <section aria-label="Settings">
            <button type="button" className="pl-more__row" aria-current={at("settings") ? "page" : undefined} onClick={() => go("settings")}>
              <span className="pl-more__icon"><Icon name="settings" /></span>
              <span className="pl-more__text"><b>Settings</b>Appearance and the rest</span>
            </button>
          </section>
          <EditOnComputer>Recipe steps, settings and library folders are edited on a computer</EditOnComputer>
        </div>
      </Sheet>
    </>
  );
}
