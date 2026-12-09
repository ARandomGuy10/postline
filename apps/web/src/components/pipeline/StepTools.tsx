import { useMemo, useState } from "react";
import { STEP_TOOLS, TOOL_NAME, toolRefSchema, type RunnerInventory, type StepConfig, type StepTool } from "@postline/shared";
import { Chip, Field, Icon, SearchBox, TagInput, type IconName } from "../ui";

export const TOOL_ICON: Record<StepTool, IconName> = {
  search: "search", read: "page", postline: "data", files: "folder", code: "terminal", agents: "users", skills: "wand", connectors: "plug",
};

const SHOWN = 12;

/** Picks names from what the runner found on the owner's computer, or typed by hand. */
function NamePicker({ label, value, onChange, found, placeholder }: {
  label: string; value: string[]; onChange: (v: string[]) => void; found: { name: string; note?: string }[]; placeholder: string;
}) {
  const [q, setQ] = useState("");
  const rest = useMemo(() => {
    const t = q.trim().toLowerCase();
    return found.filter((f) => !value.includes(f.name) && (!t || f.name.toLowerCase().includes(t)));
  }, [found, value, q]);
  // Only names Postline will accept: TagInput lets anything through, so filter here.
  const set = (v: string[]) => onChange(v.filter((n) => toolRefSchema.safeParse(n).success).slice(0, 20));
  return (
    <Field label={label}>
      <div className="pl-tools__pick">
        <TagInput label={label} value={value} onChange={set} placeholder={placeholder} max={20} />
        {found.length > SHOWN && <SearchBox value={q} onChange={setQ} label={`Search ${label.toLowerCase()}`} />}
        {rest.length > 0 && (
          <div className="pl-insp__chips">
            {rest.slice(0, SHOWN).map((f) => (
              <Chip key={f.name} onClick={() => set([...value, f.name])}>
                <Icon name="plus" size={12} />{f.name}{f.note ? <small className="pl-tools__note">{f.note}</small> : null}
              </Chip>
            ))}
          </div>
        )}
      </div>
    </Field>
  );
}

/**
 * The tools a Claude step may use: web, Postline, files, code, helper agents,
 * and the owner's own skills and connectors by name. The runner on the owner's
 * computer reports which skills and connectors it has, so they can be tapped in.
 */
export function StepTools({ tools, cfg, onCfg, inventory, engine }: {
  tools: StepTool[]; cfg: StepConfig; onCfg: (patch: StepConfig) => void; inventory: RunnerInventory | null; engine: string | null | undefined;
}) {
  const toggle = (t: StepTool) => onCfg({ tools: tools.includes(t) ? tools.filter((x) => x !== t) : STEP_TOOLS.filter((x) => x === t || tools.includes(x)) });
  const where =
    engine === "routines"
      ? "Cloud routines can use the connectors attached to the routine in claude.ai. Type their names as they appear there."
      : inventory
        ? null
        : "Start the runner on your computer to list your connectors and skills here, or type their names.";
  return (
    <div className="pl-tools">
      <div className="pl-insp__chips" role="group" aria-label="Tools it may use">
        {STEP_TOOLS.map((t) => (
          <Chip key={t} pressed={tools.includes(t)} onClick={() => toggle(t)}>
            <Icon name={TOOL_ICON[t]} size={14} />{TOOL_NAME[t]}
          </Chip>
        ))}
      </div>
      {tools.includes("skills") && (
        <NamePicker
          label="Skills"
          value={cfg.skills ?? []}
          onChange={(skills) => onCfg({ skills })}
          found={(inventory?.skills ?? []).map((s) => ({ name: s.name }))}
          placeholder="Type a skill name"
        />
      )}
      {tools.includes("connectors") && (
        <NamePicker
          label="Connectors"
          value={cfg.connectors ?? []}
          onChange={(connectors) => onCfg({ connectors })}
          found={(inventory?.connectors ?? []).map((c) => ({ name: c.name, note: c.ok ? undefined : "needs sign-in" }))}
          placeholder="Type a connector name"
        />
      )}
      {(tools.includes("skills") || tools.includes("connectors")) && (
        <p className="pl-tools__guard"><Icon name="safe" size={14} />Runs can read and make things with these, never post, send or schedule. Those stay behind your approval.</p>
      )}
      {where && (tools.includes("skills") || tools.includes("connectors")) && <p className="pl-insp__note">{where}</p>}
    </div>
  );
}
