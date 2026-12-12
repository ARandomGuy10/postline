import { STEP_INFO, WEEKDAYS, type Pipeline, type Step } from "./pipeline";

/** Saves kept per pipeline. Older ones are dropped when a new save comes in. */
export const PIPELINE_HISTORY_MAX = 10;

/**
 * What a version is: `save` (the editor, save_pipeline or create_pipeline),
 * `restore` (an older version put back) or `before` (the pipeline as it was
 * before history started, kept so the first tracked save can be undone).
 */
export const PIPELINE_VERSION_ACTIONS = ["save", "restore", "before"] as const;
export type PipelineVersionAction = (typeof PIPELINE_VERSION_ACTIONS)[number];

const stepLabel = (s: Step) => s.name || STEP_INFO[s.type].name;
const dayList = (days: readonly string[]) =>
  [...days].sort((a, b) => WEEKDAYS.indexOf(a as never) - WEEKDAYS.indexOf(b as never)).map((d) => d[0]!.toUpperCase() + d.slice(1)).join(" ");
const when = (p: Pipeline) => (p.schedule.enabled ? `${dayList(p.schedule.days) || "no days"} ${String(p.schedule.hour).padStart(2, "0")}:00` : "off");

/**
 * Plain-language changes from `before` to `after`, at most `max` lines, for the
 * history list and the MCP tool. Empty when nothing a person would notice changed.
 */
export function pipelineChanges(before: Pipeline | null, after: Pipeline, max = 4): string[] {
  if (!before) return [];
  const out: string[] = [];
  if (before.name !== after.name) out.push(`Renamed to ${after.name}`);
  if (when(before) !== when(after)) out.push(after.schedule.enabled ? `Runs ${when(after)}` : "Schedule off");
  if (before.keepDays !== after.keepDays) out.push(after.keepDays ? `Keeps ${after.keepDays} days lined up` : "Top-ups off");

  const was = new Map(before.steps.map((s) => [s.id, s]));
  const now = new Map(after.steps.map((s) => [s.id, s]));
  for (const s of after.steps) if (!was.has(s.id)) out.push(`Added ${stepLabel(s)}`);
  for (const s of before.steps) if (!now.has(s.id)) out.push(`Removed ${stepLabel(s)}`);
  for (const s of after.steps) {
    const old = was.get(s.id);
    if (!old) continue;
    if (old.on !== s.on) out.push(`${s.on ? "Turned on" : "Turned off"} ${stepLabel(s)}`);
    else if ((old.session ?? "same") !== (s.session ?? "same")) out.push(s.session === "new" ? `${stepLabel(s)} starts a new session` : `${stepLabel(s)} stays in the same session`);
    else if ((old.cfg.mode ?? "claude") !== (s.cfg.mode ?? "claude")) out.push(`${stepLabel(s)} runs in ${s.cfg.mode === "code" ? "Postline" : "Claude"}`);
    else if (JSON.stringify({ ...old, on: 0 }) !== JSON.stringify({ ...s, on: 0 })) out.push(`Edited ${stepLabel(s)}`);
  }
  const order = (p: Pipeline, keep: Map<string, Step>) => p.steps.filter((s) => keep.has(s.id)).map((s) => s.id).join(",");
  if (order(before, now) !== order(after, was)) out.push("Changed the step order");
  return out.length > max ? [...out.slice(0, max - 1), `and ${out.length - max + 1} more changes`] : out;
}
