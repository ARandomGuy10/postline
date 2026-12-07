import { useEffect, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Icon, Select, Sk } from "../ui";
import { PLATFORM_INFO } from "../../lib/platforms";
import { ApiError, api, type Account, type SchedulerChannel } from "../../lib/api";
import "./setup.css";

const NONE = "";
const label = (p: string) => (p === "buffer" ? "Buffer" : p === "postiz" ? "Postiz" : "your scheduler");

/**
 * Links each account to a scheduler channel. On open it asks the server to
 * match by handle, then lists every account with a picker of that platform's
 * channels. Accounts left unlinked still get drafts; they just can't be scheduled.
 */
export function ChannelMatcher() {
  const qc = useQueryClient();
  const match = useMutation({ mutationFn: api.matchChannels });
  const link = useMutation({
    mutationFn: (v: { id: string; channel: string | null }) => api.linkAccount(v.id, v.channel),
    onSuccess: () => match.mutate(),
    onSettled: () => {
      for (const key of [["accounts"], ["today"]]) void qc.invalidateQueries({ queryKey: key });
    },
  });
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    match.mutate(undefined, { onSettled: () => void qc.invalidateQueries({ queryKey: ["accounts"] }) });
  }, [match, qc]);

  if (match.isError) {
    return <p className="pl-setupform__error" role="alert">{match.error instanceof ApiError ? match.error.message : "Couldn't reach your scheduler"}</p>;
  }
  if (!match.data) return <Sk h={140} />;
  const { provider, channels, accounts } = match.data;
  const name = label(provider);
  if (accounts.length === 0) return <p className="pl-chmatch__note">Add accounts to a project, then link them here.</p>;

  return (
    <div className="pl-chmatch">
      <ul className="pl-accts__list">
        {accounts.map((a) => (
          <Row key={a.id} account={a} channels={channels} provider={name} busy={link.isPending} onPick={(channel) => link.mutate({ id: a.id, channel })} />
        ))}
      </ul>
      {link.isError && <p className="pl-setupform__error" role="alert">{link.error instanceof ApiError ? link.error.message : "Couldn't save that link"}</p>}
      <p className="pl-chmatch__note">Accounts without a channel still get drafts. They can't be scheduled until you connect them in {name}.</p>
    </div>
  );
}

function Row({ account, channels, provider, busy, onPick }: { account: Account; channels: SchedulerChannel[]; provider: string; busy: boolean; onPick: (id: string | null) => void }) {
  const info = PLATFORM_INFO[account.platform];
  const options = [
    { value: NONE, label: channels.some((c) => c.platform === account.platform) ? "Not linked" : `Not in ${provider} yet` },
    ...channels.filter((c) => c.platform === account.platform || c.id === account.scheduler_channel_id).map((c) => ({ value: c.id, label: `${c.name}${c.connected ? "" : " (disconnected)"}` })),
  ];
  const current = account.scheduler_channel_id ?? NONE;
  const linked = channels.find((c) => c.id === current);
  return (
    <li className="pl-accts__item">
      <span className="pl-accts__ico"><Icon name={info?.icon ?? "at"} size={16} /></span>
      <span className="pl-accts__name">
        {account.handle}
        <small>{info?.label ?? account.platform}</small>
      </span>
      <span className={`pl-chmatch__state${linked ? " is-ok" : ""}`}>
        {linked ? <Icon name="check" size={14} /> : null}
        <Select label={`${provider} channel for ${account.handle}`} size="sm" value={current} options={options} onChange={(v) => !busy && onPick(v === NONE ? null : v)} />
      </span>
    </li>
  );
}
