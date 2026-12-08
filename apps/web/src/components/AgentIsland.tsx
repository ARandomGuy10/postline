import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { Icon } from "./ui";
import type { ActivityRun } from "../lib/api";
import { fmtAgo, plural } from "../lib/format";
import { useProject } from "../lib/project";
import { useActivity } from "../lib/queries";
import "./AgentIsland.css";

const WHAT: Record<ActivityRun["kind"], string> = { create: "Researching and drafting", rescore: "Re-scoring a post", weekly: "Weekly review" };
const SHORT: Record<ActivityRun["kind"], string> = { create: "researching", rescore: "re-scoring", weekly: "weekly review" };

/** The status pill at the top: what the agents are doing now. Tap to see detail. */
export function AgentIsland() {
  const { slug } = useProject();
  const activity = useActivity(slug === "all" ? undefined : slug);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const d = activity.data;
  const run = d?.runs[0];
  // Only shows while an agent is working; an idle app has nothing to announce.
  if (!d || !run) return <div className="pl-island-slot" aria-hidden="true" />;
  const busy = true;
  const summary = busy ? (d.runs.length > 1 ? `${d.runs.length} runs going` : `${run.projectName} · ${SHORT[run.kind]}`) : d.reviewCount > 0 ? `${plural(d.reviewCount, "post")} ready for you` : "All quiet";

  return (
    <div ref={ref} className="pl-island" data-open={open} data-busy={busy} aria-live="polite">
      <button type="button" className="pl-island__bar" aria-expanded={open} aria-controls="pl-island-detail" onClick={() => setOpen((o) => !o)}>
        {busy ? <Icon name="spinner" size={16} className="pl-island__spin" /> : <Icon name={d.reviewCount > 0 ? "inbox" : "done"} size={16} />}
        <span className="pl-island__text">{summary}</span>
        {busy && <span className="pl-island__meta">{fmtAgo(run.started_at)}</span>}
        {!busy && d.reviewCount > 0 && <span className="pl-island__meta">{d.reviewCount}</span>}
      </button>
      {open && <div className="pl-island__detail" id="pl-island-detail">
        {busy ? (
          d.runs.map((r) => (
            <div key={r.id} className="pl-island__row">
              <span><b>{WHAT[r.kind]}</b>{r.projectName}{r.status === "requested" ? ", starting" : ""}</span>
              <Link className="pl-island__meta" to={`?runlog=${r.id}`} onClick={() => setOpen(false)}>Watch live</Link>
            </div>
          ))
        ) : (
          <p className="pl-island__row"><span>{d.reviewCount > 0 ? "No agent is running. Your drafts are waiting." : "No agent is running and nothing waits for you."}</span></p>
        )}
        <div className="pl-island__acts">
          {d.reviewCount > 0 && <Link to={`/p/${slug}/review`} onClick={() => setOpen(false)}>Start review<Icon name="chevron-right" size={14} /></Link>}
          <Link to={`/p/${busy ? run.projectSlug : slug === "all" ? "all" : slug}/studio`} onClick={() => setOpen(false)}>Open Studio<Icon name="chevron-right" size={14} /></Link>
        </div>
      </div>}
    </div>
  );
}
