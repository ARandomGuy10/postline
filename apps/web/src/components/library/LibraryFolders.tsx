import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button, CopyField, Icon, IconButton, Menu, Sheet, TextField, toast } from "../ui";
import { api, type LibraryOverview, type LibraryRoot } from "../../lib/api";
import { fmtAgo, plural } from "../../lib/format";
import "./Library.css";

const ago = (iso: string) => (fmtAgo(iso) === "Now" ? "just now" : fmtAgo(iso));

/** What a folder's scan is doing, in words. */
export function scanState(r: LibraryRoot, runnerOnline: boolean): { text: string; tone: "failed" | "working" | "idle" } {
  if (r.scan_status === "failed") return { text: r.scan_error ?? "The scan stopped", tone: "failed" };
  if (r.scan_status === "working") return { text: r.files_left ? `Describing on your computer, ${r.files_left.toLocaleString()} to go` : "Scanning on your computer", tone: "working" };
  if (r.scan_status === "queued") {
    if (!runnerOnline) return { text: "Waiting for your computer: start the runner to scan", tone: "idle" };
    return { text: r.files_left ? `${r.files_left.toLocaleString()} to go, continuing shortly` : "Scan starts shortly", tone: "working" };
  }
  return { text: `${plural(r.items, "item")}${r.scanned_at ? `, scanned ${ago(r.scanned_at)}` : ""}`, tone: "idle" };
}

/** The folders on the owner's computer that the runner catalogues, with their scan state. */
export function LibraryFolders({ overview, onChanged, onAdd }: { overview: LibraryOverview; onChanged: () => void; onAdd: () => void }) {
  const scan = useMutation({ mutationFn: api.scanLibraryRoot, onSuccess: () => toast("Scan queued. Your computer picks it up within a minute"), onError: (e) => toast(e.message, { error: true }), onSettled: onChanged });
  const remove = useMutation({ mutationFn: api.removeLibraryRoot, onSuccess: () => toast("Folder removed from the library. Its files stay on your computer"), onError: (e) => toast(e.message, { error: true }), onSettled: onChanged });
  return (
    <div className="pl-roots-wrap">
      <ul className="pl-roots">
        {overview.roots.map((r) => {
          const s = scanState(r, overview.runner.online);
          return (
            <li key={r.id} className="pl-root">
              <div className="pl-root__main">
                <span className="pl-root__path">{r.path}</span>
                <span className={`pl-root__state pl-root__state--${s.tone}`}>{s.text}</span>
              </div>
              <Menu
                trigger={<IconButton icon="more" label={`More for ${r.path}`} />}
                items={[
                  { label: "Scan again", icon: "rescore", hint: "Only new files", onSelect: () => scan.mutate(r.id) },
                  "separator",
                  { label: `Remove folder and its ${plural(r.items, "item")}`, icon: "trash", danger: true, onSelect: () => remove.mutate(r.id) },
                ]}
              />
            </li>
          );
        })}
      </ul>
      <Button icon="plus" onClick={onAdd}>Add a folder</Button>
    </div>
  );
}

/** Asks for a folder's path on the owner's computer. The runner there scans it; nothing is uploaded. */
export function AddFolderSheet({ open, onClose, onAdded }: { open: boolean; onClose: () => void; onAdded: () => void }) {
  const [path, setPath] = useState("");
  const add = useMutation({
    mutationFn: () => api.addLibraryRoot(path.trim()),
    onSuccess: () => { toast("Folder added. Your computer starts scanning within a minute"); setPath(""); onAdded(); onClose(); },
    onError: (e) => toast(e.message, { error: true }),
  });
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Add a folder"
      footer={<Button variant="primary" disabled={!path.trim() || add.isPending} onClick={() => add.mutate()}>Add and scan</Button>}
    >
      <div className="pl-addroot">
        <TextField label="Folder on your computer" value={path} onChange={setPath} max={500} placeholder="~/Movies/Footage" autoFocus />
        <p className="pl-addroot__hint">
          The runner on your computer looks at each photo and video in it, and Claude on your plan writes a name, a description and tags. Postline keeps only that and a small picture. The files never leave your computer. The runner needs ffmpeg: <code>npm run runner:setup</code> installs it.
        </p>
      </div>
    </Sheet>
  );
}

/** Says the runner's computer lacks ffmpeg (which the Library needs) and gives the one command that installs it. */
export function MissingTools({ runner }: { runner: LibraryOverview["runner"] }) {
  if (runner.tools?.ffmpeg !== false) return null;
  return (
    <div className="pl-libtools" role="status">
      <p><Icon name="alert" size={16} /> Your computer needs ffmpeg before it can scan. In the Postline folder there, run this, then restart the runner:</p>
      <CopyField label="Command" value={runner.setup} copied="Command copied" />
    </div>
  );
}
