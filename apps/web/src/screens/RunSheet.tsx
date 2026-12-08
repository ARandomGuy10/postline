import { useState } from "react";
import { useSearchParams } from "react-router";
import { Button, Field, Segmented, Select, Sheet, TextArea, toast } from "../components/ui";
import { ApiError } from "../lib/api";
import { useOverlayParam, useProject } from "../lib/project";
import { useConfig, useStartRun } from "../lib/queries";

/** Ask Claude for a new batch of ideas and drafts, optionally with a focus. */
export function RunSheet() {
  const [open, setOpen] = useOverlayParam("run");
  const { project, projects } = useProject();
  const [projectId, setProjectId] = useState<string>("");
  const [count, setCount] = useState(6);
  const [focus, setFocus] = useState("");
  const start = useStartRun();
  // With an API key Claude writes inside the request, so Start waits for the drafts.
  const direct = useConfig().data?.ai.engine === "anthropic";
  const pid = projectId || project?.id || projects[0]?.id || "";
  const close = () => setOpen(null);
  const [, setParams] = useSearchParams();
  // Swap this sheet for the live run view in one URL change, so Back returns to the page.
  const watch = (id: string) =>
    setParams((p) => {
      const n = new URLSearchParams(p);
      n.delete("run");
      n.set("runlog", id);
      return n;
    });

  const submit = () =>
    start.mutate(
      { kind: "create", projectId: pid, count, focus: focus.trim() || undefined },
      {
        onSuccess: ({ run }) => {
          setFocus("");
          if (run.status === "done") {
            close();
            toast(run.summary?.split(". ")[0] ?? "Drafts ready", { action: { label: "See run", onClick: () => watch(run.id) } });
          } else watch(run.id);
        },
        onError: (e) => toast(e instanceof ApiError && e.code === "run_active" ? "A research run is already going for this project" : e.message, { error: true }),
      },
    );

  return (
    <Sheet
      open={open === "1"}
      onClose={close}
      title="Run research"
      footer={<><Button variant="ghost" onClick={close}>Cancel</Button><Button variant="primary" disabled={!pid || start.isPending} onClick={submit}>{start.isPending ? (direct ? "Writing drafts" : "Starting") : "Start"}</Button></>}
    >
      <div style={{ display: "grid", gap: "var(--space-5)" }}>
        {projects.length > 1 && (
          <Field label="Project" htmlFor="run-project">
            <Select id="run-project" label="Project" value={pid} onChange={setProjectId} options={projects.map((p) => ({ value: p.id, label: p.name }))} />
          </Field>
        )}
        <Field label="Ideas">
          <Segmented label="Ideas" value={count} onChange={setCount} options={[3, 6, 10].map((n) => ({ value: n, label: String(n) }))} />
        </Field>
        <Field label="Focus, optional" htmlFor="run-focus" count={focus.length} max={500}>
          <TextArea id="run-focus" rows={3} value={focus} onChange={setFocus} placeholder="A theme, launch or season to lean into" />
        </Field>
      </div>
    </Sheet>
  );
}
