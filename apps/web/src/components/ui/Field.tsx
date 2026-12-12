import { useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import { IconButton } from "./Button";
import { Icon } from "./Icon";
import "./Field.css";

/** Plain label above a control, with an optional live character count. */
export function Field({ label, count, max, children, htmlFor }: { label: string; count?: number; max?: number; children: ReactNode; htmlFor?: string }) {
  return (
    <div className="pl-field">
      <label className="pl-field__label" htmlFor={htmlFor}>
        <span>{label}</span>
        {count !== undefined && (
          <span className="pl-field__count" data-over={max !== undefined && count > max}>
            {max !== undefined ? `${count} / ${max}` : count}
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange" | "value"> & { value: string; onChange: (v: string) => void };

export function TextInput({ value, onChange, className, ...rest }: TextInputProps) {
  return <input type="text" className={["pl-input", className].filter(Boolean).join(" ")} value={value} onChange={(e) => onChange(e.target.value)} {...rest} />;
}

type TextAreaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange" | "value"> & { value: string; onChange: (v: string) => void };

export function TextArea({ value, onChange, className, ...rest }: TextAreaProps) {
  return <textarea className={["pl-textarea", className].filter(Boolean).join(" ")} value={value} onChange={(e) => onChange(e.target.value)} {...rest} />;
}

/** Text field + label in one, for forms. */
export function TextField(p: { label: string; value: string; onChange: (v: string) => void; max?: number; multiline?: boolean; placeholder?: string; rows?: number; autoFocus?: boolean }) {
  const id = useId();
  return (
    <Field label={p.label} htmlFor={id} count={p.max !== undefined ? p.value.length : undefined} max={p.max}>
      {p.multiline ? (
        <TextArea id={id} value={p.value} onChange={p.onChange} placeholder={p.placeholder} rows={p.rows} autoFocus={p.autoFocus} />
      ) : (
        <TextInput id={id} value={p.value} onChange={p.onChange} placeholder={p.placeholder} />
      )}
    </Field>
  );
}

export function SearchBox({ value, onChange, label = "Search" }: { value: string; onChange: (v: string) => void; label?: string }) {
  return (
    <div className="pl-search">
      <Icon name="search" size={16} />
      <input type="search" className="pl-input" aria-label={label} placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} />
      {value && <IconButton icon="x" label="Clear search" onClick={() => onChange("")} />}
    </div>
  );
}

/** A small set of choices shown at once (radio group). */
export function Segmented<T extends string | number>({ value, options, onChange, label }: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="pl-seg" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          tabIndex={o.value === value ? 0 : -1}
          className="pl-seg__opt"
          onClick={() => onChange(o.value)}
          onKeyDown={(e) => {
            const i = options.findIndex((x) => x.value === value);
            const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
            if (d) {
              e.preventDefault();
              onChange(options[(i + d + options.length) % options.length]!.value);
            }
          }}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
