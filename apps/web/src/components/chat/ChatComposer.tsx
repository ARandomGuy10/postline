import { useEffect, useRef, useState } from "react";
import { Icon } from "../ui";
import { useHoldToTalk } from "../../lib/capture";

/**
 * Where the owner tells Claude what to do. Enter sends, Shift+Enter is a new
 * line. Hold the mic to talk (the browser turns speech into words; no audio is
 * kept): letting go sends what was said. It shows which project and screen
 * Claude will see.
 */
export function ChatComposer({ onSend, context, busy, autoFocus }: { onSend: (text: string) => void; context: string[]; busy?: boolean; autoFocus?: boolean }) {
  const [text, setText] = useState("");
  const sendOnEnd = useRef(false);
  const ref = useRef<HTMLTextAreaElement>(null);
  const talk = useHoldToTalk((words) => setText((t) => (t.trim() ? `${t.trimEnd()} ${words}` : words)));

  const send = (t = text) => {
    const v = t.trim();
    if (!v || busy) return;
    onSend(v);
    setText("");
  };
  // Let go of the mic: the last words arrive as recognition ends, then it sends.
  useEffect(() => {
    if (!talk.listening && sendOnEnd.current) {
      sendOnEnd.current = false;
      send();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [talk.listening]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [text, talk.live]);

  const empty = !text.trim();
  return (
    <div className="pl-chat__composer" data-listening={talk.listening || undefined}>
      <div className="pl-chat__field">
        <textarea
          ref={ref}
          className="pl-chat__input"
          rows={1}
          value={talk.listening && talk.live ? `${text}${text ? " " : ""}${talk.live}` : text}
          placeholder={talk.listening ? "Listening…" : "Tell Claude what to do"}
          aria-label="Tell Claude what to do"
          autoFocus={autoFocus}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send();
            }
          }}
        />
        {talk.supported && empty ? (
          <button
            type="button"
            className="pl-chat__mic"
            aria-label="Hold to talk"
            title="Hold to talk"
            aria-pressed={talk.listening}
            onPointerDown={(e) => { e.preventDefault(); sendOnEnd.current = false; talk.start(); }}
            onPointerUp={() => { sendOnEnd.current = true; talk.stop(); }}
            onPointerLeave={() => { if (talk.listening) { sendOnEnd.current = true; talk.stop(); } }}
            onContextMenu={(e) => e.preventDefault()}
          >
            <Icon name="mic" size={18} />
          </button>
        ) : (
          <button type="button" className="pl-chat__send" aria-label="Send" title="Send (Enter)" disabled={empty || busy} onClick={() => send()}>
            <Icon name="up" size={18} />
          </button>
        )}
      </div>
      <div className="pl-chat__ctx">
        {context.map((c) => <span key={c}>{c}</span>)}
        {talk.error && <span className="pl-chat__err" role="alert">{talk.error}</span>}
      </div>
    </div>
  );
}
