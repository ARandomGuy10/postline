import { fmtLength } from "@postline/shared";
import { Icon, Sk } from "../ui";
import { api, type LibraryItem } from "../../lib/api";
import "./Library.css";

/** One photo or clip in the library grid: its thumbnail, length and name. Opens the item. */
export function ClipTile({ item, onOpen }: { item: LibraryItem; onOpen: () => void }) {
  const len = item.kind === "video" ? fmtLength(item.duration_s) : null;
  return (
    <li className="pl-clip">
      <button type="button" className="pl-clip__btn" onClick={onOpen} aria-label={`${item.name}${len ? `, ${len}` : ""}${item.status !== "review" ? `, ${item.status === "approved" ? "approved" : "never use"}` : ""}`}>
        <span className="pl-clip__frame" data-never={item.status === "never" || undefined}>
          {item.has_thumb ? <img src={api.libraryThumbUrl(item.id)} alt="" loading="lazy" decoding="async" /> : <Icon name={item.kind === "video" ? "film" : "image"} size={28} />}
          {len && <span className="pl-clip__len">{len}</span>}
          {item.status === "approved" && <span className="pl-clip__ok" aria-hidden="true"><Icon name="check" size={14} /></span>}
        </span>
        <span className="pl-clip__name">{item.name}</span>
      </button>
    </li>
  );
}

/** Placeholder tiles while the library loads. */
export function ClipGridSkeleton({ n = 12 }: { n?: number }) {
  return (
    <ul className="pl-clips" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <li key={i} className="pl-clip pl-clip--sk"><Sk h="auto" r={10} style={{ aspectRatio: "3 / 4" }} /><Sk h={14} w="70%" /></li>
      ))}
    </ul>
  );
}
