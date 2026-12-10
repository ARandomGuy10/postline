import { useState } from "react";
import { nextRun, pipelineProblems, PIPELINES_MAX, TEMPLATES, type Pipeline, type Weekday } from "@postline/shared";
import { Button, Field, Icon, OptionCards, Select, Sheet, TextInput, toast } from "../ui";
import type { Project } from "../../lib/api";
import { DISPLAY_TZ, fmtDayTime } from "../../lib/format";
import { useCreatePipeline } from "../../lib/queries";
import "./PipelineSwitcher.css";

const DAY: Record<Weekday, string> = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" };

/** "Mon and Thu at 08:00", "Keeps 7 days covered" or "When you press Run". */
export function whenText(p: Pipeline): string {
  if (p.schedule.enabled && p.schedule.days.length) {
    const days = p.schedule.days.length === 7 ? "Every day" : p.schedule.days.length <= 2 ? p.schedule.days.map((d) => DAY[d]).join(" and ") : p.schedule.days.map((d) => DAY[d]).join(", ");
    return `${days} at ${String(p.schedule.hour).padStart(2, "0")}:00`;
  }
  if (p.keepDays) return `Keeps ${p.keepDays} days covered`;
  return "When you press Run";
}

/**
 * The project's pipelines as a row of cards above the editor (say Posts and Reels):
 * each shows when it starts and whether it's ready. The last card adds one.
 */
export function PipelineSwitcher({ project, value, onPick }: { project: Project; value: string; onPick: (id: string) => void }) {
  const [adding, setAdding] = useState(false);
  const full = project.pipelines.length >= PIPELINES_MAX;
  return (
    <>
      <div className="pl-psw" role="tablist" aria-label="Pipelines in this project">
        {project.pipelines.map((p) => {
          const problems = pipelineProblems(p, project.rules);
          const next = p.schedule.enabled ? nextRun(p, new Date(), DISPLAY_TZ) : null;
          return (
            <button key={p.id} type="button" role="tab" aria-selected={p.id === value} className="pl-psw__card" onClick={() => onPick(p.id)}>
              <b>{p.name}</b>
              <span className="pl-psw__when">{whenText(p)}</span>
              <span className="pl-psw__state" data-ok={!problems.length}>
                <Icon name={problems.length ? "alert" : "done"} size={14} />
                <span>{problems.length ? (problems.length === 1 ? "1 step to finish" : `${problems.length} steps to finish`) : next ? `Ready, next ${fmtDayTime(next.toISOString())}` : "Ready"}</span>
              </span>
            </button>
          );
        })}
        <button type="button" className="pl-psw__add" disabled={full} title={full ? `A project can have ${PIPELINES_MAX} pipelines` : undefined} onClick={() => setAdding(true)}>
          <Icon name="plus" size={16} />
          New pipeline
        </button>
      </div>
      {adding && <NewPipelineSheet project={project} from={value} onClose={() => setAdding(false)} onCreated={(id) => { setAdding(false); onPick(id); }} />}
    </>
  );
}

type Start = "empty" | "copy" | "template";

/** Name it, then start empty, from a copy of one of the project's pipelines, or from a template. */
export function NewPipelineSheet({ project, from, onClose, onCreated, copy }: { project: Project; from: string; onClose: () => void; onCreated: (id: string) => void; copy?: boolean }) {
  const source = project.pipelines.find((p) => p.id === from) ?? project.pipelines[0]!;
  const [name, setName] = useState(copy ? `${source.name} copy` : "");
  const [start, setStart] = useState<Start>(copy ? "copy" : "empty");
  const [copyOf, setCopyOf] = useState(source.id);
  const [template, setTemplate] = useState(TEMPLATES[0]!.id);
  const create = useCreatePipeline();
  const submit = () =>
    create.mutate(
      { id: project.id, name: name.trim(), ...(start === "copy" ? { copyOf } : { template: start === "empty" ? "empty" : template }) },
      {
        onSuccess: ({ pipeline }) => {
          toast(`${pipeline.name} added. Build its steps, then save`);
          onCreated(pipeline.id);
        },
        onError: (e) => toast(e.message, { error: true }),
      },
    );
  return (
    <Sheet
      open
      onClose={onClose}
      title={copy ? "Duplicate pipeline" : "New pipeline"}
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="primary" disabled={!name.trim() || create.isPending} onClick={submit}>{create.isPending ? "Adding" : copy ? "Duplicate" : "Create pipeline"}</Button></>}
    >
      <div className="pl-psw__form">
        <Field label="Name" htmlFor="np-name">
          <TextInput id="np-name" value={name} onChange={(v) => setName(v.slice(0, 60))} placeholder="Reels, Weekly thread, Launch posts" autoFocus />
        </Field>
        {!copy && (
          <Field label="Start from">
            <OptionCards<Start>
              label="Start from"
              value={start}
              onChange={setStart}
              options={[
                { value: "empty", label: "Empty", detail: "Only Your review and Schedule. You add each step, in your own words if you like" },
                { value: "copy", label: "A copy", detail: "Same steps and skills as one of this project's pipelines, schedule off" },
                { value: "template", label: "A template", detail: TEMPLATES.map((t) => t.name).join(", ") },
              ]}
            />
          </Field>
        )}
        {start === "copy" && project.pipelines.length > 1 && (
          <Field label="Copy" htmlFor="np-copy">
            <Select id="np-copy" label="Copy" value={copyOf} onChange={setCopyOf} options={project.pipelines.map((p) => ({ value: p.id, label: p.name }))} />
          </Field>
        )}
        {start === "template" && (
          <Field label="Template" htmlFor="np-tmpl">
            <Select id="np-tmpl" label="Template" value={template} onChange={setTemplate} options={TEMPLATES.map((t) => ({ value: t.id, label: t.name }))} />
          </Field>
        )}
        <p className="pl-psw__note">Voice, themes, accounts, guardrails and your score bar come from project settings and are shared. A pipeline holds its own steps and when it starts.</p>
      </div>
    </Sheet>
  );
}
