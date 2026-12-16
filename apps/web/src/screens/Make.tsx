import { useCallback, useState, type ReactNode } from "react";
import { draftsPerRun, PIPELINES_MAX, standingFocus } from "@postline/shared";
import { useNavigate, useSearchParams } from "react-router";
import { Button, EmptyState, FoldRow, SectionLabel, Sk, SkLines, Tabs, tabPanelProps, toast, type Tab } from "../components/ui";
import { PipelineEditor } from "../components/pipeline/PipelineEditor";
import { NewRecipe, whenText } from "../components/pipeline/NewRecipe";
import { RecipeList } from "../components/pipeline/RecipeList";
import { AgentLine, type AgentNode } from "../components/AgentLine";
import type { Project, Run, Studio as StudioData } from "../lib/api";
import { fmtAgo, plural } from "../lib/format";
import { useOverlayParam, useProject } from "../lib/project";
import { useStudio } from "../lib/queries";
import { usePhone } from "../lib/phone";
import { PhoneRecipes } from "../components/phone/PhoneRecipes";
import "./Make.css";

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
  if (!p.pipelines.length) return "No recipes yet";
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
          ...(p.pipelines.length ? [{ label: "Drafts per run", value: draftsPerRun(pl), onClick: editPipeline }] : []),
          { label: p.pipelines.length > 1 ? "Schedules" : "Schedule", value: schedule(p), onClick: editPipeline },
          ...(p.pipelines.length && standingFocus(pl) ? [{ label: "Standing focus", value: standingFocus(pl), onClick: editPipeline }] : []),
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
        action: <Button onClick={() => go("learn")}>Open Learn</Button>,
      };
  }
}

type TabId = "live" | "recipes";
const TABS: readonly Tab<TabId>[] = [
  { id: "recipes", label: "Recipes", icon: "flow" },
  { id: "live", label: "Live", icon: "activity" },
];

/**
 * Make, for the project picked in the main menu: Recipes (build what a run does; the API calls them
 * pipelines) and Live (the agents and runs). Recipes opens on a list; a recipe opens on its own
 * (?pipeline=id), and New recipe is its own page (?new=1, or ?new=<prebuilt id>).
 */
export function Make() {
  const phone = usePhone();
  const [editor, setEditor] = useState(false);
  return phone && !editor ? <PhoneRecipes onOpenEditor={() => setEditor(true)} /> : <DesktopMake />;
}

function DesktopMake() {
  const { project, projects, loading } = useProject();
  const nav = useNavigate();
  const current = project ?? projects[0] ?? null;
  const studio = useStudio(current?.slug ?? "");
  const [params, setParams] = useSearchParams();
  const [, openLog] = useOverlayParam("runlog");
  const asked = params.get("tab");
  const creating = params.get("new");
  // The recipe open in the editor (?pipeline=), if it still exists.
  const pipeline = current?.pipelines.find((p) => p.id === params.get("pipeline"));
  const tab: TabId = pipeline || creating ? "recipes" : TABS.some((t) => t.id === asked) ? (asked as TabId) : studio.data?.activeRun ? "live" : "recipes";
  const [dirty, setDirty] = useState(false);
  const onDirty = useCallback((d: boolean) => setDirty(d), []);
  const go = (next: { tab?: TabId; pipeline?: string | null; new?: string | null }) =>
    setParams((p) => {
      for (const [k, v] of Object.entries(next)) if (v) p.set(k, v); else p.delete(k);
      return p;
    });
  const pick = (id: TabId) => go({ tab: id, pipeline: null, new: null });
  const openRecipe = (id: string | null, force?: boolean) => {
    if (dirty && !force && id !== pipeline?.id) return void toast(`Save or discard your changes to ${pipeline?.name} first`, { error: true });
    setDirty(false);
    go({ tab: "recipes", pipeline: id, new: null });
  };
  const newRecipe = (template?: string) => go({ tab: "recipes", pipeline: null, new: template ?? "1" });

  if (!loading && !current) return <div className="pl-page"><EmptyState title="No projects yet">Add a project in Settings to build its recipes.</EmptyState></div>;

  // A recipe or New recipe: a page of its own, with a way back to the list.
  if (current && (pipeline || creating)) {
    return (
      <div className="pl-page pl-studio">
        <div className="pl-studio__crumb">
          <Button variant="ghost" size="sm" icon="chevron-left" onClick={() => openRecipe(null)}>All recipes</Button>
          {creating && <h1>New recipe</h1>}
        </div>
        {pipeline ? (
          <PipelineEditor
            key={`${current.id}:${pipeline.id}`}
            project={current}
            pipeline={pipeline}
            onOpenSettings={() => nav(`/p/${current.slug}/settings?tab=project`)}
            onOpenNotes={() => nav(`/p/${current.slug}/ideas`)}
            onWatch={openLog}
            onSwitch={openRecipe}
            onDirty={onDirty}
          />
        ) : (
          <NewRecipe project={current} template={creating && creating !== "1" ? creating : undefined} onBack={() => openRecipe(null)} onCreated={(id) => openRecipe(id, true)} />
        )}
      </div>
    );
  }

  const count = current?.pipelines.length ?? 0;
  return (
    <div className="pl-page pl-studio">
      <div className="pl-studio__head">
        <h1>Recipes</h1>
        <Tabs label="Make" tabs={TABS} value={tab} onChange={pick} />
        <span className="pl-studio__grow" />
        {tab === "recipes" && count > 0 && (
          <Button variant="primary" icon="plus" disabled={count >= PIPELINES_MAX} onClick={() => newRecipe()}>New recipe</Button>
        )}
      </div>
      <div {...tabPanelProps(tab)}>
        {!current ? (
          <Sk h={420} r={14} />
        ) : tab === "recipes" ? (
          <RecipeList project={current} runs={studio.data?.runs ?? []} onOpen={openRecipe} onNew={newRecipe} />
        ) : (
          <LiveTab current={current} studio={studio} onEditPipeline={() => (current.pipelines[0] ? openRecipe(current.pipelines[0].id) : pick("recipes"))} />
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
          {view.settings.map((s) => <FoldRow key={s.label} label={s.label} value={s.value} onClick={s.onClick ?? (() => nav(`/p/${current.slug}/settings?tab=project`))} />)}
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
