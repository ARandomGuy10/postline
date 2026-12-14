import { useState } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, Chip, EmptyState, FoldRow, Icon, IconButton, Menu, Pager, SearchBox, SkLines, TextArea, TextInput, toast, type MenuItem, type PageSize } from "../ui";
import { api, type Note, type NoteStatus, type Project } from "../../lib/api";
import { fmtAgo } from "../../lib/format";
import { fmtLength, viewsVsUsual, type Enrichment } from "@postline/shared";
import { useOverlayParam } from "../../lib/project";
import "./NotesPanel.css";

const FILTERS: { id: NoteStatus; label: string }[] = [
  { id: "new", label: "New" },
  { id: "used", label: "Used" },
  { id: "archived", label: "Archived" },
  { id: "all", label: "All" },
];

/**
 * Ideas (notes in the API): the owner's raw material. One line about something they did,
 * saw or think, and the next run's "From your notes" step turns it into a post
 * in their words, instead of something any AI could have written.
 */
export function NotesPanel({ project, onEditPipeline }: { project: Project; onEditPipeline: () => void }) {
  const qc = useQueryClient();
  const [status, setStatus] = useState<NoteStatus>("new");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<PageSize>(10);
  const key = ["notes", project.slug, status, q, page, pageSize];
  const notes = useQuery({ queryKey: key, queryFn: () => api.notes({ project: project.slug, status, q: q.trim() || undefined, page, pageSize }), placeholderData: keepPreviousData });
  const refresh = () => void qc.invalidateQueries({ queryKey: ["notes", project.slug] });
  const update = useMutation({
    mutationFn: (v: { id: string; patch: Parameters<typeof api.updateNote>[1]; done?: string; undo?: Parameters<typeof api.updateNote>[1] }) => api.updateNote(v.id, v.patch),
    onSuccess: (_d, v) => v.done && toast(v.done, v.undo ? { action: { label: "Undo", onClick: () => update.mutate({ id: v.id, patch: v.undo! }) } } : undefined),
    onError: (e) => toast(e.message, { error: true }),
    onSettled: refresh,
  });
  const remove = useMutation({ mutationFn: api.deleteNote, onSuccess: () => toast("Note deleted"), onError: (e) => toast(e.message, { error: true }), onSettled: refresh });
  const hasStep = project.pipelines.some((p) => p.steps.some((s) => s.type === "notes" && s.on));
  const pick = (s: NoteStatus) => { setStatus(s); setPage(1); };

  return (
    <div className="pl-nb">
      <Composer project={project} onSaved={() => { if (status !== "new" && status !== "all") pick("new"); refresh(); }} />
      {!hasStep && (
        <p className="pl-nb__warn">
          <Icon name="alert" size={16} />
          <span>Runs won't use your notes until the pipeline has a From your notes step.</span>
          <Button onClick={onEditPipeline}>Open pipeline</Button>
        </p>
      )}
      <section className="pl-glasscard pl-nb__list" aria-labelledby="notes-h">
        <div className="pl-nb__head">
          <h2 id="notes-h">Your notes</h2>
          <div className="pl-nb__filters" role="group" aria-label="Show">
            {FILTERS.map((f) => <Chip key={f.id} pressed={status === f.id} onClick={() => pick(f.id)}>{f.label}</Chip>)}
          </div>
          <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} label="Search notes" />
        </div>
        {notes.isPending ? (
          <SkLines n={3} h={56} />
        ) : !notes.data?.notes.length ? (
          q ? <EmptyState title="Nothing matches">Try other words, or show all notes.</EmptyState>
            : status === "new" ? <EmptyState title="No new notes">Write one line above about something you did, saw or think this week. The next run builds a post on it.</EmptyState>
            : <EmptyState title="Nothing here yet">Notes move here once a draft uses them or you archive them.</EmptyState>
        ) : (
          <ul className="pl-nb__rows">
            {notes.data.notes.map((n) => (
              <NoteRow
                key={n.id}
                n={n}
                onEdit={(body) => update.mutate({ id: n.id, patch: { body }, done: "Note saved" })}
                onArchive={(archived) => update.mutate({ id: n.id, patch: { archived }, done: archived ? "Note archived. Runs won't use it" : "Note restored", undo: { archived: !archived } })}
                onReuse={() => update.mutate({ id: n.id, patch: { used: false }, done: "Back in New. The next run can use it again" })}
                onDelete={() => remove.mutate(n.id)}
              />
            ))}
          </ul>
        )}
        {(notes.data?.total ?? 0) > 10 && (
          <Pager page={page} pageSize={pageSize} total={notes.data!.total} onPage={setPage} onPageSize={(s) => { setPageSize(s); setPage(1); }} />
        )}
      </section>
    </div>
  );
}

