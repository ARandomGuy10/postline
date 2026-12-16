import { useEffect, useMemo, useState, type DragEvent, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  BRIEF_FROM_SETTINGS, defaultStepBrief, nextRun, pipelineProblems, pipelineWarnings, pipelineSchema, SCORE_WEIGHTS, SCORE_KEYS, STEP_INFO, STEP_KINDS, STEP_TYPES, stepTools, stepWho, isClaudeStep, isCodeCheck, CODE_MODE_TYPES,
  TEMPLATES, TOOL_NAME, WEEKDAYS, NEED_TEXT, OUTPUT_INFO, OUTPUTS, templateMakes, toScheduler, withMakes, type Output, type Pipeline, type Step, type StepConfig, type StepKind, type StepType, type Weekday,
} from "@postline/shared";
import { Button, Chip, Field, FoldRow, Icon, IconButton, Menu, NumberStepper, OptionCards, SearchBox, Segmented, Select, Sheet, Switch, SwitchRow, TagInput, TextArea, TextInput, TextList, toast, type IconName } from "../ui";
import { api, ApiError, type PipelineVersion, type Project } from "../../lib/api";
import { displayTz, fmtAgo, fmtDayTime, tzCity } from "../../lib/format";
import { useConfig, useDeletePipeline, useRestorePipelineVersion, useSavePipeline, useSkills, useStartRun } from "../../lib/queries";
import { NewPipelineSheet } from "./NewRecipe";
import { OUTPUT_ICON, RecipePicker, SOON } from "./RecipePicker";
import { HistorySheet } from "./HistorySheet";
import { StepTools } from "./StepTools";
import { skillNames, StepSkills } from "./StepSkills";
import { fixed, insertStep, moveStep, newId, orderOk, stepName } from "./model";
import "./PipelineEditor.css";

const ICON: Record<StepType, IconName> = {
  notes: "note", web: "globe", trends: "results", watch: "eye", source: "link", angles: "bulb", calendar: "calendar", draft: "write", repurpose: "split",
  visual: "image", video: "film", slop: "scan", score: "gauge", rules: "safe", facts: "quote", critic: "users", review: "user", schedule: "send", custom: "braces",
  script: "script", clips: "film", cut: "scissors",
};
const KIND_NAME: Record<StepKind, string> = { research: "Research", ideas: "Ideas", create: "Create", check: "Check", you: "You", publish: "Publish" };
const DAY: Record<Weekday, string> = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" };
const HOURS = Array.from({ length: 24 }, (_, h) => ({ value: h, label: `${String(h).padStart(2, "0")}:00` }));
const HOOKS = [{ value: "number", label: "Number first" }, { value: "question", label: "Question" }, { value: "contrarian", label: "Contrarian" }, { value: "story", label: "Story" }] as const;
const WHO = { claude: "Claude", you: "You", postline: "Postline", computer: "Your computer" } as const;
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
// "Money data (e.g. ...)" reads as "Money data" in one-line summaries; the inspector shows the rest.
const themeTitle = (t: string) => t.replace(/\s*\(.+\)$/, "");
const list = (a: string[]) => (a.length <= 2 ? a.join(" and ") : `${a.slice(0, 2).join(", ")} and ${a.length - 2} more`);

function triggerText(p: Pipeline): string {
  const parts: string[] = [];
  if (p.schedule.enabled && p.schedule.days.length) {
    const days = p.schedule.days.length === 7 ? "Every day" : p.schedule.days.map((d) => DAY[d]).join(" and ");
    parts.push(`${days} at ${String(p.schedule.hour).padStart(2, "0")}:00`);
  }
  if (p.keepDays) parts.push(`${parts.length ? "and w" : "W"}hen fewer than ${p.keepDays} days are covered`);
  return parts.length ? parts.join(", ") : "Only when you press Run now";
}

function summary(s: Step, r: Project["rules"], bar: number): string {
  const c = s.cfg;
  if (s.type === "slop" && isCodeCheck(s)) return "Flags phrasing that reads as AI-written, on every draft";
  switch (s.type) {
    case "web": return r.themes.length ? `${list(r.themes.map(themeTitle))}${c.prefer?.length ? `, prefers ${list(c.prefer)}` : ""}` : "No themes yet";
    case "trends": return "X, Reddit and YouTube, this week";
    case "watch": return c.handles?.length ? list(c.handles) : "No accounts yet";
    case "source": return c.url || "No link yet";
    case "angles": return `${c.count ?? 6} distinct angles, none you've posted`;
    case "draft": { const m = c.mix ?? { text: 0, image: 0, video: 0 }; return `${c.perRun ?? 6} drafts: ${m.text} text, ${m.image} image, ${m.video} video`; }
    case "score": return `Sends drafts scoring ${bar} or more to you`;
    case "rules": return `${r.banned.length} banned claims, links ${r.links.linkPlacement === "body" ? "in the post" : r.links.linkPlacement === "none" ? "nowhere" : "in the first reply"}, ${r.hashtags.max} hashtags at most`;
    case "facts": { const n = r.facts?.length ?? 0; return n ? `Checks claims against sources and ${n} product ${n === 1 ? "fact" : "facts"}` : STEP_INFO.facts.desc; }
    case "review": return "Nothing goes further without you";
    case "schedule": return "Approved posts go to your scheduler's free slots";
    case "custom": return s.instructions || "Write what Claude should do";
    default: return STEP_INFO[s.type].desc;
  }
}

const withSkills = (text: string, s: Step) => {
  const n = s.cfg.skillIds?.length ?? 0;
  return n ? `${text} · ${n} skill${n > 1 ? "s" : ""}` : text;
};

/**
 * Make > Recipes (pipelines in the API): one of the project's pipelines, its steps on one spine,
 * a library to add more, an inspector for the selected step, and the trigger
 * that starts it. Shared project settings (themes, voice, guardrails) show here read-only.
 */
