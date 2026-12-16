import { Link, useNavigate } from "react-router";
import { Button, Coverage, FoldRow, Icon, ProjectDot, Sk, SkLines, type IconName } from "../ui";
import { fmtAgo, fmtDay, fmtDayTime, plural } from "../../lib/format";
import { emptyDays } from "../../lib/phone";
import { useOverlayParam, useProject } from "../../lib/project";
import { useActivity, useParts, useToday } from "../../lib/queries";
import "./phone.css";

const NEED_ICON: Record<string, IconName> = { unconnected: "plug", run_failed: "alert", sent_back: "back", pipeline_not_ready: "flow", first_run: "play", auto_send_off: "send", send_failed: "alert", runs_cant_start: "terminal" };
const weekday = (date: string) => fmtDay(date).split(" ")[0];

/**
 * Home on a phone: one answer in big type (drafts waiting, how far you're covered), one button,
 * then the few things worth a glance: what needs you, empty days this week, a recipe that's
 * running, up next and what did well. Coverage and the numbers are folded one tap away.
 */
export function PhoneHome() {
  const { slug, project, projects } = useProject();
  const nav = useNavigate();
  const parts = useParts();
  const today = useToday(slug);
  const activity = useActivity(slug === "all" ? undefined : slug);
  const [, openRun] = useOverlayParam("run");
  const [, openLog] = useOverlayParam("runlog");
  const d = today.data;

  if (!d) {
    return (
      <div className="pl-ph" aria-busy="true">
        <Sk w={140} />
        <Sk w={260} h={84} />
        <Sk h={56} r={28} />
        <SkLines n={3} />
      </div>
    );
  }
  const n = d.reviewCount;
  const open = emptyDays(d.channels, d.today);
  const runs = (activity.data?.runs ?? []).filter((r) => r.kind === "create");
  const covered = d.coveredUntil ? `Covered until ${weekday(d.coveredUntil)}.` : d.channels.length ? "Nothing scheduled yet." : "Add a channel to start.";

  return (
    <div className="pl-ph">
      <p className="pl-ph__kick">{fmtDay(d.today)} · <b>{project?.name ?? "All projects"}</b></p>
      <h1 className="pl-ph__head">
        {n ? `${plural(n, "draft")} waiting.` : "All caught up."}
        <span>{covered}</span>
      </h1>
      {n ? (
        <Button variant="primary" size="lg" onClick={() => nav(`/p/${slug}/review`)}>Start review · {n}</Button>
      ) : (
        <Button variant="primary" size="lg" icon="play" onClick={() => openRun("1")}>Run a recipe</Button>
      )}

      {d.needs.length > 0 && (
        <section className="pl-phonecard" aria-label="Needs you">
          <div className="pl-phonecard__head"><h2>Needs you</h2></div>
          <div>
            {d.needs.slice(0, 3).map((x) => (
              <Link key={x.title} to={x.href} className="pl-ph__need">
                <Icon name={NEED_ICON[x.kind] ?? "alert"} />
                <p>{x.title}</p>
                <span>{x.action}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {runs.map((r) => (
        <button key={r.id} type="button" className="pl-phonecard pl-ph__running" onClick={() => openLog(r.id)}>
          <span className="pl-more__icon"><Icon name="spinner" className="pl-ph__spin" /></span>
          <p>{slug === "all" ? `${r.projectName} is running` : "A recipe is running"}<span>Started {fmtAgo(r.started_at).toLowerCase()}. Tap to watch</span></p>
          <Icon name="chevron-right" />
        </button>
      ))}

      {parts.plan && open.length > 0 && (
        <section className="pl-phonecard" aria-label="Empty days">
          <div className="pl-phonecard__head"><h2>Empty days</h2><span>Next 7 days</span></div>
          <div className="pl-days">
            {open.slice(0, 6).map((date) => (
              <Link key={date} to={`/p/${slug}/plan?view=calendar`}>{weekday(date)}<b>Empty</b></Link>
            ))}
          </div>
        </section>
      )}

      {d.nextUp.length > 0 && (
        <section className="pl-phonecard" aria-label="Up next">
          <div className="pl-phonecard__head"><h2>Up next</h2>{parts.plan && <Link to={`/p/${slug}/plan?view=calendar`}>Full schedule</Link>}</div>
          <div>
            {d.nextUp.slice(0, 3).map((x) => (
              <Link key={x.id} to={`?post=${x.id}`} className="pl-ph__need">
                <ProjectDot accent={projects.find((p) => p.id === x.project_id)?.accent ?? "1"} />
                <p>{x.hook}</p>
                <span>{fmtDayTime(x.scheduled_at)}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {d.learning && (
        <section className="pl-phonecard" aria-label="Doing well">
          <div className="pl-phonecard__head"><h2>Doing well</h2>{parts.learn && <Link to={`/p/${slug}/learn`}>Learn</Link>}</div>
          <p className="pl-phonecard__sub">{d.learning}</p>
        </section>
      )}
      <div className="pl-ph__more">
        {d.channels.length > 0 && (
          <FoldRow label={`Coverage, next ${d.horizonDays} days`}><Coverage channels={d.channels} showProject={!project} /></FoldRow>
        )}
        <FoldRow label="At a glance" value={`${d.stats.scheduled} in your scheduler`}>
          <p className="pl-phonecard__sub">
            {plural(d.stats.review, "draft")} to review, average score {d.stats.avgScore ?? "none yet"}. {plural(d.stats.gaps, "empty slot")} in the next {d.horizonDays} days.
          </p>
        </FoldRow>
      </div>
    </div>
  );
}
