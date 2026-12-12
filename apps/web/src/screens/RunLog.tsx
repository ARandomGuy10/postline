import { useEffect, useMemo, useState } from "react";
import { draftsPerRun, fmtTokens, readRunUsage, runCostLine, type Pipeline } from "@postline/shared";
import { RunPanel } from "../components/run/RunPanel";
import { RunStage } from "../components/run/RunStage";
import { RetryRun } from "../components/run/RetryRun";
import { RunLegs, runLegs } from "../components/run/RunLegs";
import { Drawer, EmptyState, FoldRow, FullView, Icon, Segmented, SkLines, type IconName } from "../components/ui";
import type { Run, RunEvent, RunPost } from "../lib/api";
import { fmtDayTime, fmtTime } from "../lib/format";
import { useOverlayParam } from "../lib/project";
import { useProjects, useRun } from "../lib/queries";
import { deriveRun } from "../lib/runView";
import { RUN_VISUALS, setAppearance, useAppearance } from "../lib/theme";
import "./RunLog.css";

const KIND: Record<Run["kind"], string> = { create: "Research and drafts", rescore: "Score again", weekly: "Weekly results" };
const ICON: Record<RunEvent["type"], IconName> = {
  note: "message",
  search: "search",
  fetch: "link",
  api: "plug",
  tool: "flow",
  error: "alert",
  result: "done",
};

/**
 * What happened inside one run, step by step. Opened from a run row or "Watch live" (?runlog=<id>).
 * Research-and-drafts runs open the live view (a visual with the pipeline around it); the others a drawer.
 */
/** The pipeline a run ran (from what it was started with), else the project's first. */
function runPipeline(run: Run, pipelines: Pipeline[]): Pipeline {
  let id: string | undefined;
  try {
    id = (JSON.parse(run.input_json ?? "{}") as { pipelineId?: string }).pipelineId;
  } catch {
    id = undefined;
  }
  return pipelines.find((p) => p.id === id) ?? pipelines[0]!;
}

export function RunLog() {
  const [id, setId] = useOverlayParam("runlog");
  const q = useRun(id);
  const d = q.data;
  if (d?.run.kind === "create") return <RunLive run={d.run} events={d.events} posts={d.posts ?? []} onClose={() => setId(null)} onRetry={setId} />;
  return (
    <Drawer open={!!id} onClose={() => setId(null)} title={d ? KIND[d.run.kind] : "Run"}>
      {q.isLoading && <SkLines n={8} h={18} />}
      {q.error && <p>{q.error.message}</p>}
      {d && <Body run={d.run} events={d.events} postCount={d.postCount} onRetry={setId} />}
    </Drawer>
  );
}

