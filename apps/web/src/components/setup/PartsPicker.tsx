import { PARTS, type Parts, type SwitchablePart } from "@postline/shared";
import { Icon, Switch, type IconName } from "../ui";
import "./PartsPicker.css";

const INFO: Record<SwitchablePart | "make", { icon: IconName; title: string; detail: string }> = {
  ideas: { icon: "bulb", title: "Ideas", detail: "Catch ideas by typing or sharing a link" },
  library: { icon: "film", title: "Library", detail: "Your own photos and videos, catalogued on your computer" },
  make: { icon: "studio", title: "Make", detail: "Recipes that write posts, scripts, or cut reels" },
  plan: { icon: "calendar", title: "Plan and post", detail: "A calendar and board, and approved posts to your scheduler" },
  learn: { icon: "results", title: "Learn", detail: "See what landed and let recipes learn from it" },
};

/** The parts of the journey as cards with a switch each. Make is always on. Used in setup and in Settings. */
export function PartsPicker({ value, onChange }: { value: Parts; onChange: (part: SwitchablePart, on: boolean) => void }) {
  const order: (SwitchablePart | "make")[] = ["ideas", "library", "make", ...PARTS.filter((p) => p !== "ideas" && p !== "library")];
  return (
    <div className="pl-parts" role="group" aria-label="Parts you use">
      {order.map((p) => {
        const i = INFO[p];
        const on = p === "make" || value[p];
        return (
          <div key={p} className="pl-parts__card" data-on={on || undefined}>
            <span className="pl-parts__icon"><Icon name={i.icon} size={18} /></span>
            <span className="pl-parts__text">
              <b>{i.title}</b>
              <small>{i.detail}</small>
            </span>
            {p === "make" ? <span className="pl-parts__always">Always on</span> : <Switch checked={value[p]} onChange={(v) => onChange(p, v)} label={i.title} />}
          </div>
        );
      })}
    </div>
  );
}
