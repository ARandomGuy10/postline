import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fmtLength } from "@postline/shared";
import { Button, CopyField, Drawer, FoldRow, Icon, IconButton, Menu, SkLines, TagInput, TextField, toast, type MenuItem } from "../ui";
import { api, type LibraryItem, type LibraryItemDetail } from "../../lib/api";
import { fmtDay } from "../../lib/format";
import { useOverlayParam } from "../../lib/project";
import "./Library.css";

type Patch = Parameters<typeof api.updateLibraryItem>[1];

const STATUS_ICON = { approved: "check", never: "minus", review: "eye" } as const;

/** "4K", "1080p" or "3024 x 4032" for a photo. */
function resolution(i: Pick<LibraryItem, "kind" | "width" | "height">): string | null {
  if (!i.width || !i.height) return null;
  if (i.kind === "photo") return `${i.width} x ${i.height}`;
  const short = Math.min(i.width, i.height);
  return short >= 2000 ? "4K" : `${short}p`;
}

/** One photo or clip: what it shows, whether recipes may use it, what is said in it and where the file is. */
export function LibraryDrawer({ id, onClose, onChanged }: { id: string | null; onClose: () => void; onChanged: () => void }) {
  const qc = useQueryClient();
  const [, openPost] = useOverlayParam("post");
  const [, openClip] = useOverlayParam("clip");
  const [editing, setEditing] = useState(false);
  const q = useQuery({ queryKey: ["library-item", id], queryFn: () => api.libraryItem(id!), enabled: !!id });
  const item = q.data?.item;
  const update = useMutation({
    mutationFn: (v: { patch: Patch; done?: string; undo?: Patch }) => api.updateLibraryItem(id!, v.patch),
    onMutate: (v) => {
      // Optimistic: the drawer shows the new status at once.
      qc.setQueryData<{ item: LibraryItemDetail }>(["library-item", id], (old) => (old ? { item: { ...old.item, ...v.patch } as LibraryItemDetail } : old));
    },
    onSuccess: (d, v) => {
      qc.setQueryData(["library-item", id], d);
      if (v.done) toast(v.done, v.undo ? { action: { label: "Undo", onClick: () => update.mutate({ patch: v.undo! }) } } : undefined);
    },
    onError: (e) => { toast(e.message, { error: true }); void q.refetch(); },
    onSettled: onChanged,
  });
  const remove = useMutation({
    mutationFn: () => api.deleteLibraryItem(id!),
    onSuccess: () => { toast("Taken out of the library. The file stays on your computer"); onClose(); },
    onError: (e) => toast(e.message, { error: true }),
    onSettled: onChanged,
  });
  const setStatus = (status: LibraryItem["status"]) =>
    item && update.mutate({ patch: { status }, done: status === "approved" ? "Approved for posts" : status === "never" ? "Recipes won't use it" : "Back in To look at", undo: { status: item.status } });

  const menu: MenuItem[] = item
    ? [
        { label: "Edit", icon: "edit", onSelect: () => setEditing(true) },
        ...(item.status !== "review" ? [{ label: "Back to To look at", icon: "eye" as const, onSelect: () => setStatus("review") }] : []),
        ...(item.status !== "never" ? [{ label: "Never use", icon: "minus" as const, onSelect: () => setStatus("never") }] : []),
        "separator",
        { label: "Take out of the library", icon: "trash", danger: true, onSelect: () => remove.mutate() },
      ]
    : [];

  const facts = item ? [item.taken_at ? fmtDay(item.taken_at) : null, resolution(item), item.kind === "photo" ? "Photo" : null, item.folder].filter(Boolean).join(", ") : "";
  return (
    <Drawer
      open={!!id}
      onClose={() => { setEditing(false); onClose(); }}
      title={item?.name ?? "Library item"}
      footer={
        item && !editing ? (
          <div className="pl-libd__foot">
            <Menu trigger={<IconButton icon="more" label="More for this item" />} items={menu} />
            {item.status !== "approved" && <Button variant="primary" icon="check" onClick={() => setStatus("approved")}>Approve for posts</Button>}
          </div>
        ) : undefined
      }
    >
      {!item ? (
        <SkLines n={6} h={18} />
      ) : editing ? (
        <EditForm item={item} onCancel={() => setEditing(false)} onSave={(patch) => { update.mutate({ patch, done: "Saved" }); setEditing(false); }} />
      ) : (
        <div className="pl-libd">
          <div className="pl-libd__media">
            {item.has_thumb ? <img src={api.libraryThumbUrl(item.id)} alt={item.description || item.name} /> : <Icon name={item.kind === "video" ? "film" : "image"} size={40} />}
            {item.kind === "video" && item.duration_s != null && <span className="pl-clip__len">{fmtLength(item.duration_s)}</span>}
          </div>
          {facts && <p className="pl-libd__meta">{facts}</p>}
          {item.description && <p className="pl-libd__desc">{item.description}</p>}
          {item.tags.length > 0 && <p className="pl-libd__tags">{item.tags.map((t) => <span key={t}>#{t}</span>)}</p>}
          <div className="pl-libd__rows">
            <p className={`pl-libd__row pl-libd__status--${item.status}`}>
              <Icon name={STATUS_ICON[item.status]} size={18} />
              <span>{item.status === "approved" ? "Approved for posts" : item.status === "never" ? "Never use: recipes skip it" : "To look at: recipes may use it"}</span>
            </p>
            {item.used_post_id && (
              <p className="pl-libd__row">
                <Icon name="film" size={18} />
                <span>Used in a post</span>
                <Button variant="ghost" size="sm" onClick={() => openPost(item.used_post_id)}>Open</Button>
              </p>
            )}
            {item.duplicate && (
              <p className="pl-libd__row">
                <Icon name="copy" size={18} />
                <span>Same file as {item.duplicate.name}</span>
                <Button variant="ghost" size="sm" onClick={() => openClip(item.duplicate!.id)}>Open</Button>
              </p>
            )}
          </div>
          {item.transcript && (
            <FoldRow label="What's said" value={item.moments.length ? `${item.moments.length} lines` : undefined}>
              {item.moments.length ? (
                <ol className="pl-libd__moments">
                  {item.moments.map((m, i) => <li key={i}><time>{fmtLength(m.at)}</time><span>{m.text}</span></li>)}
                </ol>
              ) : (
                <p>{item.transcript}</p>
              )}
            </FoldRow>
          )}
          <FoldRow label="File on your computer">
            <CopyField label="Path" value={item.file} copied="Path copied" />
          </FoldRow>
        </div>
      )}
    </Drawer>
  );
}

function EditForm({ item, onSave, onCancel }: { item: LibraryItemDetail; onSave: (p: Patch) => void; onCancel: () => void }) {
  const [name, setName] = useState(item.name);
  const [description, setDescription] = useState(item.description);
  const [tags, setTags] = useState(item.tags);
  const [folder, setFolder] = useState(item.folder ?? "");
  return (
    <div className="pl-libd__edit">
      <TextField label="Name" value={name} onChange={setName} max={120} autoFocus />
      <TextField label="Description" value={description} onChange={setDescription} max={600} multiline rows={4} />
      <TagInput label="Tags" value={tags} onChange={setTags} max={12} placeholder="Add a tag and press Enter" />
      <TextField label="Folder" value={folder} onChange={setFolder} max={60} placeholder="Like Travel or Talking head" />
      <div className="pl-libd__foot">
        <span />
        <Button onClick={onCancel}>Cancel</Button>
        <Button variant="primary" disabled={!name.trim()} onClick={() => onSave({ name: name.trim(), description: description.trim(), tags, folder: folder.trim() || null })}>Save</Button>
      </div>
    </div>
  );
}

