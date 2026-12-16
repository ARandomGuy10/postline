import { useId, type CSSProperties, type ReactNode } from "react";
import { Icon } from "./Icon";
import "./Choice.css";

/** On/off switch (role="switch"). On: accent track, full thumb with a check. Off: dim well, smaller faint thumb. */
export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} className="pl-switch" onClick={() => onChange(!checked)}>
      <i><Icon name="check" size={14} /></i>
    </button>
  );
}

/** A setting that is on or off: what it does on the left (the text changes with its state), the switch on the right. */
export function SwitchRow({ title, desc, checked, onChange }: { title: string; desc: ReactNode; checked: boolean; onChange: (v: boolean) => void }) {
  const id = useId();
  return (
    <div className="pl-swrow">
      <span className="pl-swrow__text">
        <span id={id} className="pl-setg__title">{title}</span>
        <span className="pl-swrow__desc">{desc}</span>
      </span>
      <Switch checked={checked} onChange={onChange} label={title} />
    </div>
  );
}

type Swatch<T extends string> = { id: T; label: string };

/** One appearance setting: a name, a short hint on the right, and its control below. */
export function SettingGroup({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  const id = useId();
  return (
    <div className="pl-setg" role="group" aria-labelledby={id}>
      <div className="pl-setg__head">
        <span id={id} className="pl-setg__title">{title}</span>
        {hint && <span className="pl-setg__hint">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

/** A miniature of the app (rail, hero line, two panels) drawn over whatever wallpaper its parent sets. */
export function MiniApp() {
  return (
    <span className="pl-mini" aria-hidden="true">
      <i className="pl-mini__rail" />
      <i className="pl-mini__hero" />
      <i className="pl-mini__card" />
      <i className="pl-mini__card pl-mini__card--b" />
    </span>
  );
}

/**
 * Picture tiles that preview a wallpaper. kind "palette" previews each palette with the current gradient,
 * kind "gradient" previews each gradient with the current palette. Colours come from themes.css.
 */
export function SceneTiles<T extends string>({ kind, value, options, onChange, label }: { kind: "palette" | "gradient"; value: T; options: readonly Swatch<T>[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="pl-scenes" data-kind={kind} role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={o.id === value} className="pl-scene" onClick={() => onChange(o.id)}>
          <span className="pl-scene__pic" {...(kind === "palette" ? { "data-pal": o.id } : { "data-grad": o.id })}>
            <MiniApp />
            {o.id === value && <span className="pl-scene__check"><Icon name="check" size={12} /></span>}
          </span>
          <span className="pl-scene__name">{o.label}</span>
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
          style={{ "--sw": `var(--acc-${o.id})`, "--sw-ink": `var(--acc-${o.id}-ink)`, ...(o.id === "auto" ? { "--sw-ring": "var(--text)" } : {}) } as CSSProperties}
          onClick={() => onChange(o.id)}
        >
          {o.id === "auto" ? <span className="pl-accent__auto">Auto</span> : o.id === value && <Icon name="check" size={16} />}
        </button>
      ))}
    </div>
  );
}

/** A wallpaper choice: a picture (thumbnail address), or an icon for Upload your own and None. */
export interface WallTile<T extends string> { id: T; label: string; src?: string; icon?: "upload" | "x" }

/** Photo tiles for the wallpaper, one selected (radio group). */
export function WallpaperTiles<T extends string>({ value, options, onChange, label }: { value: T; options: readonly WallTile<T>[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="pl-walls" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={o.id === value} className="pl-wallt" onClick={() => onChange(o.id)}>
          <span className="pl-wallt__pic" data-empty={o.src ? undefined : ""} style={o.src ? { backgroundImage: `url("${o.src}")` } : undefined}>
            {!o.src && o.icon && <Icon name={o.icon} size={18} />}
            {o.id === value && <span className="pl-wallt__check"><Icon name="check" size={12} /></span>}
          </span>
          <span>{o.label}</span>
        </button>
      ))}
    </div>
  );
}

/** Style cards: a name and one line each, one selected (radio group). */
export function StyleCards<T extends string>({ value, options, onChange, label }: { value: T; options: readonly { value: T; label: string; detail: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="pl-styles" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={o.value === value} className="pl-stylec" onClick={() => onChange(o.value)}>
          <span>{o.label}</span>
          <small>{o.detail}</small>
        </button>
      ))}
    </div>
  );
}

/** A labelled range slider with its value shown on the right (format it with `show`). */
export function Slider({ label, value, min, max, step = 1, onChange, show }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; show?: (v: number) => string }) {
  const id = useId();
  return (
    <div className="pl-slider">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      <span className="pl-slider__val">{show ? show(value) : value}</span>
    </div>
  );
}
