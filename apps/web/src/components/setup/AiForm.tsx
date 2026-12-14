import { useState } from "react";
import { RUNNER_SETUP_COMMAND, webSteps } from "@postline/shared";
import { Button, CopyField, FoldRow, OptionCards, SecretField, Sk, TextField } from "../ui";
import { ApiError, api, type AiEngine, type RoutineKind } from "../../lib/api";
import { useConfig, useProjects, useSetupMutation } from "../../lib/queries";
import "./setup.css";

const OPTIONS = [
  { value: "local" as const, label: "Claude Code on your computer", tag: "Recommended", detail: "Runs on the Claude plan you already pay for, with the Postline runner. Runs wait until your computer is on." },
  { value: "routines" as const, label: "Claude Code routines", detail: "Runs in the cloud on your Claude plan. Needs three routines set up in claude.ai." },
  { value: "anthropic" as const, label: "Anthropic API key", detail: "Pay per use on your own key, and it can't search the web. Drafting a day of posts usually costs a few cents." },
];
const ENGINE_NAME: Record<AiEngine, string> = { local: "Your computer", routines: "Claude Code routines", anthropic: "API key" };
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

interface Props { submitLabel: string; requireChange?: boolean; onSaved?: () => void; secondary?: React.ReactNode; runnerOnly?: boolean }

/**
 * How Claude runs. The runner on the owner's computer comes first, on the Claude plan they already have.
 * Setup offers only that (`runnerOnly`); Settings keeps routines and an API key under Advanced.
 */
export function AiForm(p: Props) {
  const config = useConfig();
  if (config.isPending) return <Sk h={220} />;
  return <AiFields key={config.data?.ai.engine ?? "new"} {...p} />;
}

function AiFields({ submitLabel, onSaved, secondary, requireChange, runnerOnly }: Props) {
  const ai = useConfig().data?.ai;
  const [engine, setEngine] = useState<AiEngine>(runnerOnly ? "local" : ai?.engine ?? "local");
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
      {!runnerOnly && engine !== "local" && (
        <p className="pl-setupform__warn" role="status">Runs go to {engine === "anthropic" ? "your API key" : "your cloud routines"}, not your computer. To run on the Claude plan on your computer, pick it under Advanced.</p>
      )}
      {(runnerOnly || engine === "local") && <RunnerNote seen={ai?.localSeen ?? null} tools={ai?.inventory?.tools ?? null} />}
      {!runnerOnly && (
        <FoldRow label="Advanced" value={engine === "local" ? "Other ways to run" : ENGINE_NAME[engine]} defaultOpen={!!ai?.engine && ai.engine !== "local"}>
          <div className="pl-setupform">
            <OptionCards label="How Claude runs" value={engine} options={OPTIONS} onChange={setEngine} />
            {engine === "anthropic" && (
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
            )}
            {engine === "routines" && KINDS.map(({ kind, label }) => (
              <div key={kind} className="pl-setupform__pair">
                <TextField label={`${label} routine id`} value={ids[kind]} onChange={(v) => setIds({ ...ids, [kind]: v })} placeholder="trig_..." />
                <SecretField label="Token" value={tokens[kind]} onChange={(v) => setTokens({ ...tokens, [kind]: v })} isSet={!!ai?.routines[kind].hasToken} placeholder="Paste the token" />
              </div>
            ))}
          </div>
        </FoldRow>
      )}
      {error && <p className="pl-setupform__error" role="alert">{error}</p>}
      <div className="pl-setupform__actions">
        {secondary ?? <span />}
        <Button variant="primary" type="submit" disabled={!ready || save.isPending}>{submitLabel}</Button>
      </div>
    </form>
  );
}

const TOOL_LABEL = { claude: "Claude Code", ffmpeg: "ffmpeg (for the Library)", ytdlp: "yt-dlp (for captured reels)", whisper: "Whisper (optional, for what's said in clips)" } as const;

/** The runner on the owner's computer: the one command that sets it up, how to start it, and what it has. */
function RunnerNote({ seen, tools }: { seen: string | null; tools: Partial<Record<keyof typeof TOOL_LABEL, boolean>> | null }) {
  const missing = tools ? (Object.keys(TOOL_LABEL) as (keyof typeof TOOL_LABEL)[]).filter((k) => tools[k] === false) : [];
  return (
    <div className="pl-setupform__note">
      <p>Postline runs Claude Code on your computer, on the Claude plan you already pay for. In the Postline folder on your computer, run these two commands and leave the second one open: it picks up runs from here.</p>
      <CopyField label="1. Install what the runner needs and connect it" value={RUNNER_SETUP_COMMAND} copied="Command copied" />
      <CopyField label="2. Start the runner" value="npm run runner" copied="Command copied" />
      <p>The first one checks Claude Code and installs ffmpeg, yt-dlp and Whisper with Homebrew (winget on Windows, apt on Linux) after asking you, then asks for Postline's address and the service token (<code>runner/README.md</code>).</p>
      <p>We recommend auto mode (<code>POSTLINE_PERMISSION_MODE=auto</code>, the default): Claude Code approves normal steps and blocks risky ones, so runs don't stall on a blocked command. Use <code>strict</code> to allow only web search and calls to Postline. Every step shows in the run's log.</p>
      <p className={seen && Date.now() - Date.parse(seen) < 120_000 ? "is-ok" : undefined}>{seenLabel(seen)}</p>
      {missing.length > 0 && <p>Not installed on your computer yet: {missing.map((k) => TOOL_LABEL[k]).join(", ")}. Run the first command again.</p>}
    </div>
  );
}
