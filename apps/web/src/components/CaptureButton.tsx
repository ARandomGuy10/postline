import { useNavigate } from "react-router";
import { Icon } from "./ui";
import { useProject } from "../lib/project";
import "./CaptureButton.css";

/**
 * The round "+" that catches an idea from anywhere: in the rail on laptops, in the middle of the tab bar on phones.
 * Quick capture (typing, talking, a link or a photo) plugs in here; until then it opens Ideas.
 */
export function CaptureButton({ variant }: { variant: "rail" | "tab" }) {
  const { slug } = useProject();
  const nav = useNavigate();
  const open = () => nav(`/p/${slug}/ideas`);
  return (
    <button type="button" className="pl-capture" data-variant={variant} aria-label="Catch an idea" title="Catch an idea" onClick={open}>
      <Icon name="plus" size={variant === "tab" ? 22 : 20} />
    </button>
  );
}
