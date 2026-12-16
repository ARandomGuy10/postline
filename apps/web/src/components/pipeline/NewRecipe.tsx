import { useState, type ReactNode } from "react";
import { OUTPUT_INFO, OUTPUTS, TEMPLATES, type Output, type Pipeline, type Weekday } from "@postline/shared";
import { Button, Field, OptionCards, Select, Sheet, TextInput, toast } from "../ui";
import type { Project } from "../../lib/api";
import { useCreatePipeline } from "../../lib/queries";
import { RecipePicker } from "./RecipePicker";
import "./NewRecipe.css";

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

type Start = "empty" | "copy" | "template";

/**
 * The state and fields of a new recipe: name it, then start from a prebuilt recipe (grouped by
 * what it makes), a copy of one of the project's recipes, or empty with only Your review (and
 * Schedule, for posts). Shared by the New recipe page and the Duplicate sheet.
 */
function useNewRecipe(project: Project, { from, copy, template: firstTemplate }: { from?: string; copy?: boolean; template?: string }) {
  const source = project.pipelines.find((p) => p.id === from) ?? project.pipelines[0];
  const firstT = TEMPLATES.find((t) => t.id === firstTemplate) ?? TEMPLATES[0]!;
  const [name, setName] = useState(copy && source ? `${source.name} copy` : firstT.name);
  const [start, setStart] = useState<Start>(copy ? "copy" : "template");
  const [copyOf, setCopyOf] = useState(source?.id ?? "");
  const [template, setTemplate] = useState(firstT.id);
  const [makes, setMakes] = useState<Output>("post");
  // The name follows the prebuilt recipe picked, until the owner types their own.
  const [named, setNamed] = useState(!!copy);
  const create = useCreatePipeline();
  const submit = (onCreated: (id: string) => void) =>
    create.mutate(
      { id: project.id, name: name.trim(), ...(start === "copy" ? { copyOf } : start === "empty" ? { template: "empty", makes } : { template }) },
      {
        onSuccess: ({ pipeline }) => {
          toast(`${pipeline.name} added. Build its steps, then save`);
          onCreated(pipeline.id);
        },
        onError: (e) => toast(e.message, { error: true }),
      },
    );

  const nameField = (
    <Field label="Name" htmlFor="np-name">
      <TextInput id="np-name" value={name} onChange={(v) => { setName(v.slice(0, 60)); setNamed(true); }} placeholder="Reels, Weekly thread, Launch posts" autoFocus={!!copy} />
    </Field>
  );
  const startField = !copy && (
    <Field label="Start from">
      <OptionCards<Start>
        label="Start from"
        value={start}
        onChange={setStart}
        options={[
          { value: "template", label: "A prebuilt recipe", detail: "Posts, scripts to film or reels. You can change every step after" },
          ...(project.pipelines.length ? [{ value: "copy" as const, label: "A copy", detail: "Same steps and skills as one of this project's recipes, schedule off" }] : []),
          { value: "empty", label: "Empty", detail: "Only Your review. You add each step, in your own words if you like" },
        ]}
      />
    </Field>
  );
  const detail: ReactNode = (
    <>
      {start === "template" && (
        <RecipePicker
          value={template}
          onPick={(t) => {
            setTemplate(t.id);
            if (!named) setName(t.name);
          }}
        />
      )}
      {start === "empty" && (
        <Field label="Makes">
          <OptionCards<Output> label="Makes" value={makes} onChange={setMakes} options={OUTPUTS.map((o) => ({ value: o, label: OUTPUT_INFO[o].name, detail: OUTPUT_INFO[o].desc, tag: OUTPUT_INFO[o].needs ? "Coming later" : undefined }))} />
        </Field>
      )}
      {start === "copy" && project.pipelines.length > 1 && (
        <Field label="Copy" htmlFor="np-copy">
          <Select id="np-copy" label="Copy" value={copyOf} onChange={setCopyOf} options={project.pipelines.map((p) => ({ value: p.id, label: p.name }))} />
        </Field>
      )}
    </>
  );
  return { nameField, startField, detail, submit, ready: !!name.trim() && !create.isPending, pending: create.isPending };
}

const SHARED_NOTE = "Voice, themes, accounts, guardrails and your score bar come from project settings and are shared. A recipe holds its own steps and when it starts.";

/** Duplicate (or add) a recipe in a sheet, from inside the editor. */
export function NewPipelineSheet({ project, from, onClose, onCreated, copy }: { project: Project; from: string; onClose: () => void; onCreated: (id: string) => void; copy?: boolean }) {
  const r = useNewRecipe(project, { from, copy });
  return (
    <Sheet
      open
      onClose={onClose}
      title={copy ? "Duplicate recipe" : "New recipe"}
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="primary" disabled={!r.ready} onClick={() => r.submit(onCreated)}>{r.pending ? "Adding" : copy ? "Duplicate" : "Create recipe"}</Button></>}
    >
      <div className="pl-psw__form">
        {r.nameField}
        {r.startField}
        {r.detail}
        <p className="pl-psw__note">{SHARED_NOTE}</p>
      </div>
    </Sheet>
  );
}

/**
 * Recipes > New recipe, as its own page: what to start from on the left, its name and Create on
 * the right, so picking a prebuilt recipe has room to breathe. `template` preselects one.
 */
export function NewRecipe({ project, template, onBack, onCreated }: { project: Project; template?: string; onBack: () => void; onCreated: (id: string) => void }) {
  const r = useNewRecipe(project, { template });
  return (
    <div className="pl-newr">
      <section className="pl-glasscard pl-newr__pick" aria-label="Start from">
        {r.startField}
        {r.detail}
      </section>
      <aside className="pl-glasscard pl-newr__side" aria-label="Name and create">
        {r.nameField}
        <p className="pl-psw__note">{SHARED_NOTE}</p>
        <div className="pl-newr__acts">
          <Button variant="ghost" onClick={onBack}>Cancel</Button>
          <Button variant="primary" icon="check" disabled={!r.ready} onClick={() => r.submit(onCreated)}>{r.pending ? "Creating" : "Create recipe"}</Button>
        </div>
      </aside>
    </div>
  );
}
