import { nextRun, OUTPUT_INFO, type Pipeline } from "@postline/shared";
import { Button, EmptyState, Sk, toast } from "../ui";
import { whenText } from "../pipeline/NewRecipe";
import { ApiError, type Project, type Run } from "../../lib/api";
import { displayTz, fmtAgo, fmtTime, plural } from "../../lib/format";
import { useOverlayParam, useProject } from "../../lib/project";
import { useRuns, useSavePipeline, useStartRun } from "../../lib/queries";
import { EditOnComputer } from "./EditOnComputer";
import "./phone.css";

/** The pipeline a run is running: the one it was started with, else the project's first. */
const runPipeline = (run: Run, project: Project): string | undefined => {
  try {
    return (JSON.parse(run.input_json ?? "{}") as { pipelineId?: string }).pipelineId ?? project.pipelines[0]?.id;
  } catch {
    return project.pipelines[0]?.id;
  }
};

/**
 * Recipes on a phone: run one now, pause or resume its schedule, watch a run. Steps, skills and
 * tools are edited on a computer; "Open here" shows the full editor anyway.
 */
export function PhoneRecipes({ onOpenEditor }: { onOpenEditor: () => void }) {
  const { slug, project, projects, loading } = useProject();
  const shown = project ? [project] : projects;
  const runs = useRuns(slug === "all" ? undefined : slug);
  const active = (runs.data ?? []).filter((r) => r.kind === "create" && (r.status === "requested" || r.status === "running"));
  const total = shown.reduce((n, p) => n + p.pipelines.length, 0);

  if (loading) return <div className="pl-ph" aria-busy="true"><Sk w={220} h={84} /><Sk h={150} r={22} /><Sk h={150} r={22} /></div>;
  if (!shown.length) return <div className="pl-ph"><EmptyState title="No projects yet">Add a project on a computer to build its recipes.</EmptyState></div>;

  if (!total)
    return (
      <div className="pl-ph">
        <p className="pl-ph__kick">Recipes · <b>{project?.name ?? "All projects"}</b></p>
        <EmptyState title="No recipes yet" action={<Button size="sm" onClick={onOpenEditor}>Open here</Button>}>
          A recipe is what a run does: research, write, check, then hand the results to you. Make one on a computer, where there's room to pick its steps.
        </EmptyState>
      </div>
    );

  return (
    <div className="pl-ph">
      <p className="pl-ph__kick">Recipes · <b>{project?.name ?? "All projects"}</b></p>
      <h1 className="pl-ph__head">
        {plural(total, "recipe")}.
        <span>{active.length ? `${active.length} running now.` : "None running."}</span>
      </h1>
      {shown.flatMap((p) =>
        p.pipelines.map((pl) => (
          <RecipeCard key={`${p.id}:${pl.id}`} project={p} pipeline={pl} named={!project} run={active.find((r) => r.project_id === p.id && runPipeline(r, p) === pl.id) ?? null} />
        )),
      )}
      <EditOnComputer action={<Button size="sm" onClick={onOpenEditor}>Open here</Button>}>Edit steps on a computer</EditOnComputer>
    </div>
  );
}

function RecipeCard({ project, pipeline, run, named }: { project: Project; pipeline: Pipeline; run: Run | null; named: boolean }) {
  const save = useSavePipeline();
  const start = useStartRun();
  const [, openLog] = useOverlayParam("runlog");
  const scheduled = pipeline.schedule.days.length > 0;
  const on = scheduled && pipeline.schedule.enabled;
  const next = on ? nextRun(pipeline, new Date(), displayTz()) : null;
  const state = run ? { text: "Running", tone: "positive" } : scheduled && !on ? { text: "Paused", tone: "faint" } : next ? { text: `Next ${fmtTime(next.toISOString())}`, tone: "faint" } : null;

  const toggle = () =>
    save.mutate(
      { id: project.id, pipeline: { ...pipeline, schedule: { ...pipeline.schedule, enabled: !on } }, scoreThreshold: project.score_threshold },
      {
        onSuccess: () => toast(on ? `Paused ${pipeline.name}` : `${pipeline.name} runs on its schedule again`),
        onError: (e) => toast(e.message, { error: true }),
      },
    );
  const runNow = () =>
    start.mutate(
      { kind: "create", projectId: project.id, pipelineId: pipeline.id },
      {
        onSuccess: ({ run: r }) => {
          if (r.status === "failed") toast(r.error ?? "The run failed", { error: true });
          else if (r.status === "done") toast(r.summary?.split(". ")[0] ?? "Drafts ready");
          else toast(`${pipeline.name} started`);
        },
        onError: (e) => toast(e instanceof ApiError && e.code === "run_active" ? `${pipeline.name} is already running` : e.message, { error: true }),
      },
    );

  return (
    <section className="pl-phonecard" aria-label={pipeline.name}>
      <div className="pl-phonecard__head">
        <h2>{pipeline.name}</h2>
        {state && <span className="pl-recipe__state" data-tone={state.tone}>{state.text}</span>}
      </div>
      <p className="pl-phonecard__sub">
        {named && `${project.name} · `}{scheduled && !on ? "Schedule paused" : whenText(pipeline)} · {OUTPUT_INFO[pipeline.makes].name.toLowerCase()}
        {run && <><br />Started {fmtAgo(run.started_at).toLowerCase()}</>}
      </p>
      <div className="pl-phonecard__acts">
        {run ? (
          <Button icon="activity" onClick={() => openLog(run.id)}>Watch</Button>
        ) : (
          <Button icon="play" disabled={start.isPending} onClick={runNow}>Run now</Button>
        )}
        {scheduled && <Button icon={on ? "pause" : "play"} disabled={save.isPending} onClick={toggle}>{on ? "Pause" : "Resume"}</Button>}
      </div>
    </section>
  );
}
