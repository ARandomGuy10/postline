import { useId, useState, type ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import "./Options.css";

type Opt<T extends string> = { value: T; label: string; detail?: string; tag?: string };

/** A short list of choices shown as cards with a sentence each (radio group). */
export function OptionCards<T extends string>({ value, options, onChange, label }: { value: T | null; options: Opt<T>[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="pl-opts" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={o.value === value} className="pl-opt" onClick={() => onChange(o.value)}>
          <span className="pl-opt__radio" aria-hidden="true" />
          <span className="pl-opt__text">
            <span className="pl-opt__label">
              {o.label}
              {o.tag && <span className="pl-opt__tag">{o.tag}</span>}
            </span>
            {o.detail && <span className="pl-opt__detail">{o.detail}</span>}
          </span>
        </button>
      ))}
    </div>
  );
}

/** Square icon tiles with a caption, one selected (radio group). */
export function IconTiles<T extends string>({ value, options, onChange, label }: { value: T; options: { value: T; label: string; icon: IconName }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="pl-tiles" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={o.value === value} className="pl-tile" onClick={() => onChange(o.value)}>
          <Icon name={o.icon} size={20} />
          <span>{o.label}</span>
        </button>
      ))}
    </div>
  );
}

/** Minus / value / plus for small whole numbers. */
export function NumberStepper({ value, onChange, min = 0, max = 99, step = 1, label }: { value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; label: string }) {
  return (
    <div className="pl-stepper" role="group" aria-label={label}>
      <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - step))}>
        <Icon name="minus" size={16} />
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))}>
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}

/**
 * A key or token field. Keys are write-only: when one is saved the field says so and stays empty,
 * and typing a new value replaces it.
 */
export function SecretField({ label, value, onChange, isSet, placeholder, help }: { label: string; value: string; onChange: (v: string) => void; isSet: boolean; placeholder?: string; help?: ReactNode }) {
  const id = useId();
  const [show, setShow] = useState(false);
  return (
    <div className="pl-field">
      <label className="pl-field__label" htmlFor={id}>
        <span>{label}</span>
        {isSet && !value && <span className="pl-secret__set"><Icon name="check" size={14} />Saved</span>}
      </label>
      <div className="pl-secret">
        <Icon name="lock" size={16} />
        <input
          id={id}
          className="pl-input"
          type={show ? "text" : "password"}
          autoComplete="off"
          spellCheck={false}
          value={value}
          placeholder={isSet ? "Paste a new key to replace it" : placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
        {value && (
          <button type="button" className="pl-secret__show" onClick={() => setShow(!show)}>
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {help && <p className="pl-secret__help">{help}</p>}
    </div>
  );
}

/** "Step 2 of 5" as a row of short bars. */
export function StepBars({ step, total }: { step: number; total: number }) {
  return (
    <div className="pl-stepbars" role="img" aria-label={`Step ${step} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} data-state={i + 1 < step ? "done" : i + 1 === step ? "on" : undefined} />
      ))}
      <span aria-hidden="true">{step} of {total}</span>
    </div>
  );
}
