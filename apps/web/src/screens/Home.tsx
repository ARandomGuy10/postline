import { Link, useNavigate } from "react-router";
import { Button, Coverage, EmptyState, Icon, ProjectDot, SectionLabel, Sk, SkLines, StatTile, StatTiles, type IconName } from "../components/ui";
import { fmtDay, fmtDayTime, plural } from "../lib/format";
import { useOverlayParam, useProject } from "../lib/project";
import { useParts, useToday } from "../lib/queries";
import { AskBar } from "../components/chat/AskBar";
import { usePhone } from "../lib/phone";
import { PhoneHome } from "../components/phone/PhoneHome";
import "./Home.css";

const NEED_ICON: Record<string, IconName> = { unconnected: "plug", run_failed: "alert", sent_back: "back", pipeline_not_ready: "flow", first_run: "play", auto_send_off: "send", send_failed: "alert", runs_cant_start: "terminal" };

/** Home: the phone gets its own, simpler screen (components/phone/PhoneHome). */
export function Home() {
  return usePhone() ? <PhoneHome /> : <DesktopHome />;
}

function DesktopHome() {
  const { slug, project, projects } = useProject();
  const today = useToday(slug);
  const parts = useParts();
  const nav = useNavigate();
  const [, openRun] = useOverlayParam("run");
  const d = today.data;

  if (today.isLoading) {
    return (
      <div className="pl-page pl-today" aria-busy="true">
        <div><Sk w={160} /><Sk w={280} h={44} style={{ marginTop: 8 }} /></div>
        <SkLines n={3} h={20} />
        <SkLines n={3} h={10} />
      </div>
    );
  }
  if (!d) return <div className="pl-page"><EmptyState title="Couldn't load today">{today.error?.message}</EmptyState></div>;

  const noChannels = d.channels.length === 0;
  return (
    <div className="pl-page pl-today">
      <section className="pl-hero">
        <div>
          {d.coveredUntil ? (
            <>
              <span className="pl-hero__kick">You're covered until</span>
              <h1>{fmtDay(d.coveredUntil)}</h1>
            </>
          ) : (
            <h1>{noChannels ? "Add a channel to start" : "Nothing is scheduled yet"}</h1>
          )}
          {d.reviewCount > 0 && d.ifApproved && (
            <p className="pl-hero__sub">Approving the <b>{plural(d.reviewCount, "ready draft")}</b> takes you to {fmtDay(d.ifApproved)}.</p>
          )}
          {d.reviewCount === 0 && <p className="pl-hero__sub">No drafts are waiting. Run research to get the next batch.</p>}
        </div>
        {d.reviewCount > 0 ? (
          <Button variant="primary" size="lg" kbd={String(d.reviewCount)} onClick={() => nav(`/p/${slug}/review`)}>Start review</Button>
        ) : (
          <Button variant="primary" size="lg" icon="studio" onClick={() => openRun("1")}>Run research</Button>
        )}
      </section>

      <AskBar />

      <StatTiles label="At a glance">
        <StatTile label="Ready to review" value={d.stats.review} />
        <StatTile label="In your scheduler" value={d.stats.scheduled} />
        <StatTile label="Average score waiting" value={d.stats.avgScore ?? "None"} hint="Average score of the drafts waiting for review" />
        <StatTile label={`Empty slots, next ${d.horizonDays} days`} value={d.stats.gaps} tone={d.stats.gaps > 0 ? "accent" : "positive"} hint="Posting slots with nothing scheduled or approved" />
      </StatTiles>

      <div className="pl-today__grid">
      {!noChannels && (
        <section className="pl-today__cov">
          <SectionLabel>Coverage, next {d.horizonDays} days</SectionLabel>
          <Coverage channels={d.channels} showProject={!project} />
        </section>
      )}
      <div className="pl-today__side">
      {d.needs.length > 0 && (
        <section>
          <SectionLabel>Needs you</SectionLabel>
          <div className="pl-needs">
            {d.needs.map((n) => (
              <Link key={n.title} to={n.href} className="pl-need">
                <Icon name={NEED_ICON[n.kind] ?? "alert"} />
                <p>{n.title}<span className="pl-need__detail">{n.detail}</span></p>
                <span className="pl-need__act">{n.action}<Icon name="chevron-right" size={15} /></span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {d.nextUp.length > 0 && (
        <section>
          <SectionLabel>Up next</SectionLabel>
          <div className="pl-needs">
            {d.nextUp.map((p) => (
              <Link key={p.id} to={`?post=${p.id}`} className="pl-need pl-next">
                <ProjectDot accent={projects.find((x) => x.id === p.project_id)?.accent ?? "1"} />
                <p>{p.hook}</p>
                <span className="pl-need__act">{fmtDayTime(p.scheduled_at)}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
      </div>
      </div>

      <footer className="pl-foot">
        <span>{d.learning ? <>Last week: <b>{d.learning}</b></> : "Results show up here after your first posts go out."}</span>
        <span className="pl-foot__links">
          {parts.plan && <Link to={`/p/${slug}/plan?view=calendar`}>Full schedule<Icon name="chevron-right" size={15} /></Link>}
          {parts.learn && <Link to={`/p/${slug}/learn`}>Learn<Icon name="chevron-right" size={15} /></Link>}
        </span>
      </footer>
    </div>
  );
}
