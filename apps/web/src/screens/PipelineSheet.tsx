import { useState } from "react";
import { nextRun, WEEKDAYS, type Pipeline, type Weekday } from "@postline/shared";
import { Button, Chip, Field, NumberStepper, Select, Sheet, Switch, TextArea, toast } from "../components/ui";
import { DISPLAY_TZ, fmtDayTime } from "../lib/format";
import { useOverlayParam, useProject } from "../lib/project";
import { useConfig, useSavePipeline } from "../lib/queries";
import "./PipelineSheet.css";

const DAY: Record<Weekday, string> = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" };
const HOURS = Array.from({ length: 24 }, (_, h) => ({ value: h, label: `${String(h).padStart(2, "0")}:00` }));

/** The project's pipeline: when research runs on its own, how many drafts, a standing focus and the score bar. */
export function PipelineSheet() {
  const [open, setOpen] = useOverlayParam("pipeline");
  const { project, projects } = useProject();
  const current = project ?? projects[0] ?? null;
  const engine = useConfig().data?.ai.engine;
  const save = useSavePipeline();
  const [p, setP] = useState<Pipeline | null>(null);
  const [bar, setBar] = useState(70);

  // Load the saved values each time the sheet opens (and not on background refetches).
  const key = open && current ? current.id : null;
  const [loaded, setLoaded] = useState<string | null>(null);
  if (key !== loaded) {
    setLoaded(key);
    if (key && current) {
      setP(current.pipeline);
      setBar(current.score_threshold);
    }
  }

  const close = () => setOpen(null);
  if (!current || !p) return null;
  const sched = p.schedule;
  const setSched = (s: Partial<Pipeline["schedule"]>) => setP({ ...p, schedule: { ...sched, ...s } });
  const toggleDay = (d: Weekday) => setSched({ days: sched.days.includes(d) ? sched.days.filter((x) => x !== d) : WEEKDAYS.filter((x) => x === d || sched.days.includes(x)) });
  const next = nextRun(p, new Date(), DISPLAY_TZ);

  const submit = () =>
    save.mutate(
      { id: current.id, ...p, focus: p.focus.trim(), scoreThreshold: bar },
      { onSuccess: () => { close(); toast(next ? `Saved. Next run ${fmtDayTime(next.toISOString())}` : "Saved"); }, onError: (e) => toast(e.message, { error: true }) },
    );

  return (
    <Sheet
      open={open === "1"}
      onClose={close}
      title={`${current.name} pipeline`}
      footer={<><Button variant="ghost" onClick={close}>Cancel</Button><Button variant="primary" disabled={save.isPending} onClick={submit}>{save.isPending ? "Saving" : "Save"}</Button></>}
    >
      <div className="pl-pipe">
        <ol className="pl-pipe__flow" aria-label="What happens on each run">
          {["Research", "Draft", "Score", "You review", "Scheduler"].map((s) => <li key={s}>{s}</li>)}
        </ol>
        <div className="pl-pipe__row">
          <span>
            <b>Run on a schedule</b>
            <small>{sched.enabled ? (next ? `Next run ${fmtDayTime(next.toISOString())}` : "Pick at least one day") : "Only when you press Run research"}</small>
          </span>
          <Switch checked={sched.enabled} onChange={(enabled) => setSched({ enabled })} label="Run on a schedule" />
        </div>
        {sched.enabled && (
          <>
            <Field label="Days">
              <div className="pl-pipe__days">{WEEKDAYS.map((d) => <Chip key={d} pressed={sched.days.includes(d)} onClick={() => toggleDay(d)}>{DAY[d]}</Chip>)}</div>
            </Field>
            <Field label={`Time, ${DISPLAY_TZ.split("/")[1]?.replace("_", " ") ?? DISPLAY_TZ}`} htmlFor="pipe-hour">
              <Select id="pipe-hour" label="Time" value={sched.hour} onChange={(hour) => setSched({ hour })} options={HOURS} />
            </Field>
            {engine === "routines" && <p className="pl-pipe__note">Postline now starts these runs. Turn off the schedule on the routine in Claude so it doesn't run twice.</p>}
            {engine === "local" && <p className="pl-pipe__note">Runs wait for the runner on your computer, so keep it on at these times.</p>}
          </>
        )}
        <div className="pl-pipe__pair">
          <Field label="Drafts per run"><NumberStepper label="Drafts" value={p.draftsPerRun} min={1} max={12} onChange={(draftsPerRun) => setP({ ...p, draftsPerRun })} /></Field>
          <Field label="Your bar"><NumberStepper label="Score bar" value={bar} min={0} max={100} step={5} onChange={setBar} /></Field>
        </div>
        <Field label="Standing focus, optional" htmlFor="pipe-focus" count={p.focus.length} max={300}>
          <TextArea id="pipe-focus" rows={3} value={p.focus} onChange={(focus) => setP({ ...p, focus: focus.slice(0, 300) })} placeholder="What every run should lean into, like a launch or a season" />
        </Field>
      </div>
    </Sheet>
  );
}
