import { useState } from "react";
import { webSteps } from "@postline/shared";
import { Button, OptionCards, SecretField, Sk, TextField } from "../ui";
import { ApiError, api, type AiEngine, type RoutineKind } from "../../lib/api";
import { useConfig, useProjects, useSetupMutation } from "../../lib/queries";
import "./setup.css";

const OPTIONS = [
  { value: "anthropic" as const, label: "Anthropic API key", tag: "Recommended", detail: "Pay per use on your own key. Drafting a day of posts usually costs a few cents." },
  { value: "routines" as const, label: "Claude Code routines", detail: "Runs on your Claude plan instead. Needs three routines set up in claude.ai." },
  { value: "local" as const, label: "Claude Code on your computer", detail: "Runs on your Claude plan with the Postline runner. Runs wait until your computer is on." },
];
const KINDS: { kind: RoutineKind; label: string }[] = [
  { kind: "create", label: "Research and draft" },
  { kind: "rescore", label: "Rescore" },
  { kind: "weekly", label: "Weekly learnings" },
];

/** Pipelines with a step that searches or reads the web, named "Project" or "Project: Pipeline" when it has several. */
function useWebPipelines(): string[] {
  const projects = useProjects().data ?? [];
  return projects.flatMap((pr) =>
    pr.pipelines.filter((pl) => webSteps(pl).length).map((pl) => (pr.pipelines.length > 1 ? `${pr.name}: ${pl.name}` : pr.name)),
  );
}

const listText = (names: string[]) =>
  names.length <= 3 ? names.join(", ").replace(/, ([^,]*)$/, " and $1") : `${names.slice(0, 2).join(", ")} and ${names.length - 2} more`;

function seenLabel(iso: string | null): string {
  if (!iso) return "The runner hasn't checked in yet";
  const mins = Math.round((Date.now() - Date.parse(iso)) / 60000);
  if (mins < 2) return "Runner is on";
  if (mins < 90) return `Runner last checked in ${mins} minutes ago`;
  return `Runner last checked in ${new Date(iso).toLocaleString()}`;
}

export function AiForm({ submitLabel, onSaved, secondary, requireChange }: { submitLabel: string; requireChange?: boolean; onSaved?: () => void; secondary?: React.ReactNode }) {
  const config = useConfig();
  if (config.isPending) return <Sk h={220} />;
  return <AiFields key={config.data?.ai.engine ?? "new"} submitLabel={submitLabel} onSaved={onSaved} secondary={secondary} requireChange={requireChange} />;
}

function AiFields({ submitLabel, onSaved, secondary, requireChange }: { submitLabel: string; requireChange?: boolean; onSaved?: () => void; secondary?: React.ReactNode }) {
  const ai = useConfig().data?.ai;
  const [engine, setEngine] = useState<AiEngine>(ai?.engine ?? "anthropic");
  const [key, setKey] = useState("");
  const [ids, setIds] = useState<Record<RoutineKind, string>>({ create: ai?.routines.create.id ?? "", rescore: ai?.routines.rescore.id ?? "", weekly: ai?.routines.weekly.id ?? "" });
  const [tokens, setTokens] = useState<Record<RoutineKind, string>>({ create: "", rescore: "", weekly: "" });
  const [error, setError] = useState<string | null>(null);
  const save = useSetupMutation(api.saveAi);
  const webPipelines = useWebPipelines();
  // In Settings, Save stays off until something differs from what's stored.
  const changed = engine !== ai?.engine || !!key.trim()
    || KINDS.some(({ kind }) => ids[kind].trim() !== (ai?.routines[kind].id ?? "") || !!tokens[kind].trim());
  const ready = (!requireChange || changed) && (
    engine === "local" ? true
    : engine === "anthropic"
      ? !!ai?.hasKey || key.trim().length >= 8
      : !!ids.create.trim() && (!!ai?.routines.create.hasToken || tokens.create.trim().length >= 8));

  const submit = () => {
    setError(null);
    const routines = Object.fromEntries(
      KINDS.filter(({ kind }) => ids[kind].trim()).map(({ kind }) => [kind, { id: ids[kind].trim(), ...(tokens[kind].trim() ? { token: tokens[kind].trim() } : {}) }]),
    );
    save.mutate(
      { engine, ...(engine === "anthropic" && key.trim() ? { apiKey: key.trim() } : {}), ...(engine === "routines" ? { routines } : {}) },
      {
        onSuccess: () => { setKey(""); setTokens({ create: "", rescore: "", weekly: "" }); onSaved?.(); },
        onError: (e) => setError(e instanceof ApiError ? e.message : "Couldn't save. Try again"),
      },
    );
  };

  return (
    <form className="pl-setupform" onSubmit={(e) => { e.preventDefault(); if (ready) submit(); }}>
      <OptionCards label="How Claude runs" value={engine} options={OPTIONS} onChange={setEngine} />
      {engine === "local" ? (
        <div className="pl-setupform__note">
          <p>Start the runner on your computer and leave it open. It picks up runs from here and drafts them with Claude Code. Setup steps are in <code>runner/README.md</code>.</p>
          <p>We recommend auto mode (<code>POSTLINE_PERMISSION_MODE=auto</code>, the default): Claude Code approves normal steps and blocks risky ones, so runs don't stall on a blocked command. Use <code>strict</code> to allow only web search and calls to Postline. Every step shows in the run's log.</p>
          <p className={ai?.localSeen && Date.now() - Date.parse(ai.localSeen) < 120_000 ? "is-ok" : undefined}>{seenLabel(ai?.localSeen ?? null)}</p>
        </div>
      ) : engine === "anthropic" ? (
        <>
        {webPipelines.length > 0 && (
          <p className="pl-setupform__warn" role="status">
            {listText(webPipelines)} {webPipelines.length === 1 ? "searches" : "search"} the web, which an API key can't do. Runs still work but draft from what Claude already knows. Keep your computer or routines for fresh research.
          </p>
        )}
        <SecretField
          label="API key"
          value={key}
          onChange={setKey}
          isSet={!!ai?.hasKey}
          placeholder="sk-ant-..."
          help={<>Create one at <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer">console.anthropic.com</a>. It's encrypted before it's saved, and it's never shown again.</>}
        />
        </>
      ) : (
        KINDS.map(({ kind, label }) => (
          <div key={kind} className="pl-setupform__pair">
            <TextField label={`${label} routine id`} value={ids[kind]} onChange={(v) => setIds({ ...ids, [kind]: v })} placeholder="trig_..." />
            <SecretField label="Token" value={tokens[kind]} onChange={(v) => setTokens({ ...tokens, [kind]: v })} isSet={!!ai?.routines[kind].hasToken} placeholder="Paste the token" />
          </div>
        ))
      )}
      {error && <p className="pl-setupform__error" role="alert">{error}</p>}
      <div className="pl-setupform__actions">
        {secondary ?? <span />}
        <Button variant="primary" type="submit" disabled={!ready || save.isPending}>{submitLabel}</Button>
      </div>
    </form>
  );
}
