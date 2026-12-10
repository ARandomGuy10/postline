import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { APP_NAME, type Stage } from "@postline/shared";
import { Button } from "./Button";
import { Icon, type IconName } from "./Icon";
import { Select } from "./Select";
import "./Misc.css";

export function Sk({ w = "100%", h = 14, r, style }: { w?: number | string; h?: number | string; r?: number; style?: CSSProperties }) {
  return <span className="pl-sk" aria-hidden="true" style={{ width: w, height: h, borderRadius: r, ...style }} />;
}

export function SkLines({ n = 3, h = 14 }: { n?: number; h?: number }) {
  return (
    <div className="pl-sk-lines" aria-busy="true" aria-label="Loading">
      {Array.from({ length: n }, (_, i) => <Sk key={i} h={h} w={i === n - 1 ? "60%" : "100%"} />)}
    </div>
  );
}

export function EmptyState({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="pl-empty">
      <h3>{title}</h3>
      {children && <p>{children}</p>}
      {action}
    </div>
  );
}

export const PAGE_SIZES = [10, 25, 50] as const;
export type PageSize = (typeof PAGE_SIZES)[number];

export function Pager({ page, pageSize, total, onPage, onPageSize }: { page: number; pageSize: PageSize; total: number; onPage: (p: number) => void; onPageSize: (s: PageSize) => void }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const from = total ? (page - 1) * pageSize + 1 : 0;
  const to = Math.min(total, page * pageSize);
  return (
    <div className="pl-pager">
      <span className="pl-pager__info">{from}-{to} of {total}</span>
      <Select size="sm" label="Rows per page" value={pageSize} onChange={onPageSize} options={PAGE_SIZES.map((s) => ({ value: s, label: String(s) }))} />
      <Button size="sm" variant="ghost" icon="chevron-left" aria-label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} />
      <Button size="sm" variant="ghost" icon="chevron-right" aria-label="Next page" disabled={page >= pages} onClick={() => onPage(page + 1)} />
    </div>
  );
}

/** A row that opens to show detail only when asked for. */
export function FoldRow({ label, value, children, defaultOpen = false, onClick }: { label: string; value?: ReactNode; children?: ReactNode; defaultOpen?: boolean; onClick?: () => void }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const expandable = !!children;
  return (
    <div>
      <button
        type="button"
        className="pl-fold"
        aria-expanded={expandable ? open : undefined}
        aria-controls={expandable ? id : undefined}
        onClick={() => (expandable ? setOpen(!open) : onClick?.())}
      >
        <span>{label}</span>
        <span className="pl-fold__value">{value}</span>
        <Icon name="chevron-right" size={16} />
      </button>
      {expandable && open && <div id={id} className="pl-fold__panel">{children}</div>}
    </div>
  );
}

export function ProgressBar({ value, tone = "text", label }: { value: number; tone?: "text" | "positive" | "caution" | "negative"; label: string }) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <div className="pl-progress" role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} style={{ "--tone": `var(--${tone})` } as CSSProperties}>
      <i style={{ width: `${pct}%` }} />
    </div>
  );
}

/** One limited resource: what it is, how much is used of how much, and a bar that turns caution near the end and negative at it. */
export function UsageMeter({ label, used, limit, format = (n) => n.toLocaleString(), hint }: { label: string; used: number; limit: number; format?: (n: number) => string; hint?: string }) {
  const share = limit > 0 ? used / limit : 1;
  const tone = share >= 1 ? "negative" : share >= 0.8 ? "caution" : "text";
  return (
    <div className="pl-usage" title={hint}>
      <div className="pl-usage__head">
        <span className="pl-usage__label">{label}</span>
        <span className="pl-usage__value" data-tone={tone}>{format(used)} <small>of {format(limit)}</small></span>
      </div>
      <ProgressBar value={share} tone={tone} label={`${label}: ${Math.round(share * 100)}% used`} />
    </div>
  );
}

/** Project accent token. Accents are only ever used for the dot and chips. */
export const accentVar = (accent: string) => `var(--project-${accent.replace(/\D/g, "") || "1"})`;

export function ProjectDot({ accent }: { accent: string }) {
  return <span className="pl-dot" style={{ "--dot": accentVar(accent) } as CSSProperties} aria-hidden="true" />;
}

export function Chip({ pressed, onClick, children }: { pressed?: boolean; onClick: () => void; children: ReactNode }) {
  return <button type="button" className="pl-chip" aria-pressed={pressed} onClick={onClick}>{children}</button>;
}

const STAGE_LOOK: Record<Stage, { label: string; icon: IconName; tone: string }> = {
  research: { label: "Idea", icon: "studio", tone: "text-sub" },
  draft: { label: "Draft", icon: "edit", tone: "text-sub" },
  scored: { label: "Scored", icon: "list", tone: "text-sub" },
  review: { label: "Needs review", icon: "inbox", tone: "text" },
  approved: { label: "Waiting for a slot", icon: "check", tone: "text" },
  scheduled: { label: "In your scheduler", icon: "calendar", tone: "positive" },
  posted: { label: "Posted", icon: "external", tone: "positive" },
  archived: { label: "Rejected", icon: "x", tone: "text-faint" },
};

/** Status as icon + coloured text. Never a bordered pill. */
export function StageLabel({ stage }: { stage: Stage }) {
  const s = STAGE_LOOK[stage];
  return (
    <span className="pl-stage" style={{ "--tone": `var(--${s.tone})` } as CSSProperties}>
      <Icon name={s.icon} size={14} />
      {s.label}
    </span>
  );
}

export function BrandMark() {
  return <span className="pl-mark" aria-label={APP_NAME}>{APP_NAME.charAt(0)}</span>;
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <h3 className="pl-label">{children}</h3>;
}

/** Splits "Title (example, example)" into the title and its trailing note, so long list items read in two weights. */
function splitNote(item: string): [string, string | null] {
  const m = /^(.+?)\s*\((.+)\)$/.exec(item.trim());
  return m ? [m[1]!, m[2]!] : [item.trim(), null];
}

/** A short read-only list of written items (themes, banned claims), one per row, never run together into a paragraph. */
export function TextList({ items, label, icon }: { items: string[]; label: string; icon?: IconName }) {
  return (
    <ul className="pl-textlist" aria-label={label}>
      {items.map((item, i) => {
        const [title, note] = splitNote(item);
        return (
          <li key={`${i}-${item}`}>
            {icon && <Icon name={icon} size={14} />}
            <span>{title}{note && <small>{note}</small>}</span>
          </li>
        );
      })}
    </ul>
  );
}
