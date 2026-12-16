import { Icon } from "./ui";
import { useCapture } from "./capture/CaptureSheet";
import "./CaptureButton.css";

/**
 * The round "+" that catches an idea from anywhere: in the rail on laptops, in
 * the middle of the tab bar on phones. Opens the capture sheet (N does too).
 */
export function CaptureButton({ variant }: { variant: "rail" | "tab" | "side" }) {
  const open = useCapture();
  if (variant === "side") {
    return (
      <button type="button" className="pl-capture" data-variant="side" title="Catch an idea (N)" onClick={() => open()}>
        <Icon name="plus" size={18} />
        <span>Catch an idea</span>
        <kbd>N</kbd>
      </button>
    );
  }
  return (
    <button type="button" className="pl-capture" data-variant={variant} aria-label="Catch an idea" title="Catch an idea (N)" onClick={() => open()}>
      <Icon name="plus" size={variant === "tab" ? 22 : 20} />
    </button>
  );
}
