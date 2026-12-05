import type { CSSProperties } from "react";
import { Icon } from "./Icon";
import "./Choice.css";

/** On/off switch (role="switch"). */
export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} className="pl-switch" onClick={() => onChange(!checked)}>
      <i />
    </button>
  );
}

type Swatch<T extends string> = { id: T; label: string };

/** Picture tiles for wallpapers: each tile previews the wallpaper with a mini app frame. */
export function WallpaperPicker<T extends string>({ value, options, onChange, label }: { value: T; options: readonly Swatch<T>[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="pl-walls" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={o.id === value} className="pl-wall" data-wall={o.id} onClick={() => onChange(o.id)}>
          <span className="pl-wall__pic" aria-hidden="true">
            <i className="pl-wall__rail" />
            <i className="pl-wall__card" />
            <i className="pl-wall__line" />
            {o.id === value && <span className="pl-wall__check"><Icon name="check" size={13} /></span>}
          </span>
          <span className="pl-wall__name">{o.label}</span>
        </button>
      ))}
    </div>
  );
}

/** Round colour dots for the accent. Colours come from --acc-<id> in themes.css. */
export function AccentPicker<T extends string>({ value, options, onChange, label }: { value: T; options: readonly Swatch<T>[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="pl-accents" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={o.id === value}
          aria-label={o.label}
          title={o.label}
          className="pl-accent"
          style={{ "--sw": `var(--acc-${o.id})`, "--sw-ink": `var(--acc-${o.id}-ink)` } as CSSProperties}
          onClick={() => onChange(o.id)}
        >
          {o.id === value && <Icon name="check" size={16} />}
        </button>
      ))}
    </div>
  );
}
