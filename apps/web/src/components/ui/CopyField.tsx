import { IconButton } from "./Button";
import { toast } from "./Toast";
import "./CopyField.css";

/** A read-only value (a token, a command) with a copy button. Wraps instead of scrolling, so nothing is hidden. */
export function CopyField({ label, value, copied = "Copied" }: { label: string; value: string; copied?: string }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      toast(copied);
    } catch {
      toast("Couldn't reach the clipboard", { error: true });
    }
  };
  return (
    <div className="pl-copy">
      <span className="pl-copy__label">{label}</span>
      <div className="pl-copy__box">
        <output className="pl-copy__value" aria-label={label}>{value}</output>
        <IconButton icon="copy" label={`Copy ${label.toLowerCase()}`} onClick={() => void copy()} />
      </div>
    </div>
  );
}
