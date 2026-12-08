import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { describeEvent, runStory, type RunPhase } from "@postline/shared";
import { Button, EmptyState, Icon, IconButton, ProjectDot, SectionLabel, Sk, Stage, type IconName } from "../components/ui";
import { RunCore, type CoreTone } from "../components/run/RunCore";
import { CountUp, Typed, useElapsed } from "../components/run/Live";
import type { Run, RunEvent } from "../lib/api";
import { fmtTime } from "../lib/format";
import { useOverlayParam, useProject } from "../lib/project";
import { useRun } from "../lib/queries";
import "./RunLog.css";

const KIND: Record<Run["kind"], string> = { create: "Research and drafts", rescore: "Score again", weekly: "Weekly results" };
const ICON: Record<RunEvent["type"], IconName> = { note: "message", search: "search", fetch: "link", api: "plug", tool: "flow", error: "alert", result: "done" };
const PHASE: Record<RunPhase, string> = {
  queue: "Waiting to start",
  connect: "Reading your project",
  research: "Researching",
  write: "Writing drafts",
  score: "Scoring drafts",
  done: "Finished",
  failed: "Stopped",
};

/** A run, live: what Claude is doing right now and everything it did. Opened from anywhere with ?runlog=<id>. */
export function RunLog() {
  const [id, setId] = useOverlayParam("runlog");
  const q = useRun(id);
  const close = () => setId(null);
  return (
    <Stage open={!!id} onClose={close} label="Run" className="pl-mission">
      {q.data ? (
        <Mission run={q.data.run} events={q.data.events} postCount={q.data.postCount} onClose={close} />
      ) : (
        <div className="pl-mission__inner">
          <div className="pl-mission__head"><span />{<IconButton icon="x" label="Close" onClick={close} />}</div>
          {q.error ? <EmptyState title="Couldn't load this run">{q.error.message}</EmptyState> : <Sk h={420} r={210} />}
        </div>
      )}
    </Stage>
  );
}

function Mission({ run, events, postCount, onClose }: { run: Run; events: RunEvent[]; postCount: number; onClose: () => void }) {
  const { projects } = useProject();
  const nav = useNavigate();
  const [, setParams] = useSearchParams();
  const [all, setAll] = useState(false);
  const project = projects.find((p) => p.id === run.project_id);
  const going = run.status === "requested" || run.status === "running";
  const story = runStory(events, run.status);
  const drafts = Math.max(postCount, story.draftsSaved);
  const empty = run.status === "done" && run.kind === "create" && postCount === 0;
  const tone: CoreTone = going ? (run.status === "requested" ? "idle" : "live") : run.status === "failed" || empty ? "fail" : "done";
  const elapsed = useElapsed(run.started_at, run.finished_at, going);
  const title = empty ? "Finished without drafts" : story.phase === "done" && drafts ? `${drafts} ${drafts === 1 ? "draft" : "drafts"} ready` : PHASE[story.phase];
  const caption = going
    ? story.caption || (run.status === "requested" ? "Waiting for Claude to pick this up" : "Starting Claude")
    : run.error ?? run.summary ?? story.caption;
  const stream = all ? events : events.slice(-6);

  const runAgain = () =>
    setParams((p) => {
      const n = new URLSearchParams(p);
      n.delete("runlog");
      n.set("run", "1");
      return n;
    });

  return (
    <div className={`pl-mission__inner pl-mission--${tone}`}>
      <header className="pl-mission__head">
        <p className="pl-mission__what">
          {project && <ProjectDot accent={project.accent} />}
          <span>{project?.name ?? "All projects"}</span>
          <span className="pl-mission__faint">{KIND[run.kind]}</span>
        </p>
        <p className="pl-mission__status">
          {going && <span className="pl-mission__live" aria-hidden="true" />}
          {going ? (run.status === "requested" ? "Queued" : "Live") : run.status === "failed" ? "Failed" : empty ? "Needs attention" : "Done"}
        </p>
        <IconButton icon="x" label="Close" onClick={onClose} />
      </header>

      <div className="pl-mission__grid">
        <section className="pl-mission__side" aria-label="What Claude found">
          <SectionLabel>Sources read</SectionLabel>
          {story.sources.length ? (
            <ul className="pl-mission__sources">
              {story.sources.slice(-8).map((s) => <li key={s}><Icon name="link" size={14} />{s}</li>)}
            </ul>
          ) : (
            <p className="pl-mission__faint">{going ? "None yet" : "None"}</p>
          )}
          <SectionLabel>Drafts</SectionLabel>
          {story.drafts.length ? (
            <ul className="pl-mission__drafts">
              {story.drafts.slice(-4).map((d, i) => <li key={`${i}-${d}`}>{d}</li>)}
            </ul>
          ) : (
            <p className="pl-mission__faint">{drafts ? `${drafts} saved` : going ? "None yet" : "None"}</p>
          )}
        </section>

        <section className="pl-mission__center" aria-label="Now">
          <RunCore phase={story.phase} tone={tone} center={elapsed} />
          <h1 className="pl-mission__title">{title}</h1>
          <Typed text={caption} className={`pl-mission__caption${!going && (run.error || empty) ? " pl-mission__caption--bad" : ""}`} />
          {!going && (
            <div className="pl-mission__acts">
              {drafts > 0 && project ? (
                <Button variant="primary" icon="inbox" onClick={() => nav(`/p/${project.slug}/review`)}>Review drafts</Button>
              ) : (
                <Button variant="primary" icon="play" onClick={runAgain}>Run again</Button>
              )}
              {run.session_url && (
                <Button variant="ghost" icon="external" onClick={() => window.open(run.session_url!, "_blank", "noopener")}>Open in Claude</Button>
              )}
            </div>
          )}
        </section>

        <section className="pl-mission__side" aria-label="Totals">
          <SectionLabel>So far</SectionLabel>
          <dl className="pl-mission__stats">
            <Stat label="Searches" value={story.searches} />
            <Stat label="Pages read" value={story.pagesRead} />
            <Stat label="Drafts" value={drafts} />
            <Stat label="Scored" value={story.scored} />
            <Stat label="Errors" value={story.errors} bad />
          </dl>
        </section>
      </div>

      <section className="pl-mission__stream" aria-label="Steps">
        <div className="pl-mission__streamhead">
          <SectionLabel>Steps</SectionLabel>
          {events.length > 6 && <Button variant="ghost" size="sm" onClick={() => setAll((a) => !a)}>{all ? "Latest only" : `All ${events.length}`}</Button>}
        </div>
        {events.length === 0 ? (
          <p className="pl-mission__faint">
            {going ? "Steps appear here as Claude works." : "This engine doesn't report steps yet. Claude Code on your computer does."}
          </p>
        ) : (
          <ol className={`pl-mission__steps${all ? "" : " pl-mission__steps--tail"}`}>
            {stream.map((e) => (
              <li key={e.seq} className={`pl-mission__step pl-mission__step--${e.type}`}>
                <time dateTime={e.at}>{fmtTime(e.at)}</time>
                <Icon name={ICON[e.type]} size={15} />
                <span title={e.text}>{describeEvent(e)}</span>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value, bad }: { label: string; value: number; bad?: boolean }) {
  return (
    <div className={bad && value > 0 ? "pl-mission__stat pl-mission__stat--bad" : "pl-mission__stat"}>
      <dt>{label}</dt>
      <dd><CountUp value={value} /></dd>
    </div>
  );
}
