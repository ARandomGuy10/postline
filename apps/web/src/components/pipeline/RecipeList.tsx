import { useMemo, useState } from "react";
import { nextRun, pipelineProblems, PIPELINES_MAX, TEMPLATES, type Pipeline } from "@postline/shared";
import { Button, EmptyHero, Ghost, Icon, Pager, SearchBox, type PageSize } from "../ui";
import type { Project, Run } from "../../lib/api";
import { displayTz, fmtAgo, fmtDayTime } from "../../lib/format";
import { whenText } from "./NewRecipe";
import { makesText, OUTPUT_ICON } from "./RecipePicker";
import "./RecipeList.css";

/** The recipe a run ran: the one it was started with, else (older runs) the one by that name, else the first. */
export function runRecipe(run: Run, pipelines: Pipeline[]): string | undefined {
  try {
    const input = JSON.parse(run.input_json ?? "{}") as { pipelineId?: string; pipelineName?: string };
    return input.pipelineId ?? pipelines.find((p) => p.name === input.pipelineName)?.id ?? pipelines[0]?.id;
  } catch {
    return pipelines[0]?.id;
  }
}

const STATUS: Record<Run["status"], string> = { requested: "starting", running: "running", done: "done", failed: "failed" };

/**
 * Recipes, closed: one row per recipe with what it makes, when it starts, whether it's ready and
 * its last run. A row opens the recipe. With none, a quiet page that says what a recipe is.
 */
export function RecipeList({ project, runs, onOpen, onNew }: { project: Project; runs: Run[]; onOpen: (id: string) => void; onNew: (template?: string) => void }) {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<PageSize>(10);
  const all = project.pipelines;
  const lastRun = useMemo(() => {
    const m = new Map<string, Run>();
    for (const r of runs) {
      if (r.kind !== "create") continue;
      const id = runRecipe(r, all);
      if (id && !m.has(id)) m.set(id, r);
    }
    return m;
  }, [runs, all]);

  if (!all.length) return <RecipesEmpty onNew={onNew} />;

  const shown = q.trim() ? all.filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase())) : all;
  const rows = shown.slice((page - 1) * pageSize, page * pageSize);
  return (
    <section className="pl-glasscard pl-rl" aria-label="Recipes in this project">
      <div className="pl-rl__search">
        <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} label="Search recipes" />
      </div>
      {rows.length ? (
        <ul className="pl-rl__list">
          {rows.map((p) => <RecipeRow key={p.id} project={project} pipeline={p} run={lastRun.get(p.id) ?? null} onOpen={() => onOpen(p.id)} />)}
        </ul>
      ) : (
        <p className="pl-rl__none">No recipe called "{q.trim()}". Clear the search to see all {all.length}.</p>
      )}
      <div className="pl-rl__foot">
        <span>{all.length >= PIPELINES_MAX ? `A project can have ${PIPELINES_MAX} recipes` : "Voice, themes and accounts are shared in Project settings"}</span>
        <Pager page={page} pageSize={pageSize} total={shown.length} onPage={setPage} onPageSize={(s) => { setPageSize(s); setPage(1); }} />
      </div>
    </section>
  );
}

function RecipeRow({ project, pipeline: p, run, onOpen }: { project: Project; pipeline: Pipeline; run: Run | null; onOpen: () => void }) {
  const problems = pipelineProblems(p, project.rules);
  const running = run && (run.status === "requested" || run.status === "running");
  const paused = !p.schedule.enabled && p.schedule.days.length > 0 && !p.keepDays;
  const next = p.schedule.enabled ? nextRun(p, new Date(), displayTz()) : null;
  const state = running
    ? { tone: "busy", icon: "activity" as const, text: "Running now" }
    : problems.length
      ? { tone: "warn", icon: "alert" as const, text: problems.length === 1 ? "1 step to finish" : `${problems.length} steps to finish` }
      : { tone: "ok", icon: "done" as const, text: next ? `Ready, next ${fmtDayTime(next.toISOString())}` : "Ready" };
  return (
    <li>
      <button type="button" className="pl-rl__row" onClick={onOpen}>
        <span className="pl-rl__icon" aria-hidden="true"><Icon name={OUTPUT_ICON[p.makes]} size={18} /></span>
        <span className="pl-rl__main">
          <b>{p.name}</b>
          <span>{makesText(p.makes)} · {paused ? "Schedule off" : whenText(p)}</span>
        </span>
        <span className="pl-rl__state" data-tone={state.tone}><Icon name={state.icon} size={14} />{state.text}</span>
        <span className="pl-rl__last">{run ? <>Last run {fmtAgo(run.started_at).toLowerCase()}, {STATUS[run.status]}</> : "Never run"}</span>
        <Icon name="chevron-right" size={16} />
      </button>
    </li>
  );
}

/** Two prebuilt recipes offered as one-tap starts on the empty page. */
const STARTERS = ["basic", "scripts"].map((id) => TEMPLATES.find((t) => t.id === id)).filter((t) => !!t);

function RecipesEmpty({ onNew }: { onNew: (template?: string) => void }) {
  return (
    <EmptyHero
      title="No recipes yet"
      ghost={
        <div className="pl-glasscard pl-rl__ghost">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="pl-rl__ghostrow"><Ghost h={40} w={40} round /><div><Ghost h={14} w="45%" /><Ghost h={12} w="75%" /></div></div>
          ))}
        </div>
      }
      action={
        <div className="pl-rl__start">
          <Button variant="primary" icon="plus" onClick={() => onNew()}>New recipe</Button>
          {STARTERS.length > 0 && (
            <div className="pl-rl__starters" role="group" aria-label="Or start with">
              <span>Or start with</span>
              {STARTERS.map((t) => <Button key={t.id} size="sm" variant="ghost" onClick={() => onNew(t.id)}>{t.name}</Button>)}
            </div>
          )}
        </div>
      }
    >
      A recipe is what a run does: research, write, check, then hand the results to you. Start from a prebuilt one or build your own, step by step.
    </EmptyHero>
  );
}