function Body({ run, events, postCount, onRetry }: { run: Run; events: RunEvent[]; postCount: number; onRetry: (id: string) => void }) {
  const going = run.status === "requested" || run.status === "running";
  const empty = run.status === "done" && run.kind === "create" && postCount === 0;
  const verdict = going
    ? run.status === "requested"
      ? "Waiting for Claude to pick it up"
      : "Running now"
    : run.status === "failed"
      ? "Failed"
      : empty
        ? "Finished without drafts"
        : `Finished with ${postCount} ${postCount === 1 ? "post" : "posts"}`;
  const tone = run.status === "failed" || empty ? "negative" : going ? "neutral" : "positive";
  return (
    <div className="pl-runlog">
      <p className={`pl-runlog__verdict pl-runlog__verdict--${tone}`}>{verdict}</p>
      <p className="pl-runlog__meta">
        Started {fmtDayTime(run.started_at)}
        {run.finished_at && `, ended ${fmtTime(run.finished_at)}`}
      </p>
      <RunCost run={run} />
      {(run.error || run.summary) && <p className={run.error ? "pl-runlog__error" : "pl-runlog__summary"}>{run.error ?? run.summary}</p>}
      {run.session_url && (
        <a className="pl-runlog__link" href={run.session_url} target="_blank" rel="noreferrer noopener">
          Open the full session in Claude
          <Icon name="external" size={14} />
        </a>
      )}
      <RunLegs run={run} onStarted={onRetry} />
      {(run.status === "failed" || empty) && <RetryRun run={run} onStarted={onRetry} />}
      {events.length === 0 ? (
        <EmptyState title={going ? "No steps yet" : "No steps recorded"}>
          {going
            ? "Steps show up here as Claude works."
            : "This engine doesn't send steps yet. Claude Code on your computer does; cloud routines link to their session above."}
        </EmptyState>
      ) : (
        <ol className="pl-runlog__steps" aria-live={going ? "polite" : "off"}>
          {events.map((e) => (
            <li key={e.seq} className={`pl-runlog__step pl-runlog__step--${e.type}`}>
              <Icon name={ICON[e.type]} size={16} />
              <time dateTime={e.at}>{fmtTime(e.at)}</time>
              <span>{e.text}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/**
 * What a finished run used: minutes, tokens and, from Claude Code, its cost
 * estimate at API prices. On a Claude plan nothing is billed per run, so the
 * line says how heavy a run was; the tap shows the split.
 */
function RunCost({ run }: { run: Run }) {
  const line = runCostLine(run);
  const u = readRunUsage(run.usage_json);
  if (!line) return null;
  const detail = u
    ? [
        `${fmtTokens(u.inputTokens)} in, ${fmtTokens(u.outputTokens)} out`,
        u.cacheReadTokens || u.cacheWriteTokens ? `${fmtTokens(u.cacheReadTokens)} read from cache, ${fmtTokens(u.cacheWriteTokens)} written to cache` : null,
        u.turns ? `${u.turns} ${u.source === "api" ? (u.turns === 1 ? "call" : "calls") : "turns"}` : null,
        u.model ?? null,
        u.source === "claude-code"
          ? `${u.costUsd !== undefined ? "The cost is Claude Code's estimate at API prices. " : ""}On a Claude plan nothing is billed per run: it shows how heavy the run was`
          : "Billed to your Anthropic API key",
      ].filter((x): x is string => !!x)
    : ["This engine doesn't report tokens. Claude Code on your computer and the API key do"];
  return (
    <div className="pl-runlog__cost">
      <FoldRow label="Used" value={line.replace(" at API prices", "")}>
        <ul className="pl-runlog__costlist">{detail.map((d) => <li key={d}>{d}</li>)}</ul>
      </FoldRow>
    </div>
  );
}

function RunLive({ run, events, posts, onClose, onRetry }: { run: Run; events: RunEvent[]; posts: RunPost[]; onClose: () => void; onRetry: (id: string) => void }) {
  const { runVisual } = useAppearance();
  const project = useProjects().data?.find((p) => p.id === run.project_id);
  const going = run.status === "requested" || run.status === "running";
  // the elapsed clock ticks every second between polls
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!going) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [going]);
  const view = useMemo(
    () => deriveRun(run, events, posts, { threshold: project?.score_threshold ?? 70, target: project ? draftsPerRun(runPipeline(run, project.pipelines)) : 6, now }),
    [run, events, posts, project, now],
  );
  return (
    <FullView
      open
      onClose={onClose}
      title={KIND[run.kind]}
      headerExtra={
        <div className="pl-runlive__pick">
          <Segmented label="Run visual" value={runVisual} options={[...RUN_VISUALS]} onChange={(v) => setAppearance({ runVisual: v })} />
        </div>
      }
    >
      <div className="pl-runlive">
        <div className="pl-runlive__stage">
          <RunStage view={view} visual={runVisual} />
        </div>
        <aside className="pl-runlive__side">
          <RunPanel view={view} meta={project?.name ?? ""} />
          {!going && <RunCost run={run} />}
          <RunLegs run={run} onStarted={onRetry} />
          {!runLegs(run) && (run.error || run.summary) && <p className={run.error ? "pl-runlog__error" : "pl-runlog__summary"}>{run.error ?? run.summary}</p>}
          {run.session_url && (
            <a className="pl-runlog__link" href={run.session_url} target="_blank" rel="noreferrer noopener">
              Open the full session in Claude
              <Icon name="external" size={14} />
            </a>
          )}
          {(run.status === "failed" || (run.status === "done" && posts.length === 0)) && <RetryRun run={run} onStarted={onRetry} />}
        </aside>
      </div>
    </FullView>
  );
}
