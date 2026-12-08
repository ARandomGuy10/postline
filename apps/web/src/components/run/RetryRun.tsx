import { useState } from "react";
import { Button, TextField, toast } from "../ui";
import type { Run } from "../../lib/api";
import { useRetryRun } from "../../lib/queries";
import "./RetryRun.css";

/** Try a failed or empty run again, with an optional note so Claude doesn't repeat the same mistake. */
export function RetryRun({ run, onStarted }: { run: Run; onStarted: (id: string) => void }) {
  const [note, setNote] = useState("");
  const retry = useRetryRun();
  const go = () =>
    retry.mutate(
      { id: run.id, note: note.trim() },
      { onSuccess: (r) => { toast("Trying again"); onStarted(r.run.id); }, onError: (e) => toast(e.message, { error: true }) },
    );
  return (
    <div className="pl-retry">
      <TextField label="Note for Claude" value={note} onChange={setNote} multiline rows={2} max={500} placeholder="Optional, for example: skip sites that block you" />
      <Button variant="primary" icon="rescore" onClick={go} disabled={retry.isPending}>Try again</Button>
    </div>
  );
}