function Composer({ project, onSaved }: { project: Project; onSaved: () => void }) {
  const [body, setBody] = useState("");
  const [url, setUrl] = useState("");
  const add = useMutation({
    mutationFn: api.addNote,
    onSuccess: () => { setBody(""); setUrl(""); toast("Note saved. The next run will build on it"); onSaved(); },
    onError: (e) => toast(e.message, { error: true }),
  });
  const save = () => body.trim() && !add.isPending && add.mutate({ project: project.slug, body: body.trim(), url: url.trim() || undefined });
  return (
    <section className="pl-glasscard pl-nb__composer" aria-labelledby="note-new-h">
      <h2 id="note-new-h">What happened this week?</h2>
      <TextArea
        aria-labelledby="note-new-h"
        value={body}
        onChange={setBody}
        rows={3}
        maxLength={2000}
        placeholder="Something you did, saw or think. Your words are kept, so write it like you'd say it"
        onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); save(); } }}
      />
      <div className="pl-nb__composer-foot">
        <FoldRow label="Add a link" value={url ? "1" : undefined}>
          <TextInput aria-label="Link" value={url} onChange={setUrl} placeholder="https://" inputMode="url" />
        </FoldRow>
        <Button variant="primary" icon="plus" disabled={!body.trim() || add.isPending} onClick={save}>Save note</Button>
      </div>
    </section>
  );
}

const SOURCE = { app: "in the app", share: "from the share sheet", shortcut: "from the iPhone Shortcut", agent: "from an agent" } as const;

function enrichmentOf(n: Note): Enrichment | null {
  try {
    return n.enrich_json ? (JSON.parse(n.enrich_json) as Enrichment) : null;
  } catch {
    return null;
  }
}
const linkTitle = (n: Note) => (n.enrich_status === "done" ? enrichmentOf(n)?.title : undefined);

/** What the runner read from a captured link: length, views against the account's usual, or that it's still waiting. */
function LinkFacts({ n }: { n: Note }) {
  const e = enrichmentOf(n);
  if (n.enrich_status === "queued" || n.enrich_status === "working") return <p className="pl-nb__facts">{n.enrich_status === "working" ? "Reading the link on your computer" : "Waiting for your computer to read the link"}</p>;
  if (n.enrich_status === "failed") return <p className="pl-nb__facts">Couldn't read the link{e?.error ? `: ${e.error}` : ""}</p>;
  if (!e) return null;
  const vs = viewsVsUsual(e);
  const facts = [e.author, fmtLength(e.lengthSeconds), e.views != null ? `${fmtCount(e.views)} views` : null].filter(Boolean);
  return (
    <p className="pl-nb__facts">
      {facts.join(", ")}
      {vs != null && <span className={vs >= 1.5 ? "pl-nb__vs pl-nb__vs--up" : "pl-nb__vs"} title={`${fmtCount(e.views!)} views against a usual ${fmtCount(e.usualViews!)} for this account`}>{`${vs}x usual`}</span>}
    </p>
  );
}

const fmtCount = (v: number) => new Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 1 }).format(v);

function NoteRow({ n, onEdit, onArchive, onReuse, onDelete }: { n: Note; onEdit: (body: string) => void; onArchive: (a: boolean) => void; onReuse: () => void; onDelete: () => void }) {
  const [, openPost] = useOverlayParam("post");
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(n.body);
  const items: MenuItem[] = [
    { label: "Edit", icon: "edit", onSelect: () => { setDraft(n.body); setEditing(true); } },
    ...(n.used_at && !n.archived_at ? [{ label: "Use again", icon: "repeat" as const, onSelect: onReuse }] : []),
    n.archived_at ? { label: "Restore", icon: "unarchive", onSelect: () => onArchive(false) } : { label: "Archive", icon: "archive", onSelect: () => onArchive(true) },
    "separator",
    { label: "Delete", icon: "trash", danger: true, onSelect: onDelete },
  ];
  return (
    <li className="pl-nb__row">
      {editing ? (
        <div className="pl-nb__edit">
          <TextArea aria-label="Note" value={draft} onChange={setDraft} rows={3} maxLength={2000} />
          <div className="pl-nb__edit-actions">
            <Button onClick={() => setEditing(false)}>Cancel</Button>
            <Button variant="primary" disabled={!draft.trim()} onClick={() => { onEdit(draft.trim()); setEditing(false); }}>Save</Button>
          </div>
        </div>
      ) : (
        <div className="pl-nb__main">
          {n.body && <p className="pl-nb__body">{n.body}</p>}
          {!!n.has_photo && <img className="pl-nb__photo" src={api.notePhotoUrl(n.id)} alt="Photo saved with this idea" loading="lazy" />}
          {n.url && (
            <a className="pl-nb__link" href={n.url} target="_blank" rel="noreferrer noopener">
              <Icon name="link" size={14} />
              <span>{linkTitle(n) ?? n.url.replace(/^https?:\/\//, "")}</span>
            </a>
          )}
          {n.url && <LinkFacts n={n} />}
          <p className="pl-nb__meta">
            <span>{fmtAgo(n.created_at)}{n.source && n.source !== "app" ? `, ${SOURCE[n.source]}` : ""}</span>
            {n.archived_at ? (
              <span>Archived</span>
            ) : n.used_at ? (
              n.used_post_id ? (
                <Button variant="ghost" size="sm" onClick={() => openPost(n.used_post_id)}>Used in a draft</Button>
              ) : (
                <span>Used</span>
              )
            ) : (
              <span className="pl-nb__new">New, waiting for the next run</span>
            )}
          </p>
        </div>
      )}
      {!editing && <Menu trigger={<IconButton icon="more" label="More for this note" />} items={items} />}
    </li>
  );
}
