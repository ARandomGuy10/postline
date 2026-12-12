import { Button, Icon, Sheet, Sk } from "../ui";
import type { PipelineVersion } from "../../lib/api";
import { fmtAgo, fmtTime } from "../../lib/format";
import { usePipelineVersions } from "../../lib/queries";
import "./HistorySheet.css";

/** "You", "Agent Claude Code", or nothing for the state before history started. */
export function savedByLabel(v: Pick<PipelineVersion, "savedBy">): string {
  if (!v.savedBy) return "";
  if (v.savedBy === "me") return "You";
  return v.savedBy.startsWith("agent:") ? `Agent ${v.savedBy.slice(6)}` : v.savedBy;
}

function what(v: PipelineVersion, all: PipelineVersion[]): string {
  if (v.action === "before") return "How it was before history started";
  if (v.action === "restore") {
    const from = all.find((x) => x.id === v.restoredFrom);
    return from ? `Restored the ${fmtAgo(from.createdAt).toLowerCase()} version` : "Restored an older version";
  }
  if (v.changes.length) return v.changes.join(", ");
  return v === all.at(-1) ? "Oldest save kept" : "Saved, no changes to the steps";
}

/**
 * Version history of one pipeline: its last 10 saves, who made each and what
 * changed. Restore saves an older version again, so it shows here too and can
 * be undone from the toast or by restoring the one before.
 */
export function HistorySheet({ projectId, pipelineId, busy, onRestore, onClose }: {
  projectId: string;
  pipelineId: string;
  busy: boolean;
  /** Puts `v` back; `undoTo` is the version that was current, for the toast's Undo. */
  onRestore: (v: PipelineVersion, undoTo: string | undefined) => void;
  onClose: () => void;
}) {
  const q = usePipelineVersions(projectId, pipelineId);
  const versions = q.data?.versions ?? [];

  return (
    <Sheet open onClose={onClose} title="Version history">
      <div className="pl-hist">
        <p className="pl-insp__note">The last 10 saves of this pipeline. Restoring saves it again, so you can always go back.</p>
        {q.isPending ? (
          <ol className="pl-hist__list" aria-busy="true">
            {[0, 1, 2].map((i) => <li key={i} className="pl-hist__row"><span className="pl-hist__text"><Sk w="40%" h={14} /><Sk w="75%" h={12} /></span></li>)}
          </ol>
        ) : q.isError ? (
          <p className="pl-insp__err"><Icon name="alert" size={16} />{q.error.message}</p>
        ) : !versions.length ? (
          <p className="pl-hist__empty">No saves yet. Each time you press Save, the pipeline lands here.</p>
        ) : (
          <ol className="pl-hist__list">
            {versions.map((v) => (
              <li key={v.id} className="pl-hist__row" data-current={v.current || undefined}>
                <span className="pl-hist__dot" aria-hidden="true" />
                <span className="pl-hist__text">
                  <b>
                    <time dateTime={v.createdAt} title={fmtTime(v.createdAt)}>{fmtAgo(v.createdAt)}</time>
                    {savedByLabel(v) && <span className="pl-hist__who">{savedByLabel(v)}</span>}
                  </b>
                  <small>{what(v, versions)}</small>
                </span>
                {v.current ? (
                  <span className="pl-hist__now"><Icon name="done" size={14} />Current</span>
                ) : v.restorable ? (
                  <Button variant="ghost" icon="back" disabled={busy} onClick={() => onRestore(v, versions[0]?.current ? versions[0].id : undefined)}>Restore</Button>
                ) : (
                  <span className="pl-hist__who">Older format</span>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
    </Sheet>
  );
}
