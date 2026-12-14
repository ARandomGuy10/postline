import { useState } from "react";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, Chip, EmptyHero, EmptyState, FoldRow, Ghost, Icon, Pager, SearchBox, Sk, type PageSize } from "../components/ui";
import { ClipGridSkeleton, ClipTile } from "../components/library/ClipTile";
import { LibraryDrawer } from "../components/library/LibraryDrawer";
import { AddFolderSheet, LibraryFolders, MissingTools, scanState } from "../components/library/LibraryFolders";
import { api, type LibraryQuery } from "../lib/api";
import { plural } from "../lib/format";
import { useOverlayParam } from "../lib/project";
import "./Library.css";

type StatusFilter = NonNullable<LibraryQuery["status"]>;
const STATUS: { id: StatusFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "review", label: "To look at" },
  { id: "approved", label: "Approved" },
  { id: "never", label: "Never use" },
];

/**
 * Library: the owner's own photos and videos, catalogued by the runner on their computer
 * (description, tags, folder and a small picture; the files stay there). Recipes and agents search it.
 */
export function Library() {
  const qc = useQueryClient();
  const [clip, setClip] = useOverlayParam("clip");
  const [adding, setAdding] = useState(false);
  const [status, setStatus] = useState<StatusFilter>("all");
  const [folder, setFolder] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<PageSize>(25);
  const overview = useQuery({ queryKey: ["library-overview"], queryFn: api.libraryOverview, refetchInterval: (query) => (query.state.data?.roots.some((r) => r.scan_status === "working" || r.scan_status === "queued") ? 15_000 : false) });
  const list = useQuery({
    queryKey: ["library", status, folder, q, page, pageSize],
    queryFn: () => api.library({ status, folder: folder ?? undefined, q: q.trim() || undefined, page, pageSize }),
    placeholderData: keepPreviousData,
    enabled: !!overview.data?.counts.total,
  });
  const refresh = () => { void qc.invalidateQueries({ queryKey: ["library"] }); void qc.invalidateQueries({ queryKey: ["library-overview"] }); };
  const reset = () => setPage(1);

  const o = overview.data;
  if (!o) return <div className="pl-page pl-lib"><h1>Library</h1><Sk h={520} r={14} /></div>;

  const add = <AddFolderSheet open={adding} onClose={() => setAdding(false)} onAdded={refresh} />;
  if (!o.counts.total) {
    const root = o.roots[0];
    const state = root ? scanState(root, o.runner.online) : null;
    return (
      <div className="pl-page pl-lib">
        <h1>Library</h1>
        <MissingTools runner={o.runner} />
        <EmptyHero
          title={root ? "Your library is on its way" : "Catalogue your own footage"}
          ghost={<div className="pl-lib__ghost">{Array.from({ length: 12 }, (_, i) => <Ghost key={i} h={150} />)}</div>}
          action={root ? <Button onClick={() => setAdding(true)} icon="plus">Add another folder</Button> : <Button variant="primary" icon="folder" onClick={() => setAdding(true)}>Add a folder</Button>}
        >
          {root
            ? `${root.path}: ${state!.text}.`
            : "Pick a folder of photos and videos on your computer. The runner there names, describes and tags each one with your Claude plan, so recipes can find the right clip. Files never leave your computer."}
        </EmptyHero>
        {add}
      </div>
    );
  }

  const busy = o.roots.find((r) => r.scan_status !== "done");
  const busyState = busy ? scanState(busy, o.runner.online) : null;
  const items = list.data?.items;
  const counts = [o.counts.videos ? plural(o.counts.videos, "clip") : null, o.counts.photos ? plural(o.counts.photos, "photo") : null].filter(Boolean).join(", ");
  return (
    <div className="pl-page pl-lib">
      <header className="pl-lib__head">
        <h1>Library</h1>
        <span className="pl-lib__count">{counts}</span>
      </header>
      <MissingTools runner={o.runner} />
      {busyState && (
        <p className={`pl-lib__scan pl-lib__scan--${busyState.tone}`} role="status">
          <Icon name={busyState.tone === "failed" ? "alert" : busyState.tone === "working" ? "spinner" : "clock"} size={16} />
          <span>{busy!.path}: {busyState.text}</span>
        </p>
      )}
      <section className="pl-glasscard pl-lib__panel" aria-label="Your photos and clips">
        <div className="pl-lib__filters" role="group" aria-label="Show">
          {STATUS.map((s) => (
            <Chip key={s.id} pressed={status === s.id} onClick={() => { setStatus(s.id); reset(); }}>
              {s.label}{s.id === "review" && o.counts.review ? <span className="pl-lib__n">{o.counts.review.toLocaleString()}</span> : null}
            </Chip>
          ))}
          {o.folders.length > 0 && <span className="pl-lib__sep" aria-hidden="true" />}
          {o.folders.slice(0, 8).map((f) => (
            <Chip key={f.name} pressed={folder === f.name} onClick={() => { setFolder(folder === f.name ? null : f.name); reset(); }}>
              <Icon name="folder" size={14} /> {f.name}
            </Chip>
          ))}
        </div>
        <div className="pl-lib__search">
          <SearchBox value={q} onChange={(v) => { setQ(v); reset(); }} label="Search, like golden hour beach" />
          {q.trim() && list.data && <span className="pl-lib__matches">{plural(list.data.total, "match", "matches")}</span>}
        </div>
        {!items ? (
          <ClipGridSkeleton />
        ) : !items.length ? (
          <EmptyState title="Nothing matches">{q ? "Try fewer or other words, like a place, the light or the shot." : "Nothing here yet. Try All."}</EmptyState>
        ) : (
          <ul className="pl-clips">
            {items.map((i) => <ClipTile key={i.id} item={i} onOpen={() => setClip(i.id)} />)}
          </ul>
        )}
        {(list.data?.total ?? 0) > 10 && (
          <Pager page={page} pageSize={pageSize} total={list.data!.total} onPage={setPage} onPageSize={(s) => { setPageSize(s); reset(); }} />
        )}
        <FoldRow label="Folders on your computer" value={plural(o.roots.length, "folder")}>
          <LibraryFolders overview={o} onChanged={refresh} onAdd={() => setAdding(true)} />
        </FoldRow>
        <p className="pl-lib__foot"><Icon name="lock" size={14} /> Files stay on your computer. Postline keeps a description and a small picture.</p>
      </section>
      <LibraryDrawer id={clip} onClose={() => setClip(null)} onChanged={refresh} />
      {add}
    </div>
  );
}
