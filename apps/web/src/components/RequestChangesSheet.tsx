import { useState } from "react";
import { Button, Sheet, TextField } from "./ui";

/**
 * Request changes: asks what should change, then hands the note to onConfirm. The post goes back to
 * draft with the note; the next run rewrites it first and it returns to Review.
 */
export function RequestChangesSheet({ open, onClose, onConfirm }: { open: boolean; onClose: () => void; onConfirm: (note: string) => void }) {
  const [note, setNote] = useState("");
  const submit = () => {
    if (!note.trim()) return;
    onConfirm(note.trim());
    setNote("");
  };
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Request changes"
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="primary" disabled={!note.trim()} onClick={submit}>Request changes</Button></>}
    >
      <TextField
        label="What should change"
        multiline
        autoFocus
        rows={4}
        value={note}
        onChange={setNote}
        max={1000}
        placeholder="Lead with the number, drop the second sentence"
      />
      <p style={{ color: "var(--text-sub)", fontSize: "var(--text-sm)", marginTop: "var(--space-3)" }}>
        Claude rewrites it first on the next run, then it comes back here for you.
      </p>
    </Sheet>
  );
}
