import { useState } from "react";
import { Icon } from "../ui";
import { useAsk } from "../../lib/chat";
import { useOverlayParam } from "../../lib/project";

/** "Ask Postline…" on Home: what you type goes to Claude, and the Claude panel opens to show it working. */
export function AskBar({ example = "fill Friday with a post about what shipped this week" }: { example?: string }) {
  const [text, setText] = useState("");
  const ask = useAsk();
  const [, openClaude] = useOverlayParam("claude");
  const send = () => {
    const v = text.trim();
    if (!v) return openClaude("1");
    ask.mutate(v);
    setText("");
    openClaude("1");
  };
  return (
    <form className="pl-askbar" onSubmit={(e) => { e.preventDefault(); send(); }}>
      <Icon name="sparkle" size={18} />
      <input
        className="pl-askbar__input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={`Ask Claude… "${example}"`}
        aria-label="Ask Claude"
      />
      <span className="pl-askbar__where">Claude on your Mac</span>
      <button type="submit" className="pl-askbar__go" aria-label="Ask Claude"><Icon name="up" size={18} /></button>
    </form>
  );
}