export function PipelineEditor({ project, pipeline, onOpenSettings, onOpenNotes, onWatch, onSwitch, onDirty }: {
  project: Project;
  pipeline: Pipeline;
  onOpenSettings: () => void;
  onOpenNotes: () => void;
  onWatch: (runId: string) => void;
  /** Shows another of the project's pipelines after a duplicate, or the list (null) after a delete; force skips the unsaved-changes check. */
  onSwitch: (pipelineId: string | null, force?: boolean) => void;
  onDirty?: (dirty: boolean) => void;
}) {
  const [p, setP] = useState<Pipeline>(pipeline);
  const [bar, setBar] = useState(project.score_threshold);
  const [sel, setSel] = useState<string>(pipeline.steps[0]?.id ?? "trigger");
  const [sheet, setSheet] = useState<null | { kind: "library"; at: number } | { kind: "templates" } | { kind: "paste" } | { kind: "duplicate" } | { kind: "delete" } | { kind: "history" }>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const save = useSavePipeline();
  const remove = useDeletePipeline();
  const restore = useRestorePipelineVersion();
  const start = useStartRun();
  const engine = useConfig().data?.ai.engine;
  const rules = project.rules;

  const dirty = !same(p, pipeline) || bar !== project.score_threshold;
  useEffect(() => onDirty?.(dirty), [dirty, onDirty]);
  const problems = useMemo(() => pipelineProblems(p, rules), [p, rules]);
  const problemOf = (id: string) => problems.find((x) => x.stepId === id)?.message;
  const general = problems.find((x) => x.stepId === null)?.message;
  // Warnings don't stop a run; a step that also has a problem shows the problem.
  const warnings = useMemo(() => pipelineWarnings(p, engine), [p, engine]);
  const warningOf = (id: string) => warnings.filter((x) => x.stepId === id).map((x) => x.message).join(". ") || undefined;
  const warnCount = new Set(warnings.map((x) => x.stepId)).size;
  const reviewAt = p.steps.findIndex((s) => s.type === "review");

  const setStep = (id: string, patch: Partial<Step>) => setP((cur) => ({ ...cur, steps: cur.steps.map((s) => (s.id === id ? { ...s, ...patch } : s)) }));
  const setCfg = (id: string, patch: StepConfig) => setP((cur) => ({ ...cur, steps: cur.steps.map((s) => (s.id === id ? { ...s, cfg: { ...s.cfg, ...patch } } : s)) }));
  const move = (id: string, to: number) => {
    const next = moveStep(p, id, to);
    if (next) setP(next);
    else toast("Your review has to stay before Schedule", { error: true });
  };

  const submit = () =>
    save.mutate(
      { id: project.id, pipeline: p, scoreThreshold: bar },
      {
        onSuccess: () => {
          const next = p.schedule.enabled ? nextRun(p, new Date(), displayTz()) : null;
          toast(next ? `Saved. Next run ${fmtDayTime(next.toISOString())}` : "Saved");
        },
        onError: (e) => toast(e.message, { error: true }),
      },
    );
  // Lives here, not in the history sheet, so the toast's Undo still works after the sheet closes.
  const restoreVersion = (v: PipelineVersion, undoTo?: string) =>
    restore.mutate(
      { id: project.id, pipelineId: p.id, versionId: v.id },
      {
        onSuccess: ({ pipeline: next }) => {
          setP(next);
          if (!undoTo) return void toast("Undone");
          toast(`Restored the version from ${fmtAgo(v.createdAt).toLowerCase()}`, { undo: () => restoreVersion({ ...v, id: undoTo }) });
        },
        onError: (e) => toast(e.message, { error: true }),
      },
    );
  const run = (count?: number) =>
    start.mutate(
      { kind: "create", projectId: project.id, pipelineId: p.id, count },
      {
        onSuccess: ({ run }) => {
          if (run.status === "done") toast(run.summary?.split(". ")[0] ?? "Drafts ready");
          else if (run.status === "failed") toast(run.error ?? "The run failed", { error: true });
          else onWatch(run.id);
        },
        onError: (e) => toast(e instanceof ApiError && e.code === "run_active" ? `${p.name} is already running` : e.message, { error: true }),
      },
    );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(p, null, 2));
      toast("Copied. Ask Claude to change it, then paste it back");
    } catch {
      toast("Couldn't reach the clipboard", { error: true });
    }
  };

  const onDragOver = (e: DragEvent, s: Step) => {
    if (!dragId) return;
    e.preventDefault();
    setOverId(s.id);
  };
  const onDrop = (e: DragEvent, s: Step) => {
    e.preventDefault();
    if (dragId && dragId !== s.id) move(dragId, p.steps.findIndex((x) => x.id === s.id));
    setDragId(null);
    setOverId(null);
  };

  const selected = p.steps.find((s) => s.id === sel) ?? null;
  const status = general ?? (problems.length ? `${problems.length} ${problems.length === 1 ? "step" : "steps"} to finish before it can run` : warnCount ? `Ready to run, ${warnCount} ${warnCount === 1 ? "step" : "steps"} to check` : "Ready to run");

  return (
    <div className="pl-pe">
      <div className="pl-pe__bar">
        <span className="pl-pe__status" data-ok={!problems.length} data-warn={!problems.length && warnings.length ? true : undefined}>
          <Icon name={problems.length || warnings.length ? "alert" : "done"} size={16} />
          {status}
        </span>
        <span className="pl-pe__grow" />
        {dirty ? (
          <>
            <Button variant="ghost" onClick={() => { setP(pipeline); setBar(project.score_threshold); }}>Discard</Button>
            <Button variant="primary" icon="check" disabled={save.isPending} onClick={submit}>{save.isPending ? "Saving" : "Save"}</Button>
          </>
        ) : (
          <>
            <Button variant="ghost" disabled={!!problems.length || start.isPending} onClick={() => run(1)}>Test with 1 {toScheduler(p.makes) ? "draft" : OUTPUT_INFO[p.makes].one.toLowerCase()}</Button>
            <Button variant="primary" icon="play" disabled={!!problems.length || start.isPending} onClick={() => run()}>{start.isPending ? "Starting" : "Run now"}</Button>
          </>
        )}
        <Menu
          trigger={<IconButton icon="more" label="More" />}
          items={[
            { label: "Version history", icon: "history", onSelect: () => (dirty ? toast("Save or discard your changes first", { error: true }) : setSheet({ kind: "history" })) },
            { label: "Start from a prebuilt recipe", icon: "grid", onSelect: () => setSheet({ kind: "templates" }) },
            { label: "Copy as JSON", icon: "copy", hint: "For Claude", onSelect: () => void copy() },
            { label: "Paste a recipe", icon: "paste", onSelect: () => setSheet({ kind: "paste" }) },
            { label: "Duplicate recipe", icon: "copy", onSelect: () => (dirty ? toast("Save or discard your changes first", { error: true }) : setSheet({ kind: "duplicate" })) },
            { label: "Delete recipe", icon: "trash", onSelect: () => setSheet({ kind: "delete" }) },
          ]}
        />
      </div>

      <div className="pl-pe__grid">
        <section className="pl-glasscard pl-pe__canvas" aria-label="Steps">
          <div className="pl-pe__head">
            <input className="pl-pe__name" aria-label="Recipe name" value={p.name} maxLength={60} onChange={(e) => setP({ ...p, name: e.target.value })} onBlur={() => !p.name.trim() && setP({ ...p, name: "Recipe" })} />
            {(() => {
              const t = TEMPLATES.find((x) => x.id === p.template);
              return t && t.name !== p.name ? <span className="pl-pe__tmpl">From {t.name}</span> : null;
            })()}
          </div>
          <ol className="pl-spine" aria-label="Steps, in order">
            <li className="pl-node pl-node--trigger" data-sel={sel === "trigger" || undefined}>
              <span className="pl-node__grip" />
              <span className="pl-node__dot"><Icon name="zap" size={18} /></span>
              <button type="button" className="pl-node__card" onClick={() => setSel("trigger")}>
                <b>Starts</b>
                <span className="pl-node__sum">{triggerText(p)}</span>
              </button>
              <span className="pl-node__side" />
            </li>
            {p.steps.map((s, i) => {
              const info = STEP_INFO[s.type];
              const err = problemOf(s.id);
              const warn = err ? undefined : warningOf(s.id);
              const note = err ?? warn;
              const who = stepWho(s);
              return [
                i <= reviewAt && (
                  <li key={`ins-${i}`} className="pl-ins">
                    <button type="button" aria-label={`Add a step before ${stepName(s)}`} onClick={() => setSheet({ kind: "library", at: i })}><Icon name="plus" size={14} /></button>
                    <span>Add a step</span>
                  </li>
                ),
                // A fresh Claude session starts at this step: it sees only the run's drafts, not what came before.
                s.on && s.session === "new" && isClaudeStep(s) && (
                  <li key={`ses-${s.id}`} className="pl-session">
                    <span className="pl-session__dot"><Icon name="split" size={14} /></span>
                    <button type="button" className="pl-session__label" onClick={() => setSel(s.id)}>
                      <b>New session</b>
                      <span>Starts fresh, sees only this run's drafts</span>
                    </button>
                  </li>
                ),
                <li
                  key={s.id}
                  className="pl-node"
                  data-kind={info.kind}
                  data-sel={sel === s.id || undefined}
                  data-off={!s.on || undefined}
                  data-err={err ? true : undefined}
                  data-warn={warn ? true : undefined}
                  data-over={overId === s.id || undefined}
                  data-drag={dragId === s.id || undefined}
                  draggable={!fixed(s)}
                  onDragStart={(e) => { setDragId(s.id); e.dataTransfer.effectAllowed = "move"; }}
                  onDragEnd={() => { setDragId(null); setOverId(null); }}
                  onDragOver={(e) => onDragOver(e, s)}
                  onDrop={(e) => onDrop(e, s)}
                >
                  <span className="pl-node__grip" aria-hidden="true">{!fixed(s) && <Icon name="grip" size={16} />}</span>
                  <span className="pl-node__dot"><Icon name={ICON[s.type]} size={18} /></span>
                  <button
                    type="button"
                    className="pl-node__card"
                    onClick={() => setSel(s.id)}
                    onKeyDown={(e) => {
                      if (!e.altKey || fixed(s)) return;
                      if (e.key === "ArrowUp") { e.preventDefault(); move(s.id, i - 1); }
                      if (e.key === "ArrowDown") { e.preventDefault(); move(s.id, i + 1); }
                    }}
                    aria-describedby={note ? `err-${s.id}` : undefined}
                  >
                    <b>
                      {stepName(s)}
                      {fixed(s) && s.type === "review" && <Icon name="lock" size={14} />}
                      <span className="pl-node__who" data-who={who}>{isCodeCheck(s) ? <><Icon name="safe" size={12} />Runs in Postline</> : WHO[who]}</span>
                    </b>
                    <span className="pl-node__sum" id={note ? `err-${s.id}` : undefined}>{note ?? (s.on ? withSkills(summary(s, rules, bar), s) : "Off")}</span>
                  </button>
                  <span className="pl-node__side">
                    {!fixed(s) && <Switch checked={s.on} onChange={(on) => setStep(s.id, { on })} label={`${stepName(s)} on`} />}
                  </span>
                </li>,
              ];
            })}
            {/* What the recipe ends in: posts go on to the scheduler, everything else stays in Postline. */}
            <li className="pl-node pl-node--trigger" data-sel={sel === "makes" || undefined}>
              <span className="pl-node__grip" />
              <span className="pl-node__dot"><Icon name={OUTPUT_ICON[p.makes]} size={18} /></span>
              <button type="button" className="pl-node__card" onClick={() => setSel("makes")}>
                <b>Makes</b>
                <span className="pl-node__sum">{toScheduler(p.makes) ? "Posts, sent to your scheduler once you approve them" : `${OUTPUT_INFO[p.makes].name}, kept in Postline once you approve them`}</span>
              </button>
              <span className="pl-node__side" />
            </li>
            <li className="pl-node pl-node--loop">
              <span className="pl-node__grip" />
              <span className="pl-node__dot"><Icon name="book" size={18} /></span>
              <div className="pl-node__card">
                <b>Learnings feed the next run</b>
                <span className="pl-node__sum">Each week Claude reads how posts did; every step sees what worked</span>
              </div>
            </li>
          </ol>
        </section>

        <aside className="pl-glasscard pl-insp" aria-label="Step settings">
          {sel === "makes" ? (
            <MakesPanel p={p} setP={setP} />
          ) : sel === "trigger" || !selected ? (
            <TriggerPanel p={p} setP={setP} engine={engine} />
          ) : (
            <StepPanel
              key={selected.id}
              s={selected}
              prev={p.steps.slice(0, p.steps.indexOf(selected)).filter((x) => x.on && isClaudeStep(x)).at(-1)}
              firstClaude={p.steps.find((x) => x.on && isClaudeStep(x))?.id === selected.id}
              index={p.steps.indexOf(selected)}
              count={p.steps.length}
              rules={rules}
              makes={p.makes}
              bar={bar}
              setBar={setBar}
              problem={problemOf(selected.id)}
              warning={warningOf(selected.id)}
              onChange={(patch) => setStep(selected.id, patch)}
              onCfg={(patch) => setCfg(selected.id, patch)}
              onMove={(to) => move(selected.id, to)}
              onRemove={() => {
                const i = p.steps.indexOf(selected);
                const steps = p.steps.filter((x) => x.id !== selected.id);
                setP({ ...p, steps });
                setSel(steps[Math.max(0, i - 1)]?.id ?? "trigger");
              }}
              onDuplicate={() => {
                const id = newId(p.steps, selected.type);
                const i = p.steps.indexOf(selected);
                const copyStep = { ...structuredClone(selected), id, name: `${stepName(selected)} 2`.slice(0, 60) };
                const steps = [...p.steps.slice(0, i + 1), copyStep, ...p.steps.slice(i + 1)];
                if (orderOk(steps)) { setP({ ...p, steps }); setSel(id); }
              }}
              onOpenSettings={onOpenSettings}
              onOpenNotes={onOpenNotes}
              projectSlug={project.slug}
            />
          )}
        </aside>
      </div>

      {sheet?.kind === "library" && (
        <LibrarySheet
          has={new Set(p.steps.map((s) => s.type))}
          onClose={() => setSheet(null)}
          onPick={(t) => {
            const r = insertStep(p, t, sheet.at);
            setP(r.pipeline);
            setSel(r.id);
            setSheet(null);
          }}
        />
      )}
      {sheet?.kind === "templates" && (
        <TemplatesSheet
          onClose={() => setSheet(null)}
          onPick={(t) => {
            setP(withMakes({ ...p, name: t.name, template: t.id, steps: structuredClone(t.steps) }, templateMakes(t)));
            setSel(t.steps[0]!.id);
            setSheet(null);
            toast(`${t.name} steps in place. Save to keep them`);
          }}
        />
      )}
      {sheet?.kind === "paste" && (
        <PasteSheet
          onClose={() => setSheet(null)}
          onApply={(next) => {
            setP({ ...next, id: p.id });
            setSel(next.steps[0]!.id);
            setSheet(null);
            toast("Pasted. Check the steps, then save");
          }}
        />
      )}
      {sheet?.kind === "history" && <HistorySheet projectId={project.id} pipelineId={p.id} busy={restore.isPending} onClose={() => setSheet(null)} onRestore={restoreVersion} />}
      {sheet?.kind === "duplicate" && <NewPipelineSheet project={project} from={p.id} copy onClose={() => setSheet(null)} onCreated={(id) => { setSheet(null); onSwitch(id); }} />}
      {sheet?.kind === "delete" && (
        <Sheet
          open
          onClose={() => setSheet(null)}
          title={`Delete ${p.name}`}
          footer={
            <>
              <Button variant="ghost" onClick={() => setSheet(null)}>Cancel</Button>
              <Button
                variant="primary"
                icon="trash"
                disabled={remove.isPending}
                onClick={() =>
                  remove.mutate(
                    { id: project.id, pipelineId: p.id },
                    { onSuccess: () => { toast(`${p.name} deleted`); setSheet(null); onSwitch(null, true); }, onError: (e) => toast(e.message, { error: true }) },
                  )
                }
              >
                {remove.isPending ? "Deleting" : "Delete recipe"}
              </Button>
            </>
          }
        >
          <p className="pl-insp__note">Its steps and schedule go. Posts and runs it made stay, and so do the project's other recipes.{project.pipelines.length === 1 ? " It's this project's only recipe, so nothing will run until you make another." : ""}</p>
        </Sheet>
      )}
    </div>
  );
}

