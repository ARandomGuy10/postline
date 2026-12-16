import { Link, useNavigate } from "react-router";
import { Button, Coverage, EmptyState, Icon, ProjectDot, SectionLabel, Sk, SkLines, StatTile, StatTiles, type IconName } from "../components/ui";
import { fmtDay, fmtDayTime, plural } from "../lib/format";
import { useOverlayParam, useProject } from "../lib/project";
import { useConfig, useMetrics, useParts, usePosts, useToday } from "../lib/queries";
import { ReadyCards } from "../components/home/ReadyCards";
import { WeekStrip, weekOf } from "../components/home/WeekStrip";
import { DoingWell, standouts } from "../components/home/DoingWell";
import { AskBar } from "../components/chat/AskBar";
import { usePhone } from "../lib/phone";
import { PhoneHome } from "../components/phone/PhoneHome";
import "./Home.css";

const NEED_ICON: Record<string, IconName> = { unconnected: "plug", run_failed: "alert", sent_back: "back", pipeline_not_ready: "flow", first_run: "play", auto_send_off: "send", send_failed: "alert", runs_cant_start: "terminal" };

/** Is the runner on the owner's computer up: seen in the last 10 minutes. */
const runnerOn = (seen: string | null | undefined) => !!seen && Date.now() - new Date(seen).getTime() < 10 * 60_000;
const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString().slice(0, 10);

/** Home: the phone gets its own, simpler screen (components/phone/PhoneHome). */
export function Home() {
  return usePhone() ? <PhoneHome /> : <DesktopHome />;
}

/**
 * Home: one answer in big type (how long you're covered, and where approving the waiting drafts takes
 * you), the drafts themselves as picture cards with the one primary button, the next seven days and
 * what is doing well, then what needs you, coverage per account, the numbers and last week's learning.
 */
function DesktopHome() {
  const { slug, project, projects } = useProject();
  const today = useToday(slug);
  const parts = useParts();
  const nav = useNavigate();
  const [, openRun] = useOverlayParam("run");
  const [, openPost] = useOverlayParam("post");
  const config = useConfig();
  const projectParam = slug === "all" ? undefined : slug;
  const ready = usePosts({ project: projectParam, stage: "review", pageSize: 10 });
  const metrics = useMetrics({ project: projectParam, from: daysAgo(60) });
  const d = today.data;

  if (today.isLoading) {
    return (
      <div className="pl-page pl-today" aria-busy="true">
        <div><Sk w={220} h={14} /><Sk w={520} h={44} style={{ marginTop: 12 }} /><Sk w={420} h={40} style={{ marginTop: 8 }} /></div>
        <div className="pl-home__row"><Sk h={300} r={24} /><Sk h={300} r={24} /></div>
        <SkLines n={3} h={10} />
      </div>
    );
  }
  if (!d) return <div className="pl-page"><EmptyState title="Couldn't load today">{today.error?.message}</EmptyState></div>;

  const noChannels = d.channels.length === 0;
  const week = weekOf(d.channels, 7);
  const weekGaps = week.filter((w) => w.gap).length;
  const wins = parts.learn ? standouts(metrics.data?.posts ?? []) : [];
  const local = config.data?.ai.engine === "local";
  const drafts = ready.data?.posts ?? [];
  const startReview = () => nav(`/p/${slug}/review`);

  return (
    <div className="pl-page pl-today pl-home">
      <section className="pl-hero">
        <div>
          <p className="pl-home__meta">
            <span>{fmtDay(d.today)}</span>
            <span>{project?.name ?? "All projects"}</span>
            {local && <span data-tone={runnerOn(config.data?.ai.localSeen) ? "on" : "off"}>{runnerOn(config.data?.ai.localSeen) ? "Runner on" : "Runner off"}</span>}
          </p>
          <h1 className="pl-home__title">
            <span>{d.coveredUntil ? `You're covered until ${fmtDay(d.coveredUntil)}.` : noChannels ? "Add a channel to start." : "Nothing is scheduled yet."}</span>
            {d.reviewCount > 0 && d.ifApproved && <span className="pl-home__title2">{plural(d.reviewCount, "draft")} take{d.reviewCount === 1 ? "s" : ""} you to {fmtDay(d.ifApproved)}.</span>}
            {d.reviewCount === 0 && <span className="pl-home__title2">No drafts are waiting.</span>}
          </h1>
        </div>
      </section>

      <AskBar />

      <div className="pl-home__row">
        <section className="pl-panel pl-home__ready" aria-label="Ready for you">
          <header className="pl-home__head">
            <h2>Ready for you <span>{d.reviewCount}</span></h2>
            {d.reviewCount > 0 ? (
              <Button variant="primary" kbd={String(d.reviewCount)} onClick={startReview}>Start review</Button>
            ) : (
              <Button variant="primary" icon="studio" onClick={() => openRun("1")}>Run research</Button>
            )}
          </header>
          {ready.isLoading ? (
            <div className="pl-ready"><Sk h={220} r={16} /><Sk h={220} r={16} /><Sk h={220} r={16} /></div>
          ) : drafts.length > 0 ? (
            <ReadyCards posts={drafts} projects={projects} onOpen={(id) => openPost(id)} />
          ) : (
            <p className="pl-home__empty">Nothing to review. Run research, or catch an idea with N and the next run builds on it.</p>
          )}
        </section>

        <section className="pl-panel pl-home__side" aria-label="Next 7 days">
          {!noChannels && (
            <div className="pl-home__block">
              <header className="pl-home__head">
                <h2>Next 7 days {weekGaps > 0 && <span>{plural(weekGaps, "gap")}</span>}</h2>
                {parts.plan && <Link className="pl-home__link" to={`/p/${slug}/plan?view=calendar`}>Plan</Link>}
              </header>
              <WeekStrip week={week} today={d.today} onFill={() => openRun("1")} />
            </div>
          )}
          {parts.learn && (
            <div className="pl-home__block">
              <header className="pl-home__head">
                <h2>Doing well</h2>
                <Link className="pl-home__link" to={`/p/${slug}/learn`}>Learn</Link>
              </header>
              {wins.length > 0 ? (
                <DoingWell items={wins} projects={projects} onOpen={(id) => openPost(id)} />
              ) : (
                <p className="pl-home__empty">{d.learning ? <>Last week: <b>{d.learning}</b></> : "Shows posts that beat your usual once a few have numbers."}</p>
              )}
            </div>
          )}
          {noChannels && !parts.learn && <p className="pl-home__empty">Add an account in Settings to see your week here.</p>}
        </section>
      </div>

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

      <StatTiles label="At a glance">
        <StatTile label="Ready to review" value={d.stats.review} />
        <StatTile label="In your scheduler" value={d.stats.scheduled} />
        <StatTile label="Average score waiting" value={d.stats.avgScore ?? "None"} hint="Average score of the drafts waiting for review" />
        <StatTile label={`Empty slots, next ${d.horizonDays} days`} value={d.stats.gaps} tone={d.stats.gaps > 0 ? "accent" : "positive"} hint="Posting slots with nothing scheduled or approved" />
      </StatTiles>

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
