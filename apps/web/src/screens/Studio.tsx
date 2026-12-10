import { useCallback, useState, type ReactNode } from "react";
import { draftsPerRun, standingFocus } from "@postline/shared";
import { useNavigate, useSearchParams } from "react-router";
import { NotesPanel } from "../components/notes/NotesPanel";
import { Button, EmptyState, FoldRow, SectionLabel, Sk, SkLines, Tabs, tabPanelProps, toast, type Tab } from "../components/ui";
import { PipelineEditor } from "../components/pipeline/PipelineEditor";
import { ProjectSettings } from "../components/pipeline/ProjectSettings";
import { PipelineSwitcher, whenText } from "../components/pipeline/PipelineSwitcher";
import { AgentLine, type AgentNode } from "../components/AgentLine";
import type { Project, Run, Studio as StudioData } from "../lib/api";
import { fmtAgo, plural } from "../lib/format";
import { useOverlayParam, useProject } from "../lib/project";
import { useStudio } from "../lib/queries";
import "./Studio.css";

const RUN_LABEL: Record<Run["kind"], string> = { create: "Research and drafts", rescore: "Score again", weekly: "Weekly results" };
const STATUS: Record<Run["status"], string> = { requested: "Starting", running: "Running", done: "Done", failed: "Failed" };

/** The pipeline a research run ran, from what it was started with, when the project has several. */
const pipelineName = (run: Run): string | null => {
  try {
    return (JSON.parse(run.input_json ?? "{}") as { pipelineName?: string }).pipelineName ?? null;
  } catch {
    return null;
  }
};

function RunRow({ run, named }: { run: Run; named?: boolean }) {
  const [, openLog] = useOverlayParam("runlog");
  const label = (named && run.kind === "create" && pipelineName(run)) || RUN_LABEL[run.kind];
  return (
    <div className="pl-run">
      <time dateTime={run.started_at}>{fmtAgo(run.started_at)}</time>
      <span className="pl-run__what"><b>{label}, {STATUS[run.status].toLowerCase()}</b>{run.summary ?? run.error ?? ""}</span>
      <Button variant="ghost" size="sm" onClick={() => openLog(run.id)}>Steps</Button>
    </div>
  );
}

interface AgentView { what: string; now: ReactNode; settings: { label: string; value: ReactNode; onClick?: () => void }[]; action?: ReactNode }
interface Actions { go: (to: string) => void; runResearch: () => void; editPipeline: () => void; watch: (runId: string) => void }

/** Every pipeline's schedule, one per line when the project has several. */
function schedule(p: Project): ReactNode {
  if (p.pipelines.length === 1) return whenText(p.pipelines[0]!);
  return p.pipelines.map((x) => <span key={x.id} className="pl-studio__sched">{x.name}: {whenText(x)}</span>);
}

