import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button, Chip, Icon, IconButton, Sheet, TextArea, TextInput, toast } from "../ui";
import { api, type CaptureInput } from "../../lib/api";
import { useProject } from "../../lib/project";
import { useShortcuts } from "../../lib/shortcuts";
import { shrinkPhoto, useHoldToTalk } from "../../lib/capture";
import "./CaptureSheet.css";

/** Opens the capture sheet from anywhere: the capture button, N, or a link with ?capture=1. */
export function useCapture() {
  const [, setParams] = useSearchParams();
  return (prefill: { text?: string; url?: string } = {}) =>
    setParams((p) => {
      const n = new URLSearchParams(p);
      n.set("capture", "1");
      if (prefill.text) n.set("ctext", prefill.text);
      if (prefill.url) n.set("curl", prefill.url);
      return n;
    });
}

/**
 * Quick capture: one idea in a few seconds, from any screen. Type it, hold to
 * talk (the browser turns speech into words; no audio is kept), paste a link or
 * add a photo. It lands in Ideas, and the next run can build on it. Mount once
 * (Shell's Overlays); N opens it.
 */
export function CaptureSheet() {
  const [params, setParams] = useSearchParams();
  const open = params.get("capture") === "1";
  const open$ = useCapture();
  useShortcuts({ n: () => open$() }, !open);
  const close = () =>
    setParams((p) => {
      const n = new URLSearchParams(p);
      for (const k of ["capture", "ctext", "curl"]) n.delete(k);
      return n;
    });
  return open ? <CaptureForm key={params.get("ctext") ?? ""} initialText={params.get("ctext") ?? ""} initialUrl={params.get("curl") ?? ""} onClose={close} /> : null;
}

function CaptureForm({ initialText, initialUrl, onClose }: { initialText: string; initialUrl: string; onClose: () => void }) {
  const qc = useQueryClient();
  const { project, projects } = useProject();
  const [projectSlug, setProjectSlug] = useState(project?.slug ?? projects[0]?.slug ?? "");
  const [text, setText] = useState(initialText);
  const [url, setUrl] = useState(initialUrl);
  const [showLink, setShowLink] = useState(!!initialUrl);
  const [photo, setPhoto] = useState<string | null>(null);
  const [spoke, setSpoke] = useState(false);
  const [busyPhoto, setBusyPhoto] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  useEffect(() => { if (!projectSlug && projects[0]) setProjectSlug(project?.slug ?? projects[0].slug); }, [projects, project, projectSlug]);

  const talk = useHoldToTalk((words) => {
    setSpoke(true);
    setText((t) => (t.trim() ? `${t.trimEnd()} ${words}` : words));
  });

  const save = useMutation({
    mutationFn: (b: CaptureInput) => api.capture(b),
    onSuccess: (r) => {
      void qc.invalidateQueries({ queryKey: ["notes"] });
      onClose();
      toast(projects.length > 1 ? `Saved to Ideas in ${r.project.name}` : "Saved to Ideas", {
        undo: () => void api.deleteNote(r.note.id).then(() => qc.invalidateQueries({ queryKey: ["notes"] })),
      });
    },
    onError: (e) => toast(e.message, { error: true }),
  });

  const ready = !!(text.trim() || url.trim() || photo) && !save.isPending && !busyPhoto;
  const submit = () => {
    if (!ready) return;
    talk.stop();
    const kind = photo ? "photo" : spoke ? "voice" : url.trim() && !text.trim() ? "link" : "text";
    save.mutate({ project: projectSlug || undefined, text: text.trim() || undefined, url: url.trim() || undefined, photo: photo ?? undefined, kind, source: "app" });
  };

  const pickPhoto = async (file: File | undefined) => {
    if (!file) return;
    setBusyPhoto(true);
    try {
      setPhoto(await shrinkPhoto(file));
    } catch (e) {
      toast(e instanceof Error ? e.message : "Couldn't read that photo", { error: true });
    } finally {
      setBusyPhoto(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const holdKeys = (e: React.KeyboardEvent, down: boolean) => {
    if (e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    if (down && !e.repeat) talk.start();
    if (!down) talk.stop();
  };

  return (
    <Sheet
      open
      onClose={onClose}
      title="Catch an idea"
      footer={
        <Button variant="primary" icon="check" kbd="⌘↵" className="pl-cap__save" disabled={!ready} onClick={submit}>
          {save.isPending ? "Saving" : "Save idea"}
        </Button>
      }
    >
      <div className="pl-cap" onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); submit(); } }}>
        {projects.length > 1 && (
          <div className="pl-cap__projects" role="group" aria-label="Project">
            {projects.map((p) => <Chip key={p.id} pressed={p.slug === projectSlug} onClick={() => setProjectSlug(p.slug)}>{p.name}</Chip>)}
          </div>
        )}
        <TextArea
          autoFocus
          className="pl-cap__text"
          aria-label="Your idea"
          value={talk.live ? `${text}${text ? " " : ""}${talk.live}` : text}
          onChange={setText}
          readOnly={talk.listening}
          rows={4}
          maxLength={2000}
          placeholder="What's the idea? A hook, something that happened, a reel to copy"
        />
        {showLink && (
          <div className="pl-cap__link">
            <Icon name="link" size={16} />
            <TextInput aria-label="Link" value={url} onChange={setUrl} placeholder="Paste a link to a reel, video or post" inputMode="url" autoFocus={!initialUrl} />
          </div>
        )}
        {photo && (
          <figure className="pl-cap__photo">
            <img src={photo} alt="The photo you picked" />
            <IconButton icon="x" label="Remove photo" onClick={() => setPhoto(null)} />
          </figure>
        )}
        <div className="pl-cap__tools">
          {talk.supported && (
            <Button
              icon="mic"
              className="pl-cap__talk"
              data-listening={talk.listening || undefined}
              aria-pressed={talk.listening}
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); talk.start(); }}
              onPointerUp={talk.stop}
              onPointerCancel={talk.stop}
              onContextMenu={(e) => e.preventDefault()}
              onKeyDown={(e) => holdKeys(e, true)}
              onKeyUp={(e) => holdKeys(e, false)}
            >
              {talk.listening ? "Listening, let go to stop" : "Hold to talk"}
            </Button>
          )}
          {!showLink && <Button icon="link" onClick={() => setShowLink(true)}>Link</Button>}
          {!photo && <Button icon="camera" disabled={busyPhoto} onClick={() => fileRef.current?.click()}>{busyPhoto ? "Shrinking" : "Photo"}</Button>}
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => void pickPhoto(e.target.files?.[0])} />
        </div>
        {talk.error && <p className="pl-cap__hint" role="status">{talk.error}</p>}
        {url.trim() && <p className="pl-cap__hint">Postline reads the link later on your computer: what's said in it, how long it is and its views against the account's usual.</p>}
      </div>
    </Sheet>
  );
}
