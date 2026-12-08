import { useState } from "react";
import { Icon } from "./Icon";
import "./TagInput.css";

/** A short list of words or sites, typed one at a time (Enter or comma adds, Backspace on empty removes the last). */
export function TagInput({ value, onChange, label, placeholder, max = 30, invalid }: { value: string[]; onChange: (v: string[]) => void; label: string; placeholder?: string; max?: number; invalid?: boolean }) {
  const [text, setText] = useState("");
  const add = () => {
    const v = text.trim().replace(/,$/, "");
    if (v && !value.includes(v) && value.length < max) onChange([...value, v]);
    setText("");
  };
  return (
    <div className="pl-tags" data-invalid={invalid || undefined}>
      {value.map((v, i) => (
        <span key={v} className="pl-tags__tag">
          {v}
          <button type="button" aria-label={`Remove ${v}`} onClick={() => onChange(value.filter((_, j) => j !== i))}><Icon name="x" size={12} /></button>
        </span>
      ))}
      <input
        className="pl-tags__input"
        aria-label={label}
        placeholder={value.length < max ? placeholder : undefined}
        value={text}
        onChange={(e) => (e.target.value.endsWith(",") ? (setText(e.target.value), queueMicrotask(add)) : setText(e.target.value))}
        onKeyDown={(e) => {
          if (e.key === "Enter") { e.preventDefault(); add(); }
          else if (e.key === "Backspace" && !text && value.length) onChange(value.slice(0, -1));
        }}
        onBlur={add}
      />
    </div>
  );
}