function describe(key: string, d: StudioData, p: Project, { go, runResearch, editPipeline, watch }: Actions): AgentView {
  const pl = p.pipeline;
  const r = p.rules as Project["rules"] & { tone?: string; visuals?: string; banned?: string[] };
  const busy = d.activeRun && d.activeRun.kind === "create";
  const settings = (rows: [string, ReactNode][]) => rows.map(([label, value]) => ({ label, value }));
  switch (key) {
    case "researcher":
      return {
        what: "Finds current angles with web search and hands them to the writer.",
        now: busy ? (
          <>
            <p>Researching since {fmtAgo(d.activeRun!.started_at).toLowerCase()}</p>
            <div><Button size="sm" icon="activity" onClick={() => watch(d.activeRun!.id)}>Watch live</Button></div>
          </>
        ) : <p>Idle. {plural(d.counts.researcher, "idea")} waiting to be drafted.</p>,
        settings: [
          { label: "Themes", value: r.themes?.length ? r.themes.join(", ") : "None yet" },
          { label: "Drafts per run", value: draftsPerRun(pl), onClick: editPipeline },
          { label: p.pipelines.length > 1 ? "Schedules" : "Schedule", value: schedule(p), onClick: editPipeline },
          ...(standingFocus(pl) ? [{ label: "Standing focus", value: standingFocus(pl), onClick: editPipeline }] : []),
        ],
        action: <Button variant="primary" icon="play" disabled={!!busy} onClick={runResearch}>{busy ? "Running" : "Run research"}</Button>,
      };
    case "writer":
      return {
        what: `Turns ideas into posts in ${r.persona?.name ?? "the persona"}'s voice.`,
        now: <p>{plural(d.counts.writer, "draft")} in progress{d.sentBack ? `, ${d.sentBack} sent back by you` : ""}.</p>,
        settings: settings([["Persona", r.persona?.name ?? "Not set"], ["Tone", r.tone ?? "Not set"]]),
      };
    case "designer":
      return {
        what: "Makes the image or short video each post needs.",
        now: <p>{plural(d.counts.designer, "draft")} still {d.counts.designer === 1 ? "needs" : "need"} visuals.</p>,
        settings: settings([["Visual rules", r.visuals ?? "Not set"]]),
      };
    case "critic":
      return {
        what: "Scores each draft and checks it against your rules. Only drafts above your bar reach you.",
        now: <p>{plural(d.counts.critic, "post")} scored below your bar.</p>,
        settings: settings([["Your bar", p.score_threshold], ["Banned claims", r.banned?.length ? plural(r.banned.length, "rule") : "None"]]),
      };
    case "you":
      return {
        what: "You approve, edit, send back or reject. Nothing posts without you.",
        now: <p>{plural(d.counts.you, "post")} waiting for you.</p>,
        settings: [],
        action: <Button variant="primary" disabled={!d.counts.you} onClick={() => go("review")}>Start review</Button>,
      };
    case "scheduler":
      return {
        what: "Approved posts go to your scheduler (Buffer, Postiz or your own) when there's a free slot.",
        now: <p>{plural(d.waitingForSlot, "post")} approved and waiting for a slot.</p>,
        settings: settings([["Scheduler", "Connect in Settings"]]),
      };
    default:
      return {
        what: "Reads how posts did each week and writes plain learnings that feed the next research run.",
        now: <p>{plural(d.counts.analyst, "post")} measured, {plural(d.learnings, "learning")} so far.</p>,
        settings: settings([["Runs", "Weekly, on the routine in Claude"]]),
        action: <Button onClick={() => go("results")}>See results</Button>,
      };
  }
}

type TabId = "live" | "pipeline" | "notes" | "project";
const TABS: readonly Tab<TabId>[] = [
  { id: "live", label: "Live", icon: "activity" },
  { id: "pipeline", label: "Pipelines", icon: "flow" },
  { id: "notes", label: "Notes", icon: "note" },
  { id: "project", label: "Project settings", icon: "settings" },
];

/**
 * Studio, for the project picked in the main menu: Live (the agents and runs),
 * Pipeline (build the steps), Notes (your own raw material) and Project settings (who the project is).
 */
export function Studio() {
  const { project, projects, loading } = useProject();
  const nav = useNavigate();
  const current = project ?? projects[0] ?? null;
  const studio = useStudio(current?.slug ?? "");
  const [params, setParams] = useSearchParams();
  const [, openLog] = useOverlayParam("runlog");
  const asked = params.get("tab");
  const tab: TabId = TABS.some((t) => t.id === asked) ? (asked as TabId) : studio.data?.activeRun ? "live" : "pipeline";
  const pick = (id: TabId) => setParams((p) => { p.set("tab", id); return p; }, { replace: true });
  // Which of the project's pipelines the editor shows (?pipeline=), the first by default.
  const pipeline = current?.pipelines.find((p) => p.id === params.get("pipeline")) ?? current?.pipelines[0];
  const [dirty, setDirty] = useState(false);
  const onDirty = useCallback((d: boolean) => setDirty(d), []);
  const pickPipeline = (id: string | null) => {
    if (dirty && id !== pipeline?.id) return void toast(`Save or discard your changes to ${pipeline?.name} first`, { error: true });
    setDirty(false);
    setParams((p) => { if (id) p.set("pipeline", id); else p.delete("pipeline"); return p; }, { replace: true });
  };

  if (!loading && !current) return <div className="pl-page"><EmptyState title="No projects yet">Add a project in Settings to build its pipeline.</EmptyState></div>;

  return (
    <div className="pl-page pl-studio">
      <div className="pl-studio__head">
        <h1>Studio</h1>
        <Tabs label="Studio" tabs={TABS} value={tab} onChange={pick} />
      </div>
      <div {...tabPanelProps(tab)}>
        {!current ? (
          <Sk h={420} r={14} />
        ) : tab === "pipeline" && pipeline ? (
          <div className="pl-studio__pipes">
            <PipelineSwitcher project={current} value={pipeline.id} onPick={pickPipeline} />
            <PipelineEditor
              key={`${current.id}:${pipeline.id}`}
              project={current}
              pipeline={pipeline}
              onOpenSettings={() => pick("project")}
              onOpenNotes={() => pick("notes")}
              onWatch={openLog}
              onSwitch={pickPipeline}
              onDirty={onDirty}
            />
          </div>
        ) : tab === "notes" ? (
          <NotesPanel key={current.id} project={current} onEditPipeline={() => pick("pipeline")} />
        ) : tab === "project" ? (
          <ProjectSettings key={current.id} project={current} onArchived={() => nav("/p/all/today")} />
        ) : (
          <LiveTab current={current} studio={studio} onEditPipeline={() => pick("pipeline")} />
        )}
      </div>
    </div>
  );
}

