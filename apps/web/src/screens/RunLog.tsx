import { Drawer, EmptyState, Icon, SkLines, type IconName } from "../components/ui";
import type { Run, RunEvent } from "../lib/api";
import { fmtDayTime, fmtTime } from "../lib/format";
import { useOverlayParam } from "../lib/project";
import { useRun } from "../lib/queries";
import "./RunLog.css";

const KIND: Record<Run["kind"], string> = { create: "Research and drafts", rescore: "Score again", weekly: "Weekly results" };
const ICON: Record<RunEvent["type"], IconName> = {
  note: "message",
  search: "search",
  fetch: "link",
  api: "plug",
  tool: "flow",
  error: "alert",
  result: "done",
};

/** What happened inside one run, step by step. Opened from a run row (?runlog=<id>). */
export function RunLog() {
  const [id, setId] = useOverlayParam("runlog");
  const q = useRun(id);
  const d = q.data;
  return (
    <Drawer open={!!id} onClose={() => setId(null)} title={d ? KIND[d.run.kind] : "Run"}>
      {q.isLoading && <SkLines n={8} h={18} />}
      {q.error && <p>{q.error.message}</p>}
      {d && <Body run={d.run} events={d.events} postCount={d.postCount} />}
    </Drawer>
  );
}

function Body({ run, events, postCount }: { run: Run; events: RunEvent[]; postCount: number }) {
  const going = run.status === "requested" || run.status === "running";
  const empty = run.status === "done" && run.kind === "create" && postCount === 0;
  const verdict = going
    ? run.status === "requested"
      ? "Waiting for Claude to pick it up"
      : "Running now"
    : run.status === "failed"
      ? "Failed"
      : empty
        ? "Finished without drafts"
        : `Finished with ${postCount} ${postCount === 1 ? "post" : "posts"}`;
  const tone = run.status === "failed" || empty ? "negative" : going ? "neutral" : "positive";
  return (
    <div className="pl-runlog">
      <p className={`pl-runlog__verdict pl-runlog__verdict--${tone}`}>{verdict}</p>
      <p className="pl-runlog__meta">
        Started {fmtDayTime(run.started_at)}
        {run.finished_at && `, ended ${fmtTime(run.finished_at)}`}
      </p>
      {(run.error || run.summary) && <p className={run.error ? "pl-runlog__error" : "pl-runlog__summary"}>{run.error ?? run.summary}</p>}
      {run.session_url && (
        <a className="pl-runlog__link" href={run.session_url} target="_blank" rel="noreferrer noopener">
          Open the full session in Claude
          <Icon name="external" size={14} />
        </a>
      )}
      {events.length === 0 ? (
        <EmptyState title={going ? "No steps yet" : "No steps recorded"}>
          {going
            ? "Steps show up here as Claude works."
            : "This engine doesn't send steps yet. Claude Code on your computer does; cloud routines link to their session above."}
        </EmptyState>
      ) : (
        <ol className="pl-runlog__steps" aria-live={going ? "polite" : "off"}>
          {events.map((e) => (
            <li key={e.seq} className={`pl-runlog__step pl-runlog__step--${e.type}`}>
              <Icon name={ICON[e.type]} size={16} />
              <time dateTime={e.at}>{fmtTime(e.at)}</time>
              <span>{e.text}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
