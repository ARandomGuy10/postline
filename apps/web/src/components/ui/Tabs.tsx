import { Icon, type IconName } from "./Icon";
import "./Tabs.css";

export interface Tab<T extends string> { id: T; label: string; icon?: IconName }

/**
 * A row of tabs that switches the panel below it. Arrow keys move between tabs (and select them).
 * The panel itself is rendered by the screen with `tabPanelProps(id)`, so the labels and panels stay linked.
 */
export function Tabs<T extends string>({ label, tabs, value, onChange }: { label: string; tabs: readonly Tab<T>[]; value: T; onChange: (id: T) => void }) {
  return (
    <div className="pl-tablist" role="tablist" aria-label={label}>
      {tabs.map((t) => (
        <button
          key={t.id}
          id={`tab-${t.id}`}
          type="button"
          role="tab"
          aria-selected={t.id === value}
          aria-controls={`panel-${t.id}`}
          tabIndex={t.id === value ? 0 : -1}
          className="pl-tablist__tab"
          onClick={() => onChange(t.id)}
          onKeyDown={(e) => {
            const i = tabs.findIndex((x) => x.id === value);
            const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
            if (!d) return;
            e.preventDefault();
            const next = tabs[(i + d + tabs.length) % tabs.length]!.id;
            onChange(next);
            document.getElementById(`tab-${next}`)?.focus();
          }}
        >
          {t.icon && <Icon name={t.icon} size={16} />}
          {t.label}
        </button>
      ))}
    </div>
  );
}

export const tabPanelProps = (id: string) => ({ id: `panel-${id}`, role: "tabpanel", "aria-labelledby": `tab-${id}`, tabIndex: -1 }) as const;
