import { defaultConfig, STEP_INFO, type Pipeline, type Step, type StepType } from "@postline/shared";

/** Your review has to stay before Schedule; any change that breaks that is refused. A recipe that doesn't make posts has no Schedule. */
export const orderOk = (steps: Step[]) => {
  const r = steps.findIndex((s) => s.type === "review");
  const s = steps.findIndex((x) => x.type === "schedule");
  return r >= 0 && (s < 0 || r < s);
};

export const fixed = (s: Step) => s.type === "review" || s.type === "schedule";

export function newId(steps: Step[], type: StepType): string {
  const ids = new Set(steps.map((s) => s.id));
  if (!ids.has(type)) return type;
  for (let i = 2; ; i++) if (!ids.has(`${type}-${i}`)) return `${type}-${i}`;
}

/** Adds a step at `at`; a step that would land after Schedule goes just before Your review instead. */
export function insertStep(p: Pipeline, type: StepType, at: number): { pipeline: Pipeline; id: string } {
  const id = newId(p.steps, type);
  const s: Step = { id, type, name: "", on: true, instructions: "", cfg: defaultConfig(type) };
  let steps = [...p.steps.slice(0, at), s, ...p.steps.slice(at)];
  if (!orderOk(steps) || at > p.steps.findIndex((x) => x.type === "review")) {
    const rest = p.steps.slice();
    rest.splice(rest.findIndex((x) => x.type === "review"), 0, s);
    steps = rest;
  }
  return { pipeline: { ...p, steps }, id };
}

export function moveStep(p: Pipeline, id: string, to: number): Pipeline | null {
  const from = p.steps.findIndex((s) => s.id === id);
  if (from < 0 || to < 0 || to >= p.steps.length || from === to) return null;
  const steps = [...p.steps];
  const [m] = steps.splice(from, 1);
  steps.splice(to, 0, m!);
  return orderOk(steps) ? { ...p, steps } : null;
}

export const stepName = (s: Step) => s.name || STEP_INFO[s.type].name;
