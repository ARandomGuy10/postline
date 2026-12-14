import { PartsPicker } from "../../components/setup/PartsPicker";
import { toast } from "../../components/ui";
import { useParts, useSetPart } from "../../lib/queries";

const NAME = { ideas: "Ideas", library: "Library", plan: "Plan", learn: "Learn" } as const;

/** Settings > Workspace: the parts of the journey in use. A part that's off leaves the menu; its data stays. */
export function PartsSection() {
  const parts = useParts();
  const set = useSetPart();
  return (
    <section className="pl-glasscard pl-setsec" id="parts" aria-labelledby="set-parts">
      <div className="pl-setsec__head"><h2 id="set-parts">What you use it for</h2></div>
      <p className="pl-setsec__note">Parts you switch off leave the menu. Nothing is deleted, and you can turn them back on any time.</p>
      <PartsPicker
        value={parts}
        onChange={(part, on) =>
          set.mutate({ [part]: on }, {
            onSuccess: () => toast(on ? `${NAME[part]} is back in the menu` : `${NAME[part]} is out of the menu`, { undo: () => set.mutate({ [part]: !on }) }),
            onError: (e) => toast(e.message, { error: true }),
          })}
      />
    </section>
  );
}
