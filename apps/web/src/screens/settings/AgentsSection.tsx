import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { APP_NAME } from "@postline/shared";
import { Button, CopyField, EmptyState, FoldRow, IconButton, Menu, Sheet, SkLines, TextField, toast } from "../../components/ui";
import { api, type AgentToken } from "../../lib/api";
import { fmtAgo } from "../../lib/format";

const KEY = ["agent-tokens"];
const SERVER = APP_NAME.toLowerCase();

/** Settings > Agents: tokens that let the owner's own Claude (Code, Desktop...) run the app over MCP. */
export function AgentsSection() {
  const qc = useQueryClient();
  const tokens = useQuery({ queryKey: KEY, queryFn: api.agentTokens, select: (d) => d.tokens });
  const [creating, setCreating] = useState(false);
  const revoke = useMutation({
    mutationFn: api.revokeAgentToken,
    onSuccess: () => toast("Token revoked. That agent is locked out now"),
    onError: (e) => toast(e.message, { error: true }),
    onSettled: () => void qc.invalidateQueries({ queryKey: KEY }),
  });
  const live = (tokens.data ?? []).filter((t) => !t.revoked_at);
  const revoked = (tokens.data ?? []).filter((t) => t.revoked_at);

  return (
    <section className="pl-glasscard pl-setsec pl-agents-card" id="agents" aria-labelledby="set-agents">
      <div className="pl-setsec__head">
        <h2 id="set-agents">Agents</h2>
        <Button variant="primary" icon="plus" onClick={() => setCreating(true)}>New token</Button>
      </div>
      <p className="pl-setsec__note">Let your own Claude run {APP_NAME} over MCP: projects, pipelines, runs, drafts and settings. Approving, scheduling and keys stay with you, here.</p>
      {tokens.isPending ? (
        <SkLines n={2} h={40} />
      ) : live.length === 0 ? (
        <EmptyState title="No agents connected" action={<Button icon="plus" onClick={() => setCreating(true)}>New token</Button>}>
          Make a token, then paste one line into Claude Code.
        </EmptyState>
      ) : (
        <ul className="pl-agents">
          {live.map((t) => (
            <TokenRow key={t.id} t={t} onRevoke={() => revoke.mutate(t.id)} />
          ))}
        </ul>
      )}
      <FoldRow label="What agents can't do">
        <ul className="pl-agents__rules">
          <li>Approve, schedule or unschedule a post</li>
          <li>Connect the scheduler or turn on sending</li>
          <li>See or change keys, or make tokens</li>
        </ul>
      </FoldRow>
      {revoked.length > 0 && (
        <FoldRow label="Revoked" value={revoked.length}>
          <ul className="pl-agents">
            {revoked.map((t) => (
              <li key={t.id} className="pl-agents__row" data-revoked="true">
                <span className="pl-agents__name">{t.name}</span>
                <span className="pl-agents__meta">Revoked {fmtAgo(t.revoked_at!)}</span>
              </li>
            ))}
          </ul>
        </FoldRow>
      )}
      {creating && <NewTokenSheet onClose={() => setCreating(false)} />}
    </section>
  );
}

function TokenRow({ t, onRevoke }: { t: AgentToken; onRevoke: () => void }) {
  return (
    <li className="pl-agents__row">
      <span className="pl-agents__name">{t.name}</span>
      <span className="pl-agents__meta">
        Token ending {t.hint}, {t.last_used_at ? `used ${fmtAgo(t.last_used_at)}` : "never used"}
      </span>
      <Menu trigger={<IconButton icon="more" label={`More for ${t.name}`} />} items={[{ label: "Revoke", icon: "trash", danger: true, onSelect: onRevoke }]} />
    </li>
  );
}

function NewTokenSheet({ onClose }: { onClose: () => void }) {
  const qc = useQueryClient();
  const [name, setName] = useState("Claude Code");
  const create = useMutation({
    mutationFn: api.createAgentToken,
    onError: (e) => toast(e.message, { error: true }),
    onSettled: () => void qc.invalidateQueries({ queryKey: KEY }),
  });
  const secret = create.data?.secret;
  const url = `${window.location.origin}/mcp`;
  const command = secret ? `claude mcp add --transport http ${SERVER} ${url} --header "Authorization: Bearer ${secret}"` : "";
  const json = secret ? JSON.stringify({ mcpServers: { [SERVER]: { type: "http", url, headers: { Authorization: `Bearer ${secret}` } } } }, null, 2) : "";

  return (
    <Sheet open onClose={onClose} title={secret ? "Connect your agent" : "New token"}>
      <div className="pl-setsec__sheet">
        {!secret ? (
          <>
            <TextField label="Name" value={name} onChange={setName} max={40} placeholder="Where you'll use it, like Claude Code on my Mac" />
            <Button variant="primary" icon="key" disabled={!name.trim() || create.isPending} onClick={() => create.mutate(name.trim())}>
              Make token
            </Button>
          </>
        ) : (
          <>
            <p className="pl-setsec__note">Copy it now: it's shown only once. Anyone with it can run {APP_NAME} as your agent, so revoke it if it leaks.</p>
            <CopyField label="Claude Code command" value={command} copied="Command copied. Paste it in your terminal" />
            <FoldRow label="Token only">
              <CopyField label="Token" value={secret} copied="Token copied" />
            </FoldRow>
            <FoldRow label="Other apps (.mcp.json)">
              <CopyField label="MCP config" value={json} copied="Config copied" />
            </FoldRow>
            <Button variant="primary" onClick={onClose}>Done</Button>
          </>
        )}
      </div>
    </Sheet>
  );
}
