import type { ReactNode } from "react";
import { Icon } from "./ui";
import "./ResultRow.css";

/** One posted post on Results: its hook, how it did, and when. Opens the post. */
export function ResultRow({ lead, title, numbers, meta, onOpen }: { lead?: ReactNode; title: string; numbers: string; meta: string; onOpen: () => void }) {
  return (
    <button type="button" className="pl-rrow" onClick={onOpen}>
      {lead}
      <span className="pl-rrow__title">{title}</span>
      <span className="pl-rrow__nums">{numbers}<small>{meta}</small></span>
      <Icon name="chevron-right" size={16} />
    </button>
  );
}