function PanelHead({ icon, kind, title, sub, children }: { icon: IconName; kind?: StepKind; title?: string; sub: string; children?: ReactNode }) {
  return (
    <div className="pl-insp__head">
      <span className="pl-node__dot" data-kind={kind}><Icon name={icon} size={20} /></span>
      <div className="pl-insp__title">
        {children ?? <b>{title}</b>}
        <small>{sub}</small>
      </div>
    </div>
  );
}

function TriggerPanel({ p, setP, engine }: { p: Pipeline; setP: (p: Pipeline) => void; engine?: string | null }) {
  const sched = p.schedule;
  const setSched = (s: Partial<Pipeline["schedule"]>) => setP({ ...p, schedule: { ...sched, ...s } });
  const toggleDay = (d: Weekday) => setSched({ days: sched.days.includes(d) ? sched.days.filter((x) => x !== d) : WEEKDAYS.filter((x) => x === d || sched.days.includes(x)) });
  const next = sched.enabled ? nextRun(p, new Date(), displayTz()) : null;
  return (
    <>
      <PanelHead icon="zap" title="Starts" sub="When this recipe runs on its own" />
      <div className="pl-insp__body">
        <Field label="Runs">
          <Segmented label="Runs" value={sched.enabled ? "schedule" : "manual"} onChange={(v) => setSched({ enabled: v === "schedule" })} options={[{ value: "manual", label: "When I press Run" }, { value: "schedule", label: "On a schedule" }]} />
        </Field>
        {sched.enabled && (
          <>
            <Field label="Days">
              <div className="pl-insp__chips">{WEEKDAYS.map((d) => <Chip key={d} pressed={sched.days.includes(d)} onClick={() => toggleDay(d)}>{DAY[d]}</Chip>)}</div>
            </Field>
            <Field label={`At, ${tzCity()} time`} htmlFor="pe-hour">
              <Select id="pe-hour" label="Time" value={sched.hour} onChange={(hour) => setSched({ hour })} options={HOURS} />
            </Field>
            {next && <p className="pl-insp__note">Next run {fmtDayTime(next.toISOString())}</p>}
          </>
        )}
        {toScheduler(p.makes) && <div className="pl-insp__row">
          <span><b>Keep the calendar covered</b><small>{p.keepDays ? `Also runs when fewer than ${p.keepDays} days of posts are lined up, at most twice a day` : "Also run when you're about to run out of posts"}</small></span>
          <Switch checked={p.keepDays > 0} onChange={(on) => setP({ ...p, keepDays: on ? 7 : 0 })} label="Keep the calendar covered" />
        </div>}
        {p.keepDays > 0 && (
          <Field label="Days ahead"><NumberStepper label="Days ahead" value={p.keepDays} min={1} max={30} onChange={(keepDays) => setP({ ...p, keepDays })} /></Field>
        )}
        {(sched.enabled || p.keepDays > 0) && engine === "routines" && <p className="pl-insp__note">Postline starts these runs. Turn off the schedule on the routine in Claude so it doesn't run twice.</p>}
        {(sched.enabled || p.keepDays > 0) && engine === "local" && <p className="pl-insp__note">Runs wait for the runner on your computer, so keep it on.</p>}
      </div>
    </>
  );
}

/** What the recipe ends in. Switching between posts and the rest adds or removes the Schedule step. */
function MakesPanel({ p, setP }: { p: Pipeline; setP: (p: Pipeline) => void }) {
  const info = OUTPUT_INFO[p.makes];
  return (
    <>
      <PanelHead icon={OUTPUT_ICON[p.makes]} title="Makes" sub="What this recipe ends in" />
      <div className="pl-insp__body">
        <OptionCards<Output>
          label="Makes"
          value={p.makes}
          onChange={(o) => setP(withMakes(p, o))}
          options={OUTPUTS.map((o) => ({ value: o, label: OUTPUT_INFO[o].name, detail: OUTPUT_INFO[o].desc, tag: OUTPUT_INFO[o].needs ? "Coming later" : undefined }))}
        />
        {info.needs?.map((n) => <p key={n} className="pl-insp__err" data-warn><Icon name="clock" size={16} />{NEED_TEXT[n]}</p>)}
        <p className="pl-insp__note">
          {toScheduler(p.makes)
            ? "Every post goes to Your review first. Approved posts go to your scheduler."
            : `Every ${info.one.toLowerCase()} goes to Your review first, like a post. Approved ones stay in Postline and never go to your scheduler, so this recipe has no Schedule step.`}
        </p>
      </div>
    </>
  );
}

function Shared({ label, children, onOpenSettings }: { label: string; children: ReactNode; onOpenSettings: () => void }) {
  return (
    <div className="pl-insp__shared">
      <span className="pl-field__label">{label}</span>
      <div>{children}</div>
      <Button variant="ghost" size="sm" icon="settings" onClick={onOpenSettings}>Edit in project settings</Button>
    </div>
  );
}

/** How the "From your notes" step works, and how many notes the next run would get. */
function NotesStepBody({ projectSlug, onOpenNotes }: { projectSlug: string; onOpenNotes: () => void }) {
  const fresh = useQuery({ queryKey: ["notes", projectSlug, "new", "", 1, 10], queryFn: () => api.notes({ project: projectSlug, status: "new", page: 1, pageSize: 10 }) });
  const n = fresh.data?.total;
  return (
    <>
      <ol className="pl-insp__how" data-kind="research">
        <li><b>You jot a note</b><span>One line in the Notes tab about something you did, saw or think</span></li>
        <li><b>The next run reads new notes</b><span>Claude gives each one a post angle in your words, and never makes up what isn't there</span></li>
        <li><b>The note shows as used</b><span>Linked to its draft, so it isn't used twice</span></li>
      </ol>
      <div className="pl-insp__shared">
        <span className="pl-field__label">Next run</span>
        <div>{n === undefined ? "Checking your notes" : n === 0 ? "No new notes yet, so this step is skipped" : `${n}${n >= 10 ? "+" : ""} new ${n === 1 ? "note" : "notes"} to build on`}</div>
        <Button variant="ghost" size="sm" icon="note" onClick={onOpenNotes}>{n ? "Open notes" : "Write a note"}</Button>
      </div>
    </>
  );
}

/** What a Claude step hands to the next one. The next step is told to start from it, so a freeform step fits anywhere in a pipeline. */
function HandoffField({ s, onCfg }: { s: Step; onCfg: (patch: StepConfig) => void }) {
  const v = s.cfg.handoff ?? "";
  return (
    <Field label="Hands to the next step" count={v.length} max={300}>
      <TextArea rows={2} value={v} onChange={(t) => onCfg({ handoff: t.slice(0, 300) || undefined })} placeholder="For example: 5 questions, each with the thread it came from" aria-label="Hands to the next step" />
    </Field>
  );
}

/** What Claude does: the default brief, editable. Editing it replaces the default for this step; Reset brings the default back. */
function BriefEditor({ s, bar, onCfg, onChange }: { s: Step; bar: number; onCfg: (patch: StepConfig) => void; onChange: (patch: Partial<Step>) => void }) {
  const def = defaultStepBrief(s, bar);
  const own = s.cfg.brief;
  return (
    <div className="pl-insp__brief">
      <Field label="Claude follows this" count={(own ?? def).length} max={2000}>
        <TextArea rows={6} value={own ?? def} onChange={(v) => { const t = v.slice(0, 2000); onCfg({ brief: t.trim() && t.trim() !== def ? t : undefined }); }} aria-label="What Claude does" />
      </Field>
      {own !== undefined && (
        <div className="pl-insp__reset">
          <small>{BRIEF_FROM_SETTINGS.has(s.type) ? "Your version. The settings above no longer change it" : "Your version"}</small>
          <Button variant="ghost" size="sm" icon="rescore" onClick={() => onCfg({ brief: undefined })}>Reset to default</Button>
        </div>
      )}
      {s.instructions && (
        <Field label="Also" count={s.instructions.length} max={2000}>
          <TextArea rows={2} value={s.instructions} onChange={(v) => onChange({ instructions: v.slice(0, 2000) })} />
        </Field>
      )}
    </div>
  );
}

function StepPanel({ s, prev, firstClaude, index, count, rules, makes, bar, setBar, problem, warning, onChange, onCfg, onMove, onRemove, onDuplicate, onOpenSettings, onOpenNotes, projectSlug }: {
  s: Step; prev?: Step; firstClaude: boolean; index: number; count: number; rules: Project["rules"]; makes: Output; bar: number; setBar: (n: number) => void; problem?: string; warning?: string;
  onChange: (patch: Partial<Step>) => void; onCfg: (patch: StepConfig) => void; onMove: (to: number) => void; onRemove: () => void; onDuplicate: () => void;
  onOpenSettings: () => void; onOpenNotes: () => void; projectSlug: string;
}) {
  const info = STEP_INFO[s.type];
  const who = stepWho(s);
  const c = s.cfg;
  const tools = stepTools(s);
  const cfg = useConfig();
  const skills = useSkills();
  const themes = <Shared label="Themes" onOpenSettings={onOpenSettings}>{rules.themes.length ? <TextList label="Themes" items={rules.themes} /> : <span className="pl-insp__err">No themes yet</span>}</Shared>;

  let body: ReactNode = null;
  switch (s.type) {
    case "notes":
      body = <NotesStepBody projectSlug={projectSlug} onOpenNotes={onOpenNotes} />;
      break;
    case "web":
      body = (
        <>
          {themes}
          <div className="pl-insp__pair">
            <Field label="Searches per run"><NumberStepper label="Searches" value={c.searches ?? 6} min={1} max={20} onChange={(searches) => onCfg({ searches })} /></Field>
            <Field label="Newer than"><Segmented label="Newer than" value={c.fresh ?? "30d"} onChange={(fresh) => onCfg({ fresh })} options={[{ value: "7d", label: "7 days" }, { value: "30d", label: "30 days" }, { value: "1y", label: "1 year" }]} /></Field>
          </div>
          <Field label="Prefer these sites"><TagInput label="Prefer these sites" value={c.prefer ?? []} onChange={(prefer) => onCfg({ prefer })} placeholder="reddit.com" max={20} /></Field>
          <Field label="Skip these sites"><TagInput label="Skip these sites" value={c.avoid ?? []} onChange={(avoid) => onCfg({ avoid })} placeholder="Add a site" max={20} /></Field>
          <Field label="Standing focus, optional" count={(c.focus ?? "").length} max={300}>
            <TextArea rows={2} value={c.focus ?? ""} onChange={(focus) => onCfg({ focus: focus.slice(0, 300) })} placeholder="Anything to lean into this month, like tax season or a launch" />
          </Field>
        </>
      );
      break;
    case "trends":
      body = themes;
      break;
    case "watch":
      body = <Field label="Accounts to watch"><TagInput label="Accounts to watch" value={c.handles ?? []} onChange={(handles) => onCfg({ handles })} placeholder="@handle or a profile link" invalid={!!problem} /></Field>;
      break;
    case "source":
      body = <Field label="Link to start from" htmlFor="pe-url"><TextInput id="pe-url" value={c.url ?? ""} onChange={(url) => onCfg({ url: url.trim() })} placeholder="https://" /></Field>;
      break;
    case "angles":
      body = <Field label="Angles per run"><NumberStepper label="Angles" value={c.count ?? 6} min={1} max={20} onChange={(n) => onCfg({ count: n })} /></Field>;
      break;
    case "draft": {
      const mix = c.mix ?? { text: 0, image: 0, video: 0 };
      const per = c.perRun ?? 6;
      const setPer = (n: number) => {
        // Keep the mix adding up: the change lands on text first.
        const diff = n - per;
        const text = Math.max(0, mix.text + diff);
        const rest = Math.max(0, n - text);
        const image = Math.min(mix.image, rest);
        onCfg({ perRun: n, mix: { text, image, video: Math.max(0, n - text - image) } });
      };
      body = (
        <>
          <Field label="Drafts per run"><NumberStepper label="Drafts per run" value={per} min={1} max={12} onChange={setPer} /></Field>
          <Field label={`Format mix, adds up to ${per}`}>
            <div className="pl-insp__mix">
              {(["text", "image", "video"] as const).map((k) => (
                <span key={k}><small>{k[0]!.toUpperCase() + k.slice(1)}</small><NumberStepper label={k} value={mix[k]} min={0} max={12} onChange={(v) => onCfg({ mix: { ...mix, [k]: v } })} /></span>
              ))}
            </div>
          </Field>
          <Field label="Hooks to try">
            <div className="pl-insp__chips">
              {HOOKS.map((h) => {
                const on = (c.hooks ?? []).includes(h.value);
                return <Chip key={h.value} pressed={on} onClick={() => onCfg({ hooks: on ? (c.hooks ?? []).filter((x) => x !== h.value) : [...(c.hooks ?? []), h.value] })}>{h.label}</Chip>;
              })}
            </div>
          </Field>
          <Shared label="Voice" onOpenSettings={onOpenSettings}>Writes as {rules.persona.name}: {rules.tone || "no tone set"}</Shared>
        </>
      );
      break;
    }
    case "script":
      body = (
        <>
          <div className="pl-insp__pair">
            <Field label="Scripts per run"><NumberStepper label="Scripts per run" value={c.perRun ?? 3} min={1} max={12} onChange={(perRun) => onCfg({ perRun })} /></Field>
            <Field label="Seconds each"><NumberStepper label="Seconds each" value={c.seconds ?? 45} min={10} max={180} step={5} onChange={(seconds) => onCfg({ seconds })} /></Field>
          </div>
          <Field label="On screen">
            <Segmented label="On screen" value={c.style ?? "talking"} onChange={(style) => onCfg({ style })} options={[{ value: "talking", label: "You, to camera" }, { value: "voiceover", label: "Voiceover on b-roll" }]} />
          </Field>
          <p className="pl-insp__note">Each script has a hook, the lines to say and a shot list. Approved scripts stay in Postline for you to film.</p>
          <Shared label="Voice" onOpenSettings={onOpenSettings}>Writes as {rules.persona.name}: {rules.tone || "no tone set"}</Shared>
        </>
      );
      break;
    case "clips":
    case "cut":
      body = (
        <>
          <p className="pl-insp__note">{info.desc}.</p>
          <p className="pl-insp__note">{s.type === "cut" ? "The runner on your computer will cut the reel with ffmpeg, so your footage never leaves it." : "Claude will search the catalogue the runner makes of your footage; the files stay on your computer."}</p>
        </>
      );
      break;
    case "visual":
    case "video":
      body = <Shared label="Visual style" onOpenSettings={onOpenSettings}>{rules.visuals || "Not set yet"}</Shared>;
      break;
    case "score":
      body = (
        <>
          <Field label="Your bar">
            <div className="pl-insp__bar"><b>{bar}</b><NumberStepper label="Score bar" value={bar} min={0} max={100} step={5} onChange={setBar} /></div>
          </Field>
          <div className="pl-insp__out" aria-label="What counts">
            {SCORE_KEYS.map((k) => <span key={k}>{SCORE_WEIGHTS[k].label}<b>{SCORE_WEIGHTS[k].max}</b></span>)}
          </div>
          <Field label="Below the bar">
            <Segmented label="Below the bar" value={c.below ?? "rewrite"} onChange={(below) => onCfg({ below })} options={[{ value: "rewrite", label: "Rewrite once" }, { value: "drop", label: "Leave it out" }]} />
          </Field>
        </>
      );
      break;
    case "facts": {
      const facts = rules.facts ?? [];
      body = (
        <Shared label="Product facts" onOpenSettings={onOpenSettings}>
          {facts.length ? <TextList label="Product facts" items={facts} /> : "No product facts yet. Add them so claims about the product count as sourced"}
        </Shared>
      );
      break;
    }
    case "rules":
      body = (
        <Shared label="Guardrails" onOpenSettings={onOpenSettings}>
          {rules.banned.length ? (
            <>
              <span className="pl-insp__sub">Never say</span>
              <TextList label="Never say" icon="x" items={rules.banned} />
            </>
          ) : "No banned claims yet"}
        </Shared>
      );
      break;
    case "review":
      body = (
        <>
          <p className="pl-insp__lock"><Icon name="lock" size={16} />{toScheduler(makes) ? "This step stays, and always comes before Schedule. Nothing reaches your scheduler without your approval." : `This step stays. You see every ${OUTPUT_INFO[makes].one.toLowerCase()} before it counts as done.`}</p>
          <div className="pl-insp__out">
            <span>Approve<b>{toScheduler(makes) ? "Goes to Schedule" : OUTPUT_INFO[makes].approved.split(".")[0]}</b></span>
            <span>Edit, then approve<b>Claude learns from edits</b></span>
            <span>Request changes with a note<b>Rewritten next run</b></span>
            <span>Reject<b>Never posted</b></span>
          </div>
        </>
      );
      break;
    case "schedule":
      body = <p className="pl-insp__note">Approved posts go to the free slots in your scheduler, on the channel matched to each account. Match channels in project settings.</p>;
      break;
    case "custom":
      body = (
        <>
          <Field label="Gets">
            <p className="pl-insp__note">{prev ? `What ${stepName(prev)} hands on${prev.cfg.handoff ? `: ${prev.cfg.handoff}` : ""}` : "Nothing yet; it's the first step. Your project settings and notes are always there"}</p>
          </Field>
          <Field label="What Claude does, in your words" count={s.instructions.length} max={2000}>
            <TextArea rows={6} value={s.instructions} onChange={(v) => onChange({ instructions: v.slice(0, 2000) })} placeholder="For example: find the 5 most upvoted Reddit threads this week about my themes and note the questions people keep asking" />
          </Field>
          <HandoffField s={s} onCfg={onCfg} />
        </>
      );
      break;
    default:
      body = <p className="pl-insp__note">{info.desc}.</p>;
  }

  return (
    <>
      <PanelHead icon={ICON[s.type]} kind={info.kind} sub={`${s.name && s.name !== info.name ? `${info.name}, done` : "Done"} by ${WHO[who]}`}>
        <input className="pl-insp__name" aria-label="Step name" value={s.name || info.name} maxLength={60} onChange={(e) => onChange({ name: e.target.value === info.name ? "" : e.target.value })} />
      </PanelHead>
      <div className="pl-insp__body">
        {problem && <p className="pl-insp__err"><Icon name="alert" size={16} />{problem}</p>}
        {!problem && warning && <p className="pl-insp__err" data-warn><Icon name="alert" size={16} />{warning}</p>}
        {CODE_MODE_TYPES.has(s.type) && (
          <Field label="Runs in">
            <Segmented label="Runs in" value={c.mode ?? "claude"} onChange={(mode) => onCfg({ mode })} options={[{ value: "code", label: "Postline" }, { value: "claude", label: "Claude" }]} />
          </Field>
        )}
        {CODE_MODE_TYPES.has(s.type) && (
          <p className="pl-insp__note">
            {c.mode === "code"
              ? "Free and exact: Postline checks every draft of the run itself. What it finds goes to the next Claude session to fix, or sends the draft back if no session follows."
              : s.type === "rules"
                ? "Claude reads every draft against your guardrails and fixes what breaks them, including ones a rule can't check, like the persona."
                : "Claude rewrites phrasing that reads as AI-written before you see it."}
          </p>
        )}
        {who === "claude" && !firstClaude && (
          <SwitchRow
            title="Start a new Claude session here"
            desc="This step and the ones after it run in a fresh session that sees only this run's drafts and their sources, so it judges with fresh eyes"
            checked={s.session === "new"}
            onChange={(on) => onChange({ session: on ? "new" : undefined })}
          />
        )}
        {body}
        {who === "claude" && s.type !== "custom" && (
          <FoldRow label="What Claude does" value={c.brief !== undefined ? "Your version" : s.instructions ? "With your lines" : "Default"} defaultOpen={c.brief !== undefined || !!s.instructions}>
            <BriefEditor s={s} bar={bar} onCfg={onCfg} onChange={onChange} />
          </FoldRow>
        )}
        {who === "claude" && s.type !== "custom" && (
          <FoldRow label="Hands on" value={c.handoff ? "Your words" : "Its result"} defaultOpen={!!c.handoff}>
            <HandoffField s={s} onCfg={onCfg} />
          </FoldRow>
        )}
        {who === "claude" && (
          <FoldRow label="Tools" value={tools.length ? tools.map((t) => TOOL_NAME[t]).join(", ") : "None, works from earlier steps"} defaultOpen={s.type === "custom"}>
            <StepTools tools={tools} cfg={c} onCfg={onCfg} inventory={cfg.data?.ai.inventory ?? null} engine={cfg.data?.ai.engine} />
          </FoldRow>
        )}
        {who === "claude" && (
          <FoldRow label="Skills" value={skillNames(c.skillIds ?? [], skills.data) ?? "None"} defaultOpen={(c.skillIds ?? []).length > 0}>
            <StepSkills type={s.type} ids={c.skillIds ?? []} onChange={(skillIds) => onCfg({ skillIds })} />
          </FoldRow>
        )}
      </div>
      {!fixed(s) && (
        <div className="pl-insp__foot">
          <IconButton icon="up" label="Move up" disabled={index === 0} onClick={() => onMove(index - 1)} />
          <IconButton icon="down" label="Move down" disabled={index >= count - 1} onClick={() => onMove(index + 1)} />
          <span className="pl-pe__grow" />
          {!info.unique && <Button variant="ghost" size="sm" icon="copy" onClick={onDuplicate}>Duplicate</Button>}
          <Button variant="ghost" size="sm" icon="trash" onClick={onRemove}>Remove</Button>
        </div>
      )}
    </>
  );
}

function LibrarySheet({ has, onPick, onClose }: { has: Set<StepType>; onPick: (t: StepType) => void; onClose: () => void }) {
  const [q, setQ] = useState("");
  const match = (t: StepType) => `${STEP_INFO[t].name} ${STEP_INFO[t].desc}`.toLowerCase().includes(q.trim().toLowerCase());
  const pickable = STEP_TYPES.filter((t) => t !== "review" && t !== "schedule");
  return (
    <Sheet open onClose={onClose} title="Add a step">
      <div className="pl-lib">
        <SearchBox value={q} onChange={setQ} label="Search steps" />
        {STEP_KINDS.map((k) => {
          const items = pickable.filter((t) => STEP_INFO[t].kind === k && match(t));
          if (!items.length) return null;
          return (
            <section key={k} className="pl-lib__grp" aria-label={KIND_NAME[k]}>
              <h3>{KIND_NAME[k]}</h3>
              <div className="pl-lib__tiles">
                {items.map((t) => {
                  const taken = !!STEP_INFO[t].unique && has.has(t);
                  return (
                    <button key={t} type="button" className="pl-lib__tile" data-kind={STEP_INFO[t].kind} disabled={taken} title={taken ? "Already in this recipe" : undefined} onClick={() => onPick(t)}>
                      <span className="pl-node__dot"><Icon name={ICON[t]} size={18} /></span>
                      <span><b>{STEP_INFO[t].name}</b><small>{STEP_INFO[t].needs ? SOON[STEP_INFO[t].needs!.at(-1)!] : STEP_INFO[t].desc}</small></span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </Sheet>
  );
}

function TemplatesSheet({ onPick, onClose }: { onPick: (t: (typeof TEMPLATES)[number]) => void; onClose: () => void }) {
  return (
    <Sheet open onClose={onClose} title="Start from a prebuilt recipe">
      <div className="pl-lib">
        <p className="pl-insp__note">Replaces the steps and what it makes. Project settings and when it starts stay as they are.</p>
        <RecipePicker onPick={onPick} />
      </div>
    </Sheet>
  );
}

function PasteSheet({ onApply, onClose }: { onApply: (p: Pipeline) => void; onClose: () => void }) {
  const [text, setText] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const apply = () => {
    let raw: unknown;
    try {
      raw = JSON.parse(text);
    } catch {
      setErrors(["That isn't valid JSON. Paste the whole recipe, from { to }"]);
      return;
    }
    const r = pipelineSchema.safeParse(raw);
    if (r.success) onApply(r.data);
    else setErrors(r.error.issues.slice(0, 4).map((i) => `${i.path.length ? `${i.path.join(".")}: ` : ""}${i.message}`));
  };
  return (
    <Sheet
      open
      onClose={onClose}
      title="Paste a recipe"
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="primary" disabled={!text.trim()} onClick={apply}>Use these steps</Button></>}
    >
      <div className="pl-lib">
        <p className="pl-insp__note">Ask your Claude to write one, pointing it at docs/PIPELINE.md in the Postline repo. Nothing is saved until you press Save.</p>
        <TextArea aria-label="Recipe JSON" rows={12} value={text} onChange={(v) => { setText(v); setErrors([]); }} placeholder='{ "name": "...", "schedule": {...}, "steps": [...] }' className="pl-pe__json" />
        {errors.map((e) => <p key={e} className="pl-insp__err"><Icon name="alert" size={16} />{e}</p>)}
      </div>
    </Sheet>
  );
}
