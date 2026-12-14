import { OUTPUT_INFO, OUTPUTS, STEP_INFO, TEMPLATES, templateMakes, templateNeeds, type Need, type Output, type Template } from "@postline/shared";
import { Icon, type IconName } from "../ui";
import "./RecipePicker.css";

/** One icon per thing a recipe can make, used on recipe cards, the editor and posts. */
export const OUTPUT_ICON: Record<Output, IconName> = { post: "text", script: "script", clips: "film", reel: "clapper" };

/** Short "coming later" lines for recipe cards. */
export const SOON: Record<Need, string> = { library: "Needs your footage Library, coming later", cutting: "Needs reel cutting, coming later" };

/** "Makes scripts to film", for one-line summaries. */
export const makesText = (o: Output) => `Makes ${OUTPUT_INFO[o].name.toLowerCase()}`;

/**
 * The prebuilt recipes, grouped by what they make. Picking one copies its steps into the
 * project's own recipe. A recipe that needs a part Postline doesn't have yet says so and
 * can still be picked, so the owner sees where it's heading; it won't run until that part ships.
 */
export function RecipePicker({ value, onPick }: { value?: string | null; onPick: (t: Template) => void }) {
  return (
    <div className="pl-rp">
      {OUTPUTS.map((o) => {
        const items = TEMPLATES.filter((t) => templateMakes(t) === o);
        if (!items.length) return null;
        return (
          <section key={o} className="pl-rp__grp" aria-label={OUTPUT_INFO[o].name}>
            <h3><Icon name={OUTPUT_ICON[o]} size={14} />{OUTPUT_INFO[o].name}</h3>
            <div className="pl-rp__tiles">
              {items.map((t) => {
                const needs = templateNeeds(t);
                return (
                  <button
                    key={t.id}
                    type="button"
                    className="pl-rp__tile"
                    aria-pressed={value === undefined ? undefined : value === t.id}
                    data-soon={needs.length ? true : undefined}
                    onClick={() => onPick(t)}
                  >
                    <b>{t.name}</b>
                    <small>{t.desc}</small>
                    <span className="pl-rp__flow" aria-hidden="true">{t.steps.filter((s) => s.on).map((s) => <i key={s.id} data-kind={STEP_INFO[s.type].kind} />)}</span>
                    {needs.length > 0 && <span className="pl-rp__soon"><Icon name="clock" size={12} />{SOON[needs.at(-1)!]}</span>}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
