import { useState } from "react";
import { Button, TextField } from "../ui";
import "./setup.css";

/** Setup step 1: the workspace name. */
export function WorkspaceForm({ initial, busy, onSubmit }: { initial: string; busy: boolean; onSubmit: (name: string) => void }) {
  const [name, setName] = useState(initial);
  return (
    <form className="pl-setupform" onSubmit={(e) => { e.preventDefault(); if (name.trim()) onSubmit(name.trim()); }}>
      <TextField label="Workspace name" value={name} onChange={setName} placeholder="Your company or your name" max={80} />
      <div className="pl-setupform__actions">
        <span />
        <Button variant="primary" type="submit" disabled={!name.trim() || busy}>Get started</Button>
      </div>
    </form>
  );
}
