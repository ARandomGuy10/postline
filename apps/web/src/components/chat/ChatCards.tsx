import { useMemo } from "react";
import { useNavigate } from "react-router";
import type { Stage } from "@postline/shared";
import { Button, Icon, ProgressBar, StageLabel } from "../ui";
import type { ChatAction, Project } from "../../lib/api";
import { useOverlayParam } from "../../lib/project";
import { useRun } from "../../lib/queries";
import { deriveRun } from "../../lib/runView";
import { useUndoChat } from "../../lib/chat";
import { plural } from "../../lib/format";

// What Claude changed for a request, one card each: a run with live progress, a
// post edit as before and after, a saved rule, a move, an idea. Open goes to the
// thing; Undo puts it back (refused when it changed again since).

const str = (v: unknown): string => (typeof v === "string" ? v : "");
const RULE_KEY: Record<string, string> = { tone: "Voice", banned: "Avoid", themes: "Topics", facts: "Facts", audience: "Audience", about: "About", hashtags: "Hashtags", links: "Links", cadence: "How often" };

function Meta({ children }: { children: React.ReactNode }) {
  return <span className="pl-chat__cmeta">{children}</span>;
}

function Actions({ a, open, openLabel = "Open" }: { a: ChatAction; open?: () => void; openLabel?: string }) {
  const undo = useUndoChat();
  if (a.undone) return <p className="pl-chat__undone"><Icon name="back" size={14} />Undone</p>;
  if (!open && !a.canUndo) return null;
  return (
    <div className="pl-chat__acts">
      {open && <Button size="sm" onClick={open}>{openLabel}</Button>}
      {a.canUndo && <Button size="sm" disabled={undo.isPending} onClick={() => undo.mutate(a.id)}>Undo</Button>}
    </div>
  );
}

function RunCard({ a, project }: { a: ChatAction; project?: Project }) {
  const run = useRun(a.refId);
  const [, openLog] = useOverlayParam("runlog");
  const nav = useNavigate();
  const d = run.data;
  const view = useMemo(() => (d ? deriveRun(d.run, d.events, d.posts ?? [], { threshold: project?.score_threshold ?? 70, target: 6 }) : null), [d, project]);
  const focus = str(a.after?.focus);
  const title = focus || (str(a.after?.kind) === "weekly" ? "Weekly review" : str(a.after?.kind) === "rescore" ? "Scoring a post again" : "New drafts");
  const rail = view?.rail;
  const at = rail ? rail.findIndex((s) => s.state === "now") : -1;
  let line = "Waiting to start";
  if (d && view) {
    if (view.failed) line = d.run.error ? `Failed: ${d.run.error.slice(0, 80)}` : "Failed";
    else if (!view.going) line = d.postCount ? `Done · ${plural(d.postCount, "draft")} made` : "Done";
    else if (d.run.status === "requested") line = "Waiting for your Mac";
    else line = rail && at >= 0 ? `${view.nowLabel} · step ${at + 1} of ${rail.length}` : view.nowLabel;
  }
  return (
    <article className="pl-chat__card" data-kind="run">
      <span className="pl-chat__thumb" aria-hidden="true"><Icon name={view?.going === false && !view.failed ? "done" : "studio"} size={20} /></span>
      <div className="pl-chat__cbody">
        <Meta>Run{project ? ` · ${project.name}` : ""}</Meta>
        <p className="pl-chat__ctitle">{title}</p>
        {view && <ProgressBar value={view.going ? Math.max(0.04, view.frac) : 1} tone={view.failed ? "negative" : view.going ? "text" : "positive"} label="Run progress" />}
        <span className="pl-chat__cline" data-tone={view?.failed ? "negative" : undefined}>{line}</span>
        <div className="pl-chat__acts">
          <Button size="sm" onClick={() => openLog(a.refId)}>Watch</Button>
          {view && !view.going && !view.failed && !!d?.postCount && project && <Button size="sm" onClick={() => nav(`/p/${project.slug}/review`)}>Open Review</Button>}
        </div>
      </div>
    </article>
  );
}

export function ActionCard({ a, project }: { a: ChatAction; project?: Project }) {
  const [, openPost] = useOverlayParam("post");
  const nav = useNavigate();
  const before = a.before ?? {};
  const after = a.after ?? {};
  const where = project ? ` · ${project.name}` : "";
  switch (a.kind) {
    case "run":
      return <RunCard a={a} project={project} />;
    case "edit": {
      const bodyChanged = str(before.body) !== str(after.body);
      const was = bodyChanged ? str(before.body) : str(before.hook);
      const now = bodyChanged ? str(after.body) : str(after.hook);
      return (
        <article className="pl-chat__card">
          <div className="pl-chat__cbody">
            <Meta>Edited{bodyChanged ? "" : " the hook"}{where}</Meta>
            <p className="pl-chat__was">{was}</p>
            <p className="pl-chat__now">{now}</p>
            <Actions a={a} open={() => openPost(a.refId)} />
          </div>
        </article>
      );
    }
    case "rule": {
      const changes = (Array.isArray(after.changes) ? after.changes : []) as { key: string; text: string }[];
      return (
        <article className="pl-chat__card">
          <div className="pl-chat__cbody">
            <Meta>Saved a rule{where}</Meta>
            {changes.map((c) => (
              <p key={c.key} className="pl-chat__ctitle"><span className="pl-chat__key">{RULE_KEY[c.key] ?? c.key}</span>{c.text}</p>
            ))}
            <Actions a={a} open={project ? () => nav(`/p/${project.slug}/settings?tab=project`) : undefined} openLabel="Open settings" />
          </div>
        </article>
      );
    }
    case "move":
      return (
        <article className="pl-chat__card">
          <div className="pl-chat__cbody">
            <Meta>Moved{where}</Meta>
            <p className="pl-chat__ctitle">{str(after.hook) || "A post"}</p>
            <span className="pl-chat__cline"><StageLabel stage={before.stage as Stage} /><Icon name="arrow-right" size={14} /><StageLabel stage={after.stage as Stage} /></span>
            {str(after.note) && <span className="pl-chat__cline">{str(after.note)}</span>}
            <Actions a={a} open={() => openPost(a.refId)} />
          </div>
        </article>
      );
    case "note":
      return (
        <article className="pl-chat__card">
          <div className="pl-chat__cbody">
            <Meta>Saved an idea{where}</Meta>
            <p className="pl-chat__ctitle">{str(after.body) || str(after.url)}</p>
            <Actions a={a} open={project ? () => nav(`/p/${project.slug}/ideas`) : undefined} openLabel="Open Ideas" />
          </div>
        </article>
      );
    case "post":
      return (
        <article className="pl-chat__card">
          <div className="pl-chat__cbody">
            <Meta>Added a post{where}</Meta>
            <p className="pl-chat__ctitle">{str(after.hook)}</p>
            <Actions a={a} open={() => openPost(a.refId)} />
          </div>
        </article>
      );
  }
}
