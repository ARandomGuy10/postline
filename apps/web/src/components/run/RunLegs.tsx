import { Button, Icon, toast, type IconName } from "../ui";
import type { Run } from "../../lib/api";
import { useRetryRun } from "../../lib/queries";
import "./RunLegs.css";

// A run of a pipeline in several sessions ("Make and judge") goes leg by leg: Claude makes,
// Postline checks, a fresh Claude session judges. Each leg is a section with how it went, and a
// failed one can be tried again on its own, in the same run.

interface Leg {
  n: number;
  kind: "claude" | "code";
  name: string;
  status?: "running" | "done" | "failed";
  summary?: string;
  error?: string;
  steps: { id: string; name: string }[];
}

/** The run's legs, or null for a run in one session. */
export function runLegs(run: Run): Leg[] | null {
  try {
    const legs = (JSON.parse(run.input_json ?? "{}") as { legs?: unknown }).legs;
    return Array.isArray(legs) && legs.length > 1 ? (legs as Leg[]) : null;
  } catch {
    return null;
  }
}

const STATE: Record<"done" | "now" | "wait" | "failed" | "todo", { icon: IconName; text: string }> = {
  done: { icon: "done", text: "Done" },
  now: { icon: "spinner", text: "Running" },
  wait: { icon: "clock", text: "Waiting to start" },
  failed: { icon: "alert", text: "Failed" },
  todo: { icon: "clock", text: "Next" },
};

export function RunLegs({ run, onStarted }: { run: Run; onStarted: (id: string) => void }) {
  const legs = runLegs(run);
  const retry = useRetryRun();
  if (!legs) return null;
  const current = run.leg ?? 1;
  const going = run.status === "requested" || run.status === "running";
  const stateOf = (l: Leg): keyof typeof STATE => {
    if (l.status === "failed") return "failed";
    if (l.status === "done") return "done";
    if (going && l.n === current) return run.status === "requested" ? "wait" : "now";
    return "todo";
  };
  return (
    <ol className="pl-legs" aria-label="Parts of this run">
      {legs.map((l) => {
        const st = stateOf(l);
        return (
          <li key={l.n} className="pl-legs__leg" data-state={st}>
            <div className="pl-legs__head">
              <b>{l.name}</b>
              <span className="pl-legs__who">{l.kind === "code" ? "In Postline" : l.n === 1 ? "Claude" : "Fresh Claude session"}</span>
              <span className="pl-legs__state"><Icon name={STATE[st].icon} size={14} />{STATE[st].text}</span>
            </div>
            <p className="pl-legs__steps">{l.steps.map((s) => s.name).join(", ")}</p>
            {(l.error || l.summary) && <p className={l.error ? "pl-legs__error" : "pl-legs__sum"}>{l.error ?? l.summary}</p>}
            {st === "failed" && !going && (
              <Button
                variant="ghost"
                size="sm"
                icon="rescore"
                disabled={retry.isPending}
                onClick={() =>
                  retry.mutate(
                    { id: run.id, leg: l.n },
                    { onSuccess: (r) => { toast(`Trying ${l.name} again`); onStarted(r.run.id); }, onError: (e) => toast(e.message, { error: true }) },
                  )
                }
              >
                Try this part again
              </Button>
            )}
          </li>
        );
      })}
    </ol>
  );
}
