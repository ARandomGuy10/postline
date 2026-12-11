import { useState, type ReactNode } from "react";
import { projectRulesSchema, type ProjectRules } from "@postline/shared";
import { Button, Field, NumberStepper, Segmented, TagInput, TextArea, TextField, toast } from "../ui";
import { AccountsEditor } from "../setup/AccountsEditor";
import { ApiError, api, type Project } from "../../lib/api";
import { useSetupMutation } from "../../lib/queries";
import "./ProjectSettings.css";

const SECTIONS = [
  { id: "ps-brand", label: "Brand and voice" },
  { id: "ps-facts", label: "Product facts" },
  { id: "ps-guard", label: "Guardrails" },
  { id: "ps-accounts", label: "Accounts" },
  { id: "ps-archive", label: "Archive" },
] as const;

const FACT_MAX = 300;
const FACT_COUNT = 40;
const factLines = (text: string) => text.split("\n").map((l) => l.trim()).filter(Boolean).slice(0, FACT_COUNT);

function Section({ id, title, hint, children }: { id: string; title: string; hint: string; children: ReactNode }) {
  return (
    <section id={id} className="pl-glasscard pl-ps__sec" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      <p className="pl-ps__hint">{hint}</p>
      <div className="pl-ps__fields">{children}</div>
    </section>
  );
}

/**
 * Studio > Project settings: who the project is. Every pipeline step reads these,
 * so each is set once here (themes, voice, guardrails, accounts).
 */
