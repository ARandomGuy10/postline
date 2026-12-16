import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Button, Chip, Icon, IconButton, Menu, SectionLabel, Sk, toast } from "../ui";
import { api, type ChatJob, type ChatState, type Project } from "../../lib/api";
import { chatKey, SCREEN_LABEL, useAsk, useChat, useChatContext } from "../../lib/chat";
import { useOverlayParam, useProject } from "../../lib/project";
import { useShortcuts } from "../../lib/shortcuts";
import { fmtTime } from "../../lib/format";
import { PHONE_QUERY } from "../../lib/phone";
import { ActionCard } from "./ChatCards";
import { ChatComposer } from "./ChatComposer";
import "./ClaudeChat.css";

// Claude, doing the work: a panel on the right on laptops (/ opens it, Esc
// closes it, and it stays open while you move around), full screen on phones
// (the Claude tab). Each request is a task: Claude answers in a line, then shows
// what it changed as cards with Open and Undo, and offers next steps as buttons.
// It runs on the owner's own computer and Claude plan, through the runner.

const EXAMPLES = ["What's waiting for me?", "Fill the weekend", "Make the next post shorter"];

export function ClaudeChat() {
  const [value, setOpen] = useOverlayParam("claude");
  const open = value !== null;
  useShortcuts({ "/": () => setOpen("1") }, !open);
  if (!open) return null;
  return <ChatPanel onClose={() => setOpen(null)} />;
}

/** The header's status line: is the runner on the owner's computer there to do the work? */
function statusOf(d: ChatState | undefined): { tone: "on" | "off" | "busy"; text: string } {
  if (!d) return { tone: "off", text: "Checking your Mac" };
  if (d.jobs.some((j) => j.status === "running")) return { tone: "busy", text: "Working on your Mac" };
  if (d.runner.state === "online") return { tone: "on", text: "Ready on your Mac" };
  if (d.runner.state === "update") return { tone: "off", text: "Update the runner on your Mac" };
  return { tone: "off", text: "Your Mac is offline" };
}

function ChatPanel({ onClose }: { onClose: () => void }) {
  const chat = useChat(true);
  const ask = useAsk();
  const qc = useQueryClient();
  const ctx = useChatContext();
  const { project, projects } = useProject();
  const scroller = useRef<HTMLDivElement>(null);
  const d = chat.data;
  const jobs = d?.jobs ?? [];
  const last = jobs[jobs.length - 1];

  // Esc closes, unless something on top of the panel (a post, a menu) takes it first.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || document.querySelector(".pl-scrim, [role=menu]")) return;
      onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  // Keep the newest at the bottom in view as answers and cards come in.
  const tail = `${jobs.length}:${last?.status}:${last?.actions.length}:${last?.activity}`;
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [tail]);

  const status = statusOf(d);
  const byId = new Map(projects.map((p) => [p.id, p]));
  const context = [project?.name ?? "All projects", SCREEN_LABEL[ctx.screen] ?? "Home", ...(ctx.postId ? ["This post"] : [])];
  const clear = async () => {
    await api.clearChat();
    await qc.invalidateQueries({ queryKey: chatKey });
  };

  return (
    <aside className="pl-drawer pl-chat" role="dialog" aria-modal="false" aria-label="Claude">
      <header className="pl-chat__head">
        <div>
          <h2 className="pl-chat__title">Claude</h2>
          <span className="pl-chat__status" data-tone={status.tone}><i aria-hidden="true" />{status.text}</span>
        </div>
        <Menu items={[{ label: "New chat", icon: "plus", onSelect: () => void clear() }]} trigger={<IconButton icon="more" label="More" />} />
        <IconButton className="pl-chat__x" icon="x" label="Close (Esc)" onClick={onClose} />
        <Button className="pl-chat__done" variant="ghost" onClick={onClose}>Done</Button>
      </header>
      <div className="pl-chat__body" ref={scroller}>
        {chat.isLoading && <div className="pl-chat__turn"><Sk w={80} /><Sk w={260} h={28} /><Sk w={200} /></div>}
        {d && !jobs.length && (
          <div className="pl-chat__empty">
            <p className="pl-chat__ask">Tell Claude what to do. It edits posts, starts runs and saves rules for you, and you can undo any of it.</p>
            <div className="pl-chat__next">{EXAMPLES.map((x) => <Chip key={x} onClick={() => ask.mutate(x)}>{x}</Chip>)}</div>
          </div>
        )}
        {jobs.map((j) => <Turn key={j.id} job={j} latest={j === last} byId={byId} onAsk={(t) => ask.mutate(t)} runner={d?.runner.state} />)}
        {d && d.runner.state !== "online" && <Offline state={d.runner.state} />}
      </div>
      <ChatComposer onSend={(t) => ask.mutate(t)} context={context} autoFocus={!window.matchMedia(PHONE_QUERY).matches} />
    </aside>
  );
}

function Offline({ state }: { state: "update" | "offline" }) {
  return (
    <p className="pl-chat__note" role="status">
      <Icon name="terminal" size={16} />
      {state === "update"
        ? "The runner on your Mac is an older one without chat. In the Postline folder run git pull, then restart it with npm run runner."
        : "Claude works on your Mac, on your Claude plan. Open the runner there (npm run runner) and your requests start. They wait up to an hour."}
    </p>
  );
}

function Turn({ job, latest, byId, onAsk, runner }: { job: ChatJob; latest: boolean; byId: Map<string, Project>; onAsk: (t: string) => void; runner?: string }) {
  const qc = useQueryClient();
  const stop = async () => {
    await api.stopChat(job.id).catch((e: Error) => toast(e.message, { error: true }));
    await qc.invalidateQueries({ queryKey: chatKey });
  };
  return (
    <section className="pl-chat__turn" aria-label={`You asked: ${job.text}`}>
      <span className="pl-chat__meta">You · {fmtTime(job.createdAt)}</span>
      <p className="pl-chat__ask">{job.text}</p>
      {job.status === "queued" && (
        <p className="pl-chat__work"><Icon name="clock" size={16} />{runner === "online" ? "Starting on your Mac" : "Waiting for your Mac"}</p>
      )}
      {job.status === "running" && (
        <div className="pl-chat__work">
          <Icon name="spinner" size={16} className="pl-chat__spin" />
          <span>{job.activity ?? "Thinking"}</span>
          <Button size="sm" variant="ghost" onClick={() => void stop()}>Stop</Button>
        </div>
      )}
      {job.status === "done" && job.reply && <p className="pl-chat__reply">{job.reply}</p>}
      {job.status === "stopped" && <p className="pl-chat__work">Stopped</p>}
      {job.status === "failed" && (
        <div className="pl-chat__work" data-tone="negative">
          <Icon name="alert" size={16} />
          <span>{job.error === "offline" ? "Your Mac didn't pick this up within an hour." : `Couldn't finish: ${job.error ?? "something went wrong"}`}</span>
          {latest && <Button size="sm" variant="ghost" onClick={() => onAsk(job.text)}>Try again</Button>}
        </div>
      )}
      {job.actions.map((a) => <ActionCard key={a.id} a={a} project={a.projectId ? byId.get(a.projectId) : undefined} />)}
      {latest && job.status === "done" && job.next.length > 0 && (
        <div className="pl-chat__nextwrap">
          <SectionLabel>Next</SectionLabel>
          <div className="pl-chat__next">{job.next.map((n) => <Chip key={n} onClick={() => onAsk(n)}>{n}</Chip>)}</div>
        </div>
      )}
    </section>
  );
}
