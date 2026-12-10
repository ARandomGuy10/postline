import { useState } from "react";
import { draftsPerRun, standingFocus } from "@postline/shared";
import { Button, Field, Segmented, Select, Sheet, TextArea, toast } from "../components/ui";
import { ApiError } from "../lib/api";
import { useOverlayParam, useProject } from "../lib/project";
import { useConfig, useStartRun } from "../lib/queries";

/** Ask Claude for a new batch of ideas and drafts, optionally with a focus. */
export function RunSheet() {
  const [open, setOpen] = useOverlayParam("run");
  const { project, projects } = useProject();
  const [projectId, setProjectId] = useState<string>("");
  const [pipelineId, setPipelineId] = useState<string>("");
  const [count, setCount] = useState<number | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const start = useStartRun();
  // With an API key Claude writes inside the request, so Start waits for the drafts.
  const direct = useConfig().data?.ai.engine === "anthropic";
  const pid = projectId || project?.id || projects[0]?.id || "";
  // Defaults come from the chosen pipeline (the project's first) until the owner changes them here.
  const pipelines = projects.find((p) => p.id === pid)?.pipelines ?? [];
  const pipeline = pipelines.find((p) => p.id === pipelineId) ?? pipelines[0];
  const n = count ?? (pipeline ? draftsPerRun(pipeline) : 6);
  const f = focus ?? (pipeline ? standingFocus(pipeline) : "");
  const close = () => setOpen(null);

  const submit = () =>
    start.mutate(
      { kind: "create", projectId: pid, pipelineId: pipeline?.id, count: n, focus: f.trim() || undefined },
      {
        onSuccess: ({ run }) => {
          close();
          setFocus(null);
          setCount(null);
          if (run.status === "done") toast(run.summary?.split(". ")[0] ?? "Drafts ready");
          else if (!run.session_url && run.status === "requested") toast("Queued for your computer");
          else toast("Research started", run.session_url ? { action: { label: "Watch", onClick: () => window.open(run.session_url!, "_blank", "noopener") } } : {});
        },
        onError: (e) => toast(e instanceof ApiError && e.code === "run_active" ? `${pipeline?.name ?? "This pipeline"} is already running` : e.message, { error: true }),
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
            <Select id="run-project" label="Project" value={pid} onChange={(v) => { setProjectId(v); setPipelineId(""); setCount(null); setFocus(null); }} options={projects.map((p) => ({ value: p.id, label: p.name }))} />
          </Field>
        )}
        {pipelines.length > 1 && pipeline && (
          <Field label="Pipeline" htmlFor="run-pipeline">
            <Select id="run-pipeline" label="Pipeline" value={pipeline.id} onChange={(v) => { setPipelineId(v); setCount(null); setFocus(null); }} options={pipelines.map((p) => ({ value: p.id, label: p.name }))} />
          </Field>
        )}
        <Field label="Ideas">
          <Segmented label="Ideas" value={n} onChange={setCount} options={[...new Set([3, 6, 10, n])].sort((a, b) => a - b).map((n) => ({ value: n, label: String(n) }))} />
        </Field>
        <Field label="Focus, optional" htmlFor="run-focus" count={f.length} max={500}>
          <TextArea id="run-focus" rows={3} value={f} onChange={setFocus} placeholder="A theme, launch or season to lean into" />
        </Field>
      </div>
    </Sheet>
  );
}
