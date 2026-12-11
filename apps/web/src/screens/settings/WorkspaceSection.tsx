import { useMemo, useState } from "react";
import { Button, Field, Select, SkLines, TextField, toast, type Option } from "../../components/ui";
import { ApiError, api } from "../../lib/api";
import { tzCity } from "../../lib/format";
import { useSetup, useSetupMutation } from "../../lib/queries";

// Every IANA zone the browser knows, as "Amsterdam (Europe)" so typing a city jumps to it.
function zoneOptions(current: string): Option<string>[] {
  const all = typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("timeZone") : [];
  const zones = new Set([...all, "UTC", current]);
  return [...zones]
    .map((z) => {
      const region = z.includes("/") ? z.split("/")[0] : "";
      return { value: z, label: region ? `${tzCity(z)} (${region.replace(/_/g, " ")})` : z };
    })
    .sort((a, b) => a.label.localeCompare(b.label));
}

const clock = (zone: string) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone }).format(new Date());

/** Settings > Projects, first card: the workspace's name and the time zone schedules and dates use. */
export function WorkspaceSection() {
  const setup = useSetup();
  if (setup.isPending || !setup.data) {
    return (
      <section className="pl-glasscard pl-setsec" aria-label="Workspace"><SkLines n={2} h={40} /></section>
    );
  }
  return <WorkspaceForm name={setup.data.workspace.name} timeZone={setup.data.workspace.timeZone} />;
}

function WorkspaceForm(saved: { name: string; timeZone: string }) {
  const [name, setName] = useState(saved.name);
  const [zone, setZone] = useState(saved.timeZone);
  const options = useMemo(() => zoneOptions(saved.timeZone), [saved.timeZone]);
  const save = useSetupMutation(api.updateWorkspace);
  const device = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const dirty = name.trim() !== saved.name || zone !== saved.timeZone;

  const submit = () =>
    save.mutate(
      { ...(name.trim() !== saved.name ? { name: name.trim() } : {}), ...(zone !== saved.timeZone ? { timeZone: zone } : {}) },
      { onSuccess: () => toast("Workspace saved"), onError: (e) => toast(e instanceof ApiError ? e.message : "Couldn't save. Try again", { error: true }) },
    );

  return (
    <section className="pl-glasscard pl-setsec" id="workspace" aria-labelledby="set-workspace">
      <div className="pl-setsec__head">
        <h2 id="set-workspace">Workspace</h2>
        <Button variant={dirty ? "primary" : "secondary"} disabled={!dirty || !name.trim() || save.isPending} onClick={submit}>
          {save.isPending ? "Saving" : dirty ? "Save changes" : "Saved"}
        </Button>
      </div>
      <TextField label="Name" value={name} onChange={setName} max={80} />
      <Field label="Time zone" htmlFor="ws-tz">
        <Select id="ws-tz" label="Time zone" value={zone} options={options} onChange={setZone} />
      </Field>
      <p className="pl-setsec__note">
        {`It's ${clock(zone)} in ${tzCity(zone)}. Pipeline schedules, Today and the calendar use this zone.`}
        {device && device !== zone ? ` This device is on ${tzCity(device)} time.` : ""}
      </p>
      {device && device !== zone && (
        <div><Button variant="ghost" size="sm" icon="clock" onClick={() => setZone(device)}>{`Use ${tzCity(device)}`}</Button></div>
      )}
    </section>
  );
}
