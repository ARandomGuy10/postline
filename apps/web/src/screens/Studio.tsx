import { useState, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { Button, EmptyState, FoldRow, Icon, ProgressBar, Segmented, SectionLabel, Sk, SkLines } from "../components/ui";
import { AgentLine, type AgentNode } from "../components/AgentLine";
import type { Project, Run, Studio as StudioData } from "../lib/api";
import { fmtAgo, plural } from "../lib/format";
import { useOverlayParam, useProject } from "../lib/project";
import { useStudio } from "../lib/queries";
import "./Studio.css";

const RUN_LABEL: Record<Run["kind"], string> = { create: "Research and drafts", rescore: "Score again", weekly: "Weekly results" };
const STATUS: Record<Run["status"], string> = { requested: "Starting", running: "Running", done: "Done", failed: "Failed" };

function RunRow({ run }: { run: Run }) {
  return (
    <div className="pl-run">
      <time dateTime={run.started_at}>{fmtAgo(run.started_at)}</time>
      <span className="pl-run__what"><b>{RUN_LABEL[run.kind]}, {STATUS[run.status].toLowerCase()}</b>{run.summary ?? run.error ?? ""}</span>
      {run.session_url ? <a href={run.session_url} target="_blank" rel="noreferrer noopener">Open<Icon name="external" size={14} /></a> : <span />}
    </div>
  );
}

interface AgentView { what: string; now: ReactNode; settings: { label: string; value: ReactNode }[]; action?: ReactNode }

function describe(key: string, d: StudioData, p: Project, go: (to: string) => void, runResearch: () => void): AgentView {
  const r = p.rules as Project["rules"] & { tone?: string; visuals?: string; banned?: string[] };
  const busy = d.activeRun && d.activeRun.kind === "create";
  const settings = (rows: [string, ReactNode][]) => rows.map(([label, value]) => ({ label, value }));
  switch (key) {
    case "researcher":
      return {
        what: "Finds current angles with web search and hands them to the writer.",
        now: busy ? (
          <>
            <p>Researching since {fmtAgo(d.activeRun!.started_at).toLowerCase()}</p>
            <ProgressBar value={0.5} tone="positive" label="Research run" />
            {d.activeRun!.session_url && <a href={d.activeRun!.session_url} target="_blank" rel="noreferrer noopener">Watch in Claude<Icon name="external" size={14} /></a>}
          </>
        ) : <p>Idle. {plural(d.counts.researcher, "idea")} waiting to be drafted.</p>,
        settings: settings([["Themes", r.themes?.length ? r.themes.join(", ") : "None yet"], ["Ideas per run", "6, change per run"], ["Schedule", "Set on the routine in Claude"]]),
        action: <Button variant="primary" icon="play" disabled={!!busy} onClick={runResearch}>{busy ? "Running" : "Run research"}</Button>,
      };
    case "writer":
      return {
        what: `Turns ideas into posts in ${r.persona?.name ?? "the persona"}'s voice.`,
        now: <p>{plural(d.counts.writer, "draft")} in progress{d.sentBack ? `, ${d.sentBack} sent back by you` : ""}.</p>,
        settings: settings([["Persona", r.persona?.name ?? "Not set"], ["Tone", r.tone ?? "Not set"]]),
      };
    case "designer":
      return {
        what: "Makes the image or short video each post needs.",
        now: <p>{plural(d.counts.designer, "draft")} still {d.counts.designer === 1 ? "needs" : "need"} visuals.</p>,
        settings: settings([["Visual rules", r.visuals ?? "Not set"]]),
      };
    case "critic":
      return {
        what: "Scores each draft and checks it against your rules. Only drafts above your bar reach you.",
        now: <p>{plural(d.counts.critic, "post")} scored below your bar.</p>,
        settings: settings([["Your bar", p.score_threshold], ["Banned claims", r.banned?.length ? plural(r.banned.length, "rule") : "None"]]),
      };
    case "you":
      return {
        what: "You approve, edit, send back or reject. Nothing posts without you.",
        now: <p>{plural(d.counts.you, "post")} waiting for you.</p>,
        settings: [],
        action: <Button variant="primary" disabled={!d.counts.you} onClick={() => go("review")}>Start review</Button>,
      };
    case "scheduler":
      return {
        what: "Approved posts go to your scheduler (Buffer, Postiz or your own) when there's a free slot.",
        now: <p>{plural(d.waitingForSlot, "post")} approved and waiting for a slot.</p>,
        settings: settings([["Scheduler", "Connect in Settings"]]),
      };
    default:
      return {
        what: "Reads how posts did each week and writes plain learnings that feed the next research run.",
        now: <p>{plural(d.counts.analyst, "post")} measured, {plural(d.learnings, "learning")} so far.</p>,
        settings: settings([["Runs", "Weekly, on the routine in Claude"]]),
        action: <Button onClick={() => go("results")}>See results</Button>,
      };
  }
}

export function Studio() {
  const { project, projects, loading } = useProject();
  const nav = useNavigate();
  const current = project ?? projects[0] ?? null;
  const studio = useStudio(current?.slug ?? "");
  const [, openRun] = useOverlayParam("run");
  const [sel, setSel] = useState<string | null>(null);
  const d = studio.data;

  if (!loading && !current) return <div className="pl-page"><EmptyState title="No projects yet">Add a project in Settings to see its pipeline.</EmptyState></div>;

  const agents: AgentNode[] = d
    ? [
        { key: "researcher", name: "Researcher", count: d.counts.researcher, word: d.activeRun?.kind === "create" ? "Working" : "Idle", tone: d.activeRun?.kind === "create" ? "busy" : undefined },
        { key: "writer", name: "Writer", count: d.counts.writer, word: d.counts.writer ? "Drafting" : "Idle" },
        { key: "designer", name: "Designer", count: d.counts.designer, word: d.counts.designer ? "Has work" : "Idle" },
        { key: "critic", name: "Critic", count: d.counts.critic, word: d.counts.critic ? "Below bar" : "Idle" },
        { key: "you", name: "You", count: d.counts.you, word: d.counts.you ? `${d.counts.you} to review` : "All clear", tone: d.counts.you ? "you" : undefined },
        { key: "scheduler", name: "Scheduler", count: d.counts.scheduler, word: d.waitingForSlot ? `${d.waitingForSlot} waiting` : "Up to date", tone: d.waitingForSlot ? "warn" : undefined },
        { key: "analyst", name: "Analyst", count: d.counts.analyst, word: "Weekly" },
      ]
    : [];
  const selected = sel ?? (d?.activeRun ? "researcher" : d?.counts.you ? "you" : "researcher");
  const view = d && current ? describe(selected, d, current, (to) => nav(`/p/${current.slug}/${to}`), () => openRun("1")) : null;
  const name = agents.find((a) => a.key === selected)?.name;

  return (
    <div className="pl-page pl-studio">
      <div className="pl-studio__head">
        <h1>Studio</h1>
        {projects.length > 1 && current && (
          <Segmented label="Project" value={current.slug} onChange={(s) => nav(`/p/${s}/studio`)} options={projects.map((p) => ({ value: p.slug, label: p.name }))} />
        )}
      </div>
      {!d || !view ? (
        <>
          <Sk h={96} r={14} />
          <Sk h={320} r={14} />
        </>
      ) : (
        <>
          <AgentLine agents={agents} selected={selected} onSelect={setSel} />
          <section className="pl-panel" aria-label={name}>
            <div>
              <h2>{name}</h2>
              <p className="pl-panel__what">{view.what}</p>
              <div className="pl-now">{view.now}</div>
              {view.settings.map((s) => <FoldRow key={s.label} label={s.label} value={s.value} onClick={() => nav(`/p/${current!.slug}/settings`)} />)}
              {view.action && <div className="pl-panel__acts">{view.action}</div>}
            </div>
            <div>
              <SectionLabel>Last run</SectionLabel>
              {studio.isLoading ? <SkLines n={2} /> : d.runs[0] ? <RunRow run={d.runs[0]} /> : <p className="pl-panel__what">No runs yet.</p>}
              {d.runs.length > 1 && (
                <FoldRow label="All runs" value={d.runs.length}>
                  <div className="pl-runs">{d.runs.slice(1).map((r) => <RunRow key={r.id} run={r} />)}</div>
                </FoldRow>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