function LiveTab({ current, studio, onEditPipeline }: { current: Project; studio: ReturnType<typeof useStudio>; onEditPipeline: () => void }) {
  const nav = useNavigate();
  const [, openRun] = useOverlayParam("run");
  const [, openLog] = useOverlayParam("runlog");
  const [sel, setSel] = useState<string | null>(null);
  const d = studio.data;

  const agents: AgentNode[] = d
    ? [
        { key: "researcher", name: "Researcher", count: d.counts.researcher, word: d.activeRun?.kind === "create" ? "Working" : "Idle", tone: d.activeRun?.kind === "create" ? "busy" : undefined },
        { key: "writer", name: "Writer", count: d.counts.writer, word: d.counts.writer ? "Drafting" : "Idle" },
        { key: "designer", name: "Designer", count: d.counts.designer, word: d.counts.designer ? "Has work" : "Idle" },
        { key: "critic", name: "Critic", count: d.counts.critic, word: d.counts.critic ? "Below bar" : "Idle" },
        { key: "you", name: "You", count: d.counts.you, word: d.counts.you ? `${d.counts.you} to review` : "All clear", tone: d.counts.you ? "you" : undefined },
        { key: "scheduler", name: "Scheduler", count: d.counts.scheduler, word: d.waitingForSlot ? `${d.waitingForSlot} waiting` : "Up to date", tone: d.waitingForSlot ? "warn" : undefined },
        { key: "analyst", name: "Analyst", count: d.counts.analyst, word: "Weekly" },
      ]
    : [];
  const selected = sel ?? (d?.activeRun ? "researcher" : d?.counts.you ? "you" : "researcher");
  const view = d ? describe(selected, d, current, { go: (to) => nav(`/p/${current.slug}/${to}`), runResearch: () => openRun("1"), editPipeline: onEditPipeline, watch: openLog }) : null;
  const name = agents.find((a) => a.key === selected)?.name;

  if (!d || !view) return <div className="pl-studio__live"><Sk h={96} r={14} /><Sk h={320} r={14} /></div>;
  return (
    <div className="pl-studio__live">
      <AgentLine agents={agents} selected={selected} onSelect={setSel} />
      <section className="pl-panel" aria-label={name}>
        <div>
          <h2>{name}</h2>
          <p className="pl-panel__what">{view.what}</p>
          <div className="pl-now">{view.now}</div>
          {view.settings.map((s) => <FoldRow key={s.label} label={s.label} value={s.value} onClick={s.onClick ?? (() => nav(`/p/${current.slug}/studio?tab=project`))} />)}
          {view.action && <div className="pl-panel__acts">{view.action}</div>}
        </div>
        <div>
          <SectionLabel>Last run</SectionLabel>
          {studio.isLoading ? <SkLines n={2} /> : d.runs[0] ? <RunRow run={d.runs[0]} named={current.pipelines.length > 1} /> : <p className="pl-panel__what">No runs yet.</p>}
          {d.runs.length > 1 && (
            <FoldRow label="All runs" value={d.runs.length}>
              <div className="pl-runs">{d.runs.slice(1).map((r) => <RunRow key={r.id} run={r} named={current.pipelines.length > 1} />)}</div>
            </FoldRow>
          )}
        </div>
      </section>
    </div>
  );
}
