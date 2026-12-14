import { useState } from "react";
import type { ProjectRules } from "@postline/shared";
import { Button, Field, FoldRow, NumberStepper, Segmented, TagInput, TextField } from "../ui";
import { TONES, toneOf, type Tone } from "../../lib/platforms";
import { ApiError, type Project } from "../../lib/api";
import "./setup.css";

export interface ProjectDraft {
  name: string;
  rules: Partial<ProjectRules>;
}

const lines = (s: string) => s.split("\n").map((l) => l.trim()).filter(Boolean);

/**
 * The project questions. Creates a project when `project` is absent, otherwise edits it.
 * `quick` (setup) asks for the name, what it is, its themes and the website: enough for the
 * first research run. Everything else keeps its defaults and is edited later in Settings.
 */
export function ProjectForm({ project, submitLabel, onSubmit, secondary, quick }: {
  project?: Project;
  quick?: boolean;
  submitLabel: string;
  onSubmit: (d: ProjectDraft) => Promise<unknown>;
  secondary?: React.ReactNode;
}) {
  const r = project?.rules;
  const [name, setName] = useState(project?.name ?? "");
  const [about, setAbout] = useState(r?.about ?? "");
  const [tone, setTone] = useState<Tone | "custom">(r ? (toneOf(r.tone) ?? "custom") : "friendly");
  const [perDay, setPerDay] = useState(r?.cadence.perDay ?? 1);
  const [audience, setAudience] = useState(r?.audience ?? "");
  const [themes, setThemes] = useState((r?.themes ?? []).join("\n"));
  const [banned, setBanned] = useState((r?.banned ?? []).join("\n"));
  const [site, setSite] = useState(r?.links.site ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setError(null);
    const toneText = tone === "custom" ? r?.tone : TONES.find((t) => t.value === tone)!.text;
    const cadence = r ? { ...r.cadence, perDay } : { perDay, mix: { video: 0, image: perDay, text: 0 }, useSchedulerSlots: true };
    const rules: Partial<ProjectRules> = {
      ...(r ?? {}),
      about: about.trim(),
      audience: audience.trim(),
      ...(toneText ? { tone: toneText } : {}),
      cadence,
      themes: lines(themes),
      ...(r || lines(banned).length ? { banned: lines(banned) } : {}),
      links: { site: site.trim(), linkPlacement: r?.links.linkPlacement ?? "first reply" },
    };
    setBusy(true);
    try {
      await onSubmit({ name: name.trim(), rules });
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Something went wrong. Try again");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="pl-setupform" onSubmit={(e) => { e.preventDefault(); void submit(); }}>
      <TextField label="Name" value={name} onChange={setName} placeholder="Your product or brand" max={60} />
      {quick ? (
        <>
          <TextField label="What it is" value={about} onChange={setAbout} multiline rows={2} placeholder="One or two lines, like: a budgeting app for people paid in two currencies" max={500} />
          <Field label="Themes to post about">
            <TagInput label="Themes to post about" value={lines(themes)} onChange={(v) => setThemes(v.join("\n"))} placeholder="Type a theme and press Enter" max={30} />
          </Field>
          <TextField label="Website" value={site} onChange={setSite} placeholder="https://" />
        </>
      ) : (
        <>
          <TextField label="What it is" value={about} onChange={setAbout} multiline rows={2} placeholder="One or two lines Claude can build every post on" max={500} />
          <Field label="Tone">
            <Segmented<Tone | "custom">
              label="Tone"
              value={tone}
              options={[...TONES.map((t) => ({ value: t.value as Tone | "custom", label: t.label })), ...(tone === "custom" ? [{ value: "custom" as const, label: "Custom" }] : [])]}
              onChange={setTone}
            />
          </Field>
          <Field label="Posts per day">
            <NumberStepper label="Posts per day" value={perDay} onChange={setPerDay} min={0} max={20} />
          </Field>
          <FoldRow label="More rules" value="Audience, topics, words to avoid, link">
            <div className="pl-setupform__more">
              <TextField label="Who it's for" value={audience} onChange={setAudience} placeholder="The people you want to reach" max={500} />
              <TextField label="Topics, one per line" value={themes} onChange={setThemes} multiline rows={3} />
              <TextField label="Never say, one per line" value={banned} onChange={setBanned} multiline rows={3} />
              <TextField label="Website" value={site} onChange={setSite} placeholder="https://" />
            </div>
          </FoldRow>
        </>
      )}
      {error && <p className="pl-setupform__error" role="alert">{error}</p>}
      <div className="pl-setupform__actions">
        {secondary ?? <span />}
        <Button variant="primary" type="submit" disabled={busy || !name.trim()}>{submitLabel}</Button>
      </div>
    </form>
  );
}