export function ProjectSettings({ project, onArchived }: { project: Project; onArchived: () => void }) {
  const [name, setName] = useState(project.name);
  // Older rows can miss newer fields; the schema fills their defaults.
  const [r, setR] = useState<ProjectRules>(() => projectRulesSchema.safeParse(project.rules).data ?? project.rules);
  const update = useSetupMutation((body: { name: string; rules: ProjectRules }) => api.updateProject(project.id, body));
  const archive = useSetupMutation(api.archiveProject);
  const [confirm, setConfirm] = useState(false);
  const set = (patch: Partial<ProjectRules>) => setR((cur) => ({ ...cur, ...patch }));
  // Facts are edited as text, one per line; blank lines are dropped when read.
  const [factsText, setFactsText] = useState(() => r.facts.join("\n"));
  const facts = factLines(factsText);
  const tooLong = facts.some((f) => f.length > FACT_MAX);
  const saved = projectRulesSchema.safeParse(project.rules).data ?? project.rules;
  const dirty = name !== project.name || JSON.stringify({ ...r, facts }) !== JSON.stringify(saved);

  const save = () =>
    update.mutate(
      { name: name.trim(), rules: { ...r, facts, about: r.about.trim(), audience: r.audience.trim(), tone: r.tone.trim(), visuals: r.visuals.trim() } },
      { onSuccess: () => toast(`${name.trim()} saved`), onError: (e) => toast(e instanceof ApiError ? e.message : "Couldn't save. Try again", { error: true }) },
    );

  return (
    <div className="pl-ps">
      <nav className="pl-glasscard pl-ps__nav" aria-label="Project settings sections">
        {SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>{s.label}</a>)}
        <span className="pl-ps__grow" />
        <Button variant={dirty ? "primary" : "secondary"} block disabled={!dirty || !name.trim() || tooLong || update.isPending} onClick={save}>{update.isPending ? "Saving" : dirty ? "Save changes" : "Saved"}</Button>
      </nav>
      <div className="pl-ps__col">
        <Section id="ps-brand" title="Brand and voice" hint="Who's talking and to whom. Research, writing and scoring all read this.">
          <TextField label="Name" value={name} onChange={setName} max={60} />
          <TextField label="What it is" value={r.about} onChange={(about) => set({ about })} multiline rows={2} max={500} placeholder="One or two lines Claude can build every post on" />
          <TextField label="Who it's for" value={r.audience} onChange={(audience) => set({ audience })} max={500} placeholder="The people you want to reach" />
          <Field label="Themes">
            <TagInput label="Themes" value={r.themes} onChange={(themes) => set({ themes })} placeholder="Add a theme and press Enter" invalid={!r.themes.length} />
          </Field>
          <div className="pl-ps__pair">
            <TextField label="Persona" value={r.persona.name} onChange={(v) => set({ persona: { ...r.persona, name: v.slice(0, 60) || r.persona.name } })} max={60} />
            <TextField label="About the persona" value={r.persona.note} onChange={(note) => set({ persona: { ...r.persona, note } })} max={500} placeholder="Where they live, what they care about" />
          </div>
          <TextField label="Voice" value={r.tone} onChange={(tone) => set({ tone })} max={500} placeholder="Plain, specific and friendly. No hype." />
          <TextField label="Visual style" value={r.visuals} onChange={(visuals) => set({ visuals })} multiline rows={2} max={500} placeholder="For image and video briefs: colours, layout, what a chart looks like" />
        </Section>

        <Section id="ps-facts" title="Product facts" hint="True things about the product: features, prices, dates, what's coming. Drafts may only claim what is here or in a source, and Fact check accepts these as sourced.">
          <Field label="One fact per line" htmlFor="ps-facts-text" count={facts.length} max={FACT_COUNT}>
            <TextArea id="ps-facts-text" rows={5} value={factsText} onChange={setFactsText} placeholder={"Free plan: up to 3 accounts\nPro is 8 EUR a month, billed yearly\nCSV import ships in January"} />
          </Field>
          {tooLong && <p className="pl-ps__err">Keep each fact under {FACT_MAX} characters</p>}
        </Section>

        <Section id="ps-guard" title="Guardrails" hint="Hard rules every draft is checked against, whatever the pipeline looks like.">
          <Field label="Never say">
            <TagInput label="Never say" value={r.banned} onChange={(banned) => set({ banned })} placeholder="Add a banned claim" />
          </Field>
          <TextField label="Link to" value={r.links.site} onChange={(site) => set({ links: { ...r.links, site: site.trim() } })} placeholder="https://" />
          <Field label="Put links in">
            <Segmented label="Put links in" value={r.links.linkPlacement} onChange={(linkPlacement) => set({ links: { ...r.links, linkPlacement } })} options={[{ value: "body", label: "The post" }, { value: "first reply", label: "First reply" }, { value: "none", label: "Nowhere" }]} />
          </Field>
          <div className="pl-ps__pair">
            <Field label="Hashtags, at most"><NumberStepper label="Hashtags" value={r.hashtags.max} min={0} max={10} onChange={(max) => set({ hashtags: { max } })} /></Field>
            <Field label="Currencies">
              <TagInput label="Currencies" value={r.currencies.default} onChange={(v) => set({ currencies: { ...r.currencies, default: v.map((c) => c.toUpperCase()).filter((c) => /^[A-Z]{3}$/.test(c)) } })} placeholder="EUR" max={10} />
            </Field>
          </div>
        </Section>

        <Section id="ps-accounts" title="Accounts" hint="Where this project posts. Match each one to a scheduler channel in Settings > Scheduler and AI.">
          <Field label="Posts a day, per account"><NumberStepper label="Posts a day" value={r.cadence.perDay} min={0} max={20} onChange={(perDay) => set({ cadence: { ...r.cadence, perDay } })} /></Field>
          <AccountsEditor projectId={project.id} />
        </Section>

        <Section id="ps-archive" title="Archive" hint="Archiving stops runs and hides the project. Its posts and history stay.">
          <div className="pl-ps__danger">
            <Button variant="danger" disabled={archive.isPending} onClick={() => (confirm ? archive.mutate(project.id, { onSuccess: onArchived }) : setConfirm(true))}>
              {confirm ? `Archive ${project.name}` : "Archive project"}
            </Button>
            {confirm && <Button variant="ghost" onClick={() => setConfirm(false)}>Keep it</Button>}
          </div>
        </Section>
      </div>
    </div>
  );
}
