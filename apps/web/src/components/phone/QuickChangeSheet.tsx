import { useState } from "react";
import { Button, Chip, IconButton, Sheet, TextField, TextInput } from "../ui";
import type { Post } from "../../lib/api";
import { useHoldToTalk } from "../../lib/capture";
import "./phone.css";

/** One-tap asks; each adds a line to the note Claude gets with the post. */
const ASKS = ["Shorter", "Stronger hook", "No emoji", "Less salesy", "Plainer words"] as const;

export interface QuickChange {
  /** Set when the text was edited here. */
  hook?: string;
  body?: string;
  /** Set when Claude should rewrite it: the picked asks plus anything typed or said. */
  note?: string;
}

/**
 * Change this post, on a phone: fix the words yourself, or tap what's wrong (Shorter, Stronger
 * hook...) and add a line, typed or said, for Claude to rewrite it on the next run. Reject sits
 * here too, so the thumb bar keeps three buttons.
 */
export function QuickChangeSheet({ post, onClose, onSave, onReject, onFullEdit }: { post: Post | null; onClose: () => void; onSave: (c: QuickChange) => void; onReject: () => void; onFullEdit: () => void }) {
  if (!post) return null;
  return <Form key={post.id} post={post} onClose={onClose} onSave={onSave} onReject={onReject} onFullEdit={onFullEdit} />;
}

function Form({ post, onClose, onSave, onReject, onFullEdit }: { post: Post; onClose: () => void; onSave: (c: QuickChange) => void; onReject: () => void; onFullEdit: () => void }) {
  const [hook, setHook] = useState(post.hook);
  const [body, setBody] = useState(post.body);
  const [asks, setAsks] = useState<string[]>([]);
  const [say, setSay] = useState("");
  const talk = useHoldToTalk((w) => setSay((t) => (t.trim() ? `${t.trimEnd()} ${w}` : w)));
  const edited = hook !== post.hook || body !== post.body;
  const note = [...asks, say.trim()].filter(Boolean).join(". ");
  const toggle = (a: string) => setAsks((x) => (x.includes(a) ? x.filter((y) => y !== a) : [...x, a]));
  const save = () => {
    talk.stop();
    onSave({ ...(edited ? { hook: hook.trim(), body: body.trim() } : {}), ...(note ? { note } : {}) });
  };
  const label = edited && note ? "Save and send to Claude" : note ? "Send to Claude" : "Save";

  return (
    <Sheet
      open
      onClose={onClose}
      title="Change this post"
      footer={<><Button variant="ghost" icon="x" onClick={onReject}>Reject post</Button><Button variant="primary" disabled={!edited && !note} onClick={save}>{label}</Button></>}
    >
      <div className="pl-qc">
        <TextField label="Hook" value={hook} onChange={setHook} />
        <TextField label="Text" multiline rows={4} value={body} onChange={setBody} />
        <div className="pl-qc__asks" role="group" aria-label="Ask Claude to make it">
          {ASKS.map((a) => <Chip key={a} pressed={asks.includes(a)} onClick={() => toggle(a)}>{a}</Chip>)}
        </div>
        <div className="pl-qc__say">
          <TextInput
            aria-label="Tell Claude what to change"
            placeholder="Or tell Claude what to change"
            value={talk.live ? `${say}${say ? " " : ""}${talk.live}` : say}
            readOnly={talk.listening}
            onChange={setSay}
            maxLength={1000}
          />
          {talk.supported && (
            <IconButton
              icon="mic"
              label={talk.listening ? "Listening, let go to stop" : "Hold to talk"}
              data-listening={talk.listening || undefined}
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); talk.start(); }}
              onPointerUp={talk.stop}
              onPointerCancel={talk.stop}
              onContextMenu={(e) => e.preventDefault()}
            />
          )}
        </div>
        {talk.error && <p className="pl-qc__hint" role="status">{talk.error}</p>}
        {note && <p className="pl-qc__hint">Claude rewrites it on the next run, then it comes back to Review.</p>}
        <Button variant="ghost" size="sm" icon="external" className="pl-qc__full" onClick={onFullEdit}>Media, alt text and account</Button>
      </div>
    </Sheet>
  );
}
