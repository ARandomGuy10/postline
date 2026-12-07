import type { ReactNode } from "react";
import "./EmptyHero.css";

/**
 * A screen with nothing in it yet: a faint ghost of what will be there, with one message and one action on top.
 * `ghost` is the faded preview; it is hidden from screen readers.
 */
export function EmptyHero({ title, children, action, ghost }: { title: string; children?: ReactNode; action?: ReactNode; ghost: ReactNode }) {
  return (
    <div className="pl-ehero">
      <div className="pl-ehero__ghost" aria-hidden="true">{ghost}</div>
      <div className="pl-ehero__card">
        <h2>{title}</h2>
        {children && <p>{children}</p>}
        {action}
      </div>
    </div>
  );
}

/** A faded block standing in for content in an empty-state preview. */
export function Ghost({ h = 16, w, round }: { h?: number | string; w?: number | string; round?: boolean }) {
  return <span className="pl-ghost" data-round={round || undefined} style={{ height: h, width: w ?? "100%" }} />;
}
