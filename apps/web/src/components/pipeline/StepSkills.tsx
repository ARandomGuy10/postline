import { useMemo, useState, type ReactNode } from "react";
import { parseSkillMd, SKILL_BODY_MAX, STEP_SKILLS_MAX, SUGGESTED_SKILLS, type StepType } from "@postline/shared";
import { Button, Chip, Field, Icon, IconButton, Pager, SkLines, Segmented, SearchBox, Sheet, TextArea, TextInput, toast, type PageSize } from "../ui";
import { ApiError, type SkillItem } from "../../lib/api";
import { useAddSkill, useDeleteSkill, useSkills } from "../../lib/queries";

/** "Hook writer, Attention principles" for the fold row, or null when none are picked. */
export function skillNames(ids: string[], all: SkillItem[] | undefined): string | null {
  if (!ids.length) return null;
  const byId = new Map((all ?? []).map((s) => [s.id, s.name]));
  return ids.map((id) => byId.get(id) ?? "Deleted skill").join(", ");
}

function SkillRow({ skill, action }: { skill: SkillItem; action: ReactNode }) {
  return (
    <li className="pl-skills__row">
      <span className="pl-skills__text">
        <b>{skill.name}</b>
        {!skill.builtIn && <small className="pl-skills__tag">Yours</small>}
        {skill.description && <small>{skill.description}</small>}
      </span>
      {action}
    </li>
  );
}

/**
 * The Skills fold of a Claude step: written know-how the step follows, picked
 * from Postline's built-in skills and the owner's own (pasted SKILL.md or a
 * link). Postline sends each skill's text with the run, so this works on every
 * AI engine, not just Claude Code.
 */
