import { Kbd, Sheet } from "../components/ui";
import { useOverlayParam } from "../lib/project";

const KEYS: [string, string][] = [
  ["A", "Approve"], ["E", "Edit"], ["R", "Request changes"], ["X", "Reject"], ["J", "Next post"], ["K", "Previous post"],
  ["Esc", "Leave review or close"], ["N", "Catch an idea"], ["/", "Ask Claude"], ["F", "Search posts"], ["G", "Go to Home"], ["?", "Show this list"],
];

export function ShortcutsSheet() {
  const [open, setOpen] = useOverlayParam("keys");
  return (
    <Sheet open={open === "1"} onClose={() => setOpen(null)} title="Keyboard shortcuts">
      <div style={{ display: "grid", gap: "var(--space-2)" }}>
        {KEYS.map(([k, label]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", color: "var(--text-sub)" }}>
            <span>{label}</span>
            <Kbd>{k}</Kbd>
          </div>
        ))}
      </div>
    </Sheet>
  );
}
