import { useState } from "react";
import { Button, Sheet, TextField } from "./ui";

/** Asks for the note a send-back needs, then hands it to onConfirm. */
export function SendBackSheet({ open, onClose, onConfirm }: { open: boolean; onClose: () => void; onConfirm: (note: string) => void }) {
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
      title="Send back to the writer"
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="primary" disabled={!note.trim()} onClick={submit}>Send back</Button></>}
    >
      <TextField label="What should change" multiline rows={4} value={note} onChange={setNote} max={1000} placeholder="Lead with the number, drop the second sentence" />
    </Sheet>
  );
}