export function StepSkills({ type, ids, onChange }: { type: StepType; ids: string[]; onChange: (ids: string[]) => void }) {
  const skills = useSkills();
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<PageSize>(10);
  const [adding, setAdding] = useState(false);
  const [open, setOpen] = useState<SkillItem | null>(null);
  const all = useMemo(() => skills.data ?? [], [skills.data]);
  const byId = useMemo(() => new Map(all.map((s) => [s.id, s])), [all]);
  const full = ids.length >= STEP_SKILLS_MAX;
  const suggested = (SUGGESTED_SKILLS[type] ?? []).filter((id) => !ids.includes(id) && byId.has(id));
  const rest = useMemo(() => {
    const t = q.trim().toLowerCase();
    return all.filter((s) => !ids.includes(s.id) && !suggested.includes(s.id) && (!t || `${s.name} ${s.description}`.toLowerCase().includes(t)));
  }, [all, ids, suggested, q]);
  const shown = rest.slice((page - 1) * pageSize, page * pageSize);
  const pick = (id: string) => !ids.includes(id) && !full && onChange([...ids, id]);
  const drop = (id: string) => onChange(ids.filter((x) => x !== id));

  if (skills.isPending) return <div className="pl-skills" aria-busy="true"><SkLines n={4} /></div>;

  return (
    <div className="pl-skills">
      {ids.length > 0 ? (
        <ul className="pl-skills__picked" aria-label="Skills this step follows">
          {ids.map((id) => {
            const s = byId.get(id);
            if (!s) {
              return (
                <li key={id} className="pl-skills__row" data-missing>
                  <span className="pl-skills__text"><b>Deleted skill</b><small>Remove it so the step can run</small></span>
                  <IconButton icon="x" label="Remove deleted skill" onClick={() => drop(id)} />
                </li>
              );
            }
            return (
              <SkillRow key={id} skill={s} action={<>
                <IconButton icon="eye" label={`Read ${s.name}`} onClick={() => setOpen(s)} />
                <IconButton icon="x" label={`Remove ${s.name}`} onClick={() => drop(id)} />
              </>} />
            );
          })}
        </ul>
      ) : (
        <p className="pl-insp__note">No skills yet. A skill is written know-how this step follows, like how to write a hook or grade a post.</p>
      )}

      {suggested.length > 0 && !full && (
        <div className="pl-skills__group">
          <span className="pl-skills__label">Suggested for this step</span>
          <div className="pl-insp__chips">
            {suggested.map((id) => (
              <Chip key={id} onClick={() => pick(id)}><Icon name="plus" size={12} />{byId.get(id)!.name}</Chip>
            ))}
          </div>
        </div>
      )}

      {!full && (all.length - ids.length - suggested.length > 0) && (
        <div className="pl-skills__group">
          <span className="pl-skills__label">More skills</span>
          {rest.length + q.length > 10 && <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} label="Search skills" />}
          {shown.length ? (
            <ul className="pl-skills__list">
              {shown.map((s) => (
                <SkillRow key={s.id} skill={s} action={<>
                  <IconButton icon="eye" label={`Read ${s.name}`} onClick={() => setOpen(s)} />
                  <Button size="sm" variant="ghost" icon="plus" onClick={() => pick(s.id)}>Use</Button>
                </>} />
              ))}
            </ul>
          ) : (
            <p className="pl-insp__note">No skill matches "{q}".</p>
          )}
          {rest.length > 10 && <Pager page={page} pageSize={pageSize} total={rest.length} onPage={setPage} onPageSize={(s) => { setPageSize(s); setPage(1); }} />}
        </div>
      )}
      {full && <p className="pl-insp__note">{STEP_SKILLS_MAX} skills is the most a step can follow. Remove one to add another.</p>}

      <div className="pl-skills__foot">
        <Button size="sm" icon="plus" onClick={() => setAdding(true)}>Add a skill</Button>
      </div>
      <p className="pl-tools__guard"><Icon name="safe" size={14} />Works with every AI engine: the skill's text goes with the run. Skills shape the writing; they can't post, send or schedule.</p>

      {adding && <AddSkillSheet canUse={!full} onClose={() => setAdding(false)} onAdded={(s, use) => { if (use) pick(s.id); setAdding(false); }} />}
      {open && (
        <SkillSheet
          skill={open}
          picked={ids.includes(open.id)}
          canUse={!full}
          onToggle={() => { if (ids.includes(open.id)) drop(open.id); else pick(open.id); setOpen(null); }}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}

/** Reads one skill in full. The owner's own can be deleted here. */
function SkillSheet({ skill, picked, canUse, onToggle, onClose }: { skill: SkillItem; picked: boolean; canUse: boolean; onToggle: () => void; onClose: () => void }) {
  const del = useDeleteSkill();
  const remove = () =>
    del.mutate(skill.id, {
      onSuccess: () => { toast(`${skill.name} deleted`); onClose(); },
      onError: (e) => toast(e.message, { error: true }),
    });
  return (
    <Sheet
      open
      onClose={onClose}
      title={skill.name}
      footer={<>
        {!skill.builtIn && <Button variant="ghost" icon="trash" onClick={remove} disabled={del.isPending}>Delete</Button>}
        <span className="pl-pe__grow" />
        {picked ? <Button onClick={onToggle}>Remove from step</Button> : <Button variant="primary" onClick={onToggle} disabled={!canUse}>Use on this step</Button>}
      </>}
    >
      <div className="pl-skills__read">
        {skill.description && <p className="pl-insp__note">{skill.description}</p>}
        {skill.sourceUrl && <p className="pl-insp__note">From {skill.sourceUrl}</p>}
        <div className="pl-skills__body" tabIndex={0} aria-label="Skill text">{skill.body}</div>
        {skill.builtIn && <p className="pl-insp__note">Built into Postline. To change it, add your own copy.</p>}
      </div>
    </Sheet>
  );
}

/** Paste a SKILL.md or give a link; Postline reads its name and description, which can be edited before saving. */
function AddSkillSheet({ canUse, onClose, onAdded }: { canUse: boolean; onClose: () => void; onAdded: (s: SkillItem, use: boolean) => void }) {
  const [mode, setMode] = useState<"paste" | "link">("paste");
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [fetched, setFetched] = useState<{ name: string; description: string; body: string } | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [desc, setDesc] = useState<string | null>(null);
  const add = useAddSkill();
  const read = useAddSkill();
  const parsed = mode === "paste" ? (text.trim() ? parseSkillMd(text) : null) : fetched;
  const finalName = (name ?? parsed?.name ?? "").trim();
  const finalDesc = (desc ?? parsed?.description ?? "").trim();
  const tooLong = (parsed?.body.length ?? 0) > SKILL_BODY_MAX;
  const ready = !!parsed?.body && !!finalName && !tooLong;

  const readLink = () =>
    read.mutate({ url: url.trim(), preview: true }, {
      onSuccess: ({ skill }) => { setFetched(skill); setName(null); setDesc(null); },
      onError: (e) => toast(e instanceof ApiError ? e.message : "Couldn't read that link", { error: true }),
    });
  const save = (use: boolean) =>
    add.mutate(mode === "paste" ? { text, name: finalName, description: finalDesc } : { url: url.trim(), name: finalName, description: finalDesc }, {
      onSuccess: ({ skill }) => { toast(`${skill.name} added`); onAdded(skill, use); },
      onError: (e) => toast(e.message, { error: true }),
    });

  return (
    <Sheet
      open
      onClose={onClose}
      title="Add a skill"
      footer={<>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <span className="pl-pe__grow" />
        {canUse && <Button onClick={() => save(false)} disabled={!ready || add.isPending}>Add only</Button>}
        <Button variant="primary" onClick={() => save(canUse)} disabled={!ready || add.isPending}>{canUse ? "Add and use on this step" : "Add"}</Button>
      </>}
    >
      <div className="pl-skills__add">
        <Segmented label="Where the skill comes from" value={mode} onChange={(m) => setMode(m)} options={[{ value: "paste", label: "Paste" }, { value: "link", label: "From a link" }]} />
        {mode === "paste" ? (
          <Field label="SKILL.md text" count={text.length} max={SKILL_BODY_MAX}>
            <TextArea rows={9} className="pl-skills__mono" value={text} onChange={setText} placeholder={"---\nname: my-voice\ndescription: How I write on LinkedIn\n---\nShort lines. One idea. A number in the first line."} />
          </Field>
        ) : (
          <Field label="Link to a SKILL.md">
            <div className="pl-skills__link">
              <TextInput value={url} onChange={(v) => { setUrl(v); setFetched(null); }} placeholder="https://github.com/you/skills/blob/main/voice/SKILL.md" inputMode="url" aria-label="Link to a SKILL.md" />
              <Button onClick={readLink} disabled={!/^https:\/\/\S+$/.test(url.trim()) || read.isPending}>{read.isPending ? "Reading" : "Read"}</Button>
            </div>
          </Field>
        )}
        <p className="pl-insp__note">Postline keeps a copy of the text. It never runs a skill's scripts, and a skill can't post, send or schedule.</p>
        {parsed && (
          <div className="pl-skills__found">
            <span className="pl-skills__label">What Postline read</span>
            <Field label="Name"><TextInput value={name ?? parsed.name} onChange={setName} maxLength={60} aria-label="Name" /></Field>
            <Field label="When to use it"><TextInput value={desc ?? parsed.description} onChange={setDesc} maxLength={200} aria-label="When to use it" /></Field>
            <span className={tooLong ? "pl-skills__over" : "pl-insp__note"}>
              {tooLong ? `Too long: keep it under ${SKILL_BODY_MAX.toLocaleString("en")} characters` : `${parsed.body.length.toLocaleString("en")} characters of instructions`}
            </span>
          </div>
        )}
      </div>
    </Sheet>
  );
}
