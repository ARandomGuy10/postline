import { useState } from "react";
import { PLATFORMS, type Platform } from "@postline/shared";
import { Button, Icon, IconButton, IconTiles, Sk, TextInput } from "../ui";
import { PLATFORM_INFO } from "../../lib/platforms";
import { ApiError, api } from "../../lib/api";
import { useAccounts, useSetupMutation } from "../../lib/queries";
import "./setup.css";

/** Pick a platform, type the handle, add. Lists the project's accounts below with a remove button. */
export function AccountsEditor({ projectId }: { projectId: string }) {
  const accounts = useAccounts(projectId);
  const [platform, setPlatform] = useState<Platform>("x");
  const [handle, setHandle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const add = useSetupMutation((v: { platform: Platform; handle: string }) => api.addAccount(projectId, v));
  const remove = useSetupMutation((id: string) => api.removeAccount(id));

  const submit = () => {
    setError(null);
    add.mutate(
      { platform, handle: handle.trim() },
      { onSuccess: () => setHandle(""), onError: (e) => setError(e instanceof ApiError ? e.message : "Couldn't add that account") },
    );
  };

  return (
    <div className="pl-accts">
      <IconTiles label="Platform" value={platform} onChange={setPlatform} options={PLATFORMS.map((p) => ({ value: p, ...PLATFORM_INFO[p] }))} />
      <form className="pl-accts__add" onSubmit={(e) => { e.preventDefault(); if (handle.trim()) submit(); }}>
        <label className="pl-field__label" htmlFor="pl-handle">{PLATFORM_INFO[platform].label} handle</label>
        <div className="pl-accts__row">
          <TextInput id="pl-handle" value={handle} onChange={setHandle} placeholder="@yourbrand" autoComplete="off" spellCheck={false} />
          <Button icon="plus" type="submit" disabled={!handle.trim() || add.isPending}>Add</Button>
        </div>
        {error && <p className="pl-setupform__error" role="alert">{error}</p>}
      </form>
      {accounts.isPending ? (
        <Sk h={48} />
      ) : (
        accounts.data && accounts.data.length > 0 && (
          <ul className="pl-accts__list">
            {accounts.data.map((a) => (
              <li key={a.id} className="pl-accts__item">
                <span className="pl-accts__ico"><Icon name={PLATFORM_INFO[a.platform]?.icon ?? "at"} size={16} /></span>
                <span className="pl-accts__name">{a.handle}<small>{PLATFORM_INFO[a.platform]?.label ?? a.platform}</small></span>
                <IconButton icon="x" label={`Remove ${a.handle}`} onClick={() => remove.mutate(a.id)} disabled={remove.isPending} />
              </li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}
