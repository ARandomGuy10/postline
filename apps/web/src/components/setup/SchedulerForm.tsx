import { useState } from "react";
import { Button, OptionCards, SecretField, Sk, TextField } from "../ui";
import { ApiError, api, type SchedulerProvider } from "../../lib/api";
import { useConfig, useSetupMutation } from "../../lib/queries";
import "./setup.css";

// The scheduler settings screen is the one place vendor names appear.
const OPTIONS = [
  { value: "buffer" as const, label: "Buffer", detail: "Free plan works. Uses the posting times you already set in Buffer." },
  { value: "postiz" as const, label: "Postiz", detail: "Open source. Use the hosted version or your own install." },
  { value: "none" as const, label: "Not yet", detail: "Draft and approve now, connect a scheduler later." },
];

const KEY_HELP: Record<Exclude<SchedulerProvider, "none">, string> = {
  buffer: "In Buffer: Settings, then API.",
  postiz: "In Postiz: Settings, then Public API.",
};

export function SchedulerForm({ submitLabel, onSaved, secondary, requireChange }: { submitLabel: string; requireChange?: boolean; onSaved?: (provider: SchedulerProvider) => void; secondary?: React.ReactNode }) {
  const config = useConfig();
  if (config.isPending) return <Sk h={220} />;
  return <SchedulerFields key={config.data?.scheduler.provider ?? "new"} submitLabel={submitLabel} onSaved={onSaved} secondary={secondary} requireChange={requireChange} />;
}

function SchedulerFields({ submitLabel, onSaved, secondary, requireChange }: { submitLabel: string; requireChange?: boolean; onSaved?: (provider: SchedulerProvider) => void; secondary?: React.ReactNode }) {
  const config = useConfig().data;
  const [provider, setProvider] = useState<SchedulerProvider>(config?.scheduler.provider ?? "buffer");
  const [url, setUrl] = useState(config?.scheduler.url ?? "");
  const [key, setKey] = useState("");
  const [error, setError] = useState<string | null>(null);
  const save = useSetupMutation(api.saveScheduler);
  const sameProvider = config?.scheduler.provider === provider;
  const hasKey = sameProvider && !!config?.scheduler.hasKey;
  // In Settings, Save stays off until something differs from what's stored.
  const changed = !sameProvider || url.trim() !== (config?.scheduler.url ?? "") || !!key.trim();
  const ready = (!requireChange || changed) && (provider === "none" || ((hasKey || key.trim().length >= 8) && (provider !== "postiz" || !!url.trim())));

  const submit = () => {
    setError(null);
    save.mutate(
      { provider, ...(provider === "postiz" ? { url: url.trim() } : {}), ...(key.trim() ? { apiKey: key.trim() } : {}) },
      { onSuccess: () => { setKey(""); onSaved?.(provider); }, onError: (e) => setError(e instanceof ApiError ? e.message : "Couldn't save. Try again") },
    );
  };

  return (
    <form className="pl-setupform" onSubmit={(e) => { e.preventDefault(); if (ready) submit(); }}>
      <OptionCards label="Scheduler" value={provider} options={OPTIONS} onChange={setProvider} />
      {provider === "postiz" && <TextField label="Postiz address" value={url} onChange={setUrl} placeholder="https://postiz.example.com" />}
      {provider !== "none" && (
        <SecretField
          label={`${provider === "buffer" ? "Buffer" : "Postiz"} API key`}
          value={key}
          onChange={setKey}
          isSet={hasKey}
          placeholder="Paste your key"
          help={`${KEY_HELP[provider]} The key is encrypted before it's saved, and it's never shown again.`}
        />
      )}
      {error && <p className="pl-setupform__error" role="alert">{error}</p>}
      <div className="pl-setupform__actions">
        {secondary ?? <span />}
        <Button variant="primary" type="submit" disabled={!ready || save.isPending}>{submitLabel}</Button>
      </div>
    </form>
  );
}
