import { codeCheckFailures, type PlanLeg, type RunUsage } from "@postline/shared";
import type { Env } from "../env";
import { addRunEvents, getRun, runPostsToCheck, setRunLeg, setRunUsage, type RunRow } from "../db/runs";
import { editPost, transition } from "../db/posts";
import { projectBy } from "../db/projects";
import { ApiError } from "./errors";
import { checksFor } from "./post-checks";
import { RoutineClient } from "./routine-client";
import { completeFor, draftWithEngine, judgeWithEngine, UsageMeter, type Complete } from "./ai-engine";

// Runs in legs ("Make and judge"). A pipeline with a "new session" mark or checks set to run in
// Postline is run as one run row that goes through its legs in order:
//
//   Claude leg ("Make")  ->  code leg ("Checks in Postline")  ->  Claude leg ("Judge")
//
// Each Claude leg is a fresh session on the run's engine (the runner claims it, the routine fires
// again, or the API key is called again). The Worker moves the run on when a leg reports done:
// it runs the code legs that follow, then starts the next Claude leg. Only posts (in D1) and the
// handoff line cross from one leg to the next. Like the rest of the run code, nothing here can
// approve or schedule: posts only move between draft, scored and review, through transition().

/** A leg as stored in the run's input_json, with how it went. */
export interface LegState extends PlanLeg {
  status?: "running" | "done" | "failed";
  summary?: string;
  error?: string;
  startedAt?: string;
  finishedAt?: string;
}

/** What input_json holds for a run with legs: the payload Claude gets, plus every leg. */
export type LegInput = Record<string, unknown> & { legs: LegState[]; engine?: string; projectId: string; leg?: number };

export interface LegDeps {
  client?: RoutineClient;
  complete?: Complete;
  /** The API-key engine's token count, shared by every leg it runs in one request. */
  meter?: UsageMeter;
}

/** Two usage reports of one run added up (a run in several sessions reports once per leg). */
export function addUsage(a: RunUsage, b: RunUsage): RunUsage {
  const sum = (x?: number, y?: number) => (x === undefined && y === undefined ? undefined : (x ?? 0) + (y ?? 0));
  return {
    source: b.source,
    inputTokens: a.inputTokens + b.inputTokens,
    outputTokens: a.outputTokens + b.outputTokens,
    cacheReadTokens: a.cacheReadTokens + b.cacheReadTokens,
    cacheWriteTokens: a.cacheWriteTokens + b.cacheWriteTokens,
    ...(sum(a.costUsd, b.costUsd) !== undefined ? { costUsd: sum(a.costUsd, b.costUsd) } : {}),
    ...(sum(a.durationMs, b.durationMs) !== undefined ? { durationMs: sum(a.durationMs, b.durationMs) } : {}),
    ...(sum(a.turns, b.turns) !== undefined ? { turns: sum(a.turns, b.turns) } : {}),
    ...(b.model ?? a.model ? { model: b.model ?? a.model } : {}),
  };
}

export const inputOf = (run: RunRow): Record<string, unknown> => (run.input_json ? (JSON.parse(run.input_json) as Record<string, unknown>) : {});

/** The run's legs, or null for a run in one session. */
export function legsOf(run: RunRow): LegState[] | null {
  const legs = inputOf(run).legs;
  return Array.isArray(legs) && legs.length ? (legs as LegState[]) : null;
}

/** What Claude gets for a run (the routine's fire payload, the runner's claim): the payload without the other legs' plans. */
export function forClaude(input: Record<string, unknown>): Record<string, unknown> {
  const { legs: _legs, ...rest } = input;
  return rest;
}

/** The payload fields for one Claude leg. Later legs get only this run's post ids and what Postline's checks found. */
function legFields(leg: LegState, count: number, postIds: string[], postChecks: Record<string, string[]>) {
  return {
    leg: leg.n,
    legCount: count,
    legName: leg.name,
    plan: leg.plan ?? "",
    toolset: leg.toolset,
    ...(leg.n > 1 ? { postIds, postChecks, judge: !!leg.judge } : { postIds: undefined, postChecks: undefined, judge: undefined }),
  };
}

/** A run with legs was just inserted (leg 1, status requested): start leg 1 on its engine. */
export async function startLegs(env: Env, ws: string, runId: string, deps: LegDeps): Promise<RunRow> {
  const run = (await getRun(env.DB, ws, runId))!;
  return continueRun(env, ws, run, inputOf(run) as LegInput, 1, { ...deps, throwOnFail: true });
}

/**
 * Claude (or the runner) reported on the leg the run is on. "running" just marks it; "failed"
 * fails the run, naming the leg; "done" records the leg and moves the run on.
 * `leg`, when sent, must be the leg the run is on, so a late report from an earlier leg can't
 * close the next one.
 */
export async function reportLeg(
  env: Env,
  ws: string,
  run: RunRow,
  patch: { status: "running" | "done" | "failed"; summary?: string; error?: string; leg?: number },
  deps: LegDeps = {},
): Promise<RunRow> {
  if (run.status !== "requested" && run.status !== "running") throw new ApiError(409, "run_closed", "Run not found or already finished");
  if (patch.leg !== undefined && patch.leg !== run.leg) throw new ApiError(409, "run_closed", `This run is on leg ${run.leg} now, not ${patch.leg}`);
  // A leg that is waiting to start can't fail from a report that doesn't name it: that is the
  // previous leg's runner checking up after Claude already reported done.
  if (patch.leg === undefined && patch.status === "failed" && run.status === "requested" && run.leg > 1) throw new ApiError(409, "run_closed", "That leg already finished");
  const input = inputOf(run) as LegInput;
  const now = new Date().toISOString();
  const i = run.leg - 1;
  const legs = input.legs.slice();
  if (patch.status === "running") return setRunLeg(env.DB, ws, run.id, run.leg, { leg: run.leg, status: "running", input, summary: run.summary, error: null });
  if (patch.status === "failed") {
    legs[i] = { ...legs[i]!, status: "failed", error: patch.error ?? "Failed", finishedAt: now };
    return setRunLeg(env.DB, ws, run.id, run.leg, { leg: run.leg, status: "failed", input: { ...input, legs }, summary: summaryOf(legs), error: `${legs[i]!.name}: ${patch.error ?? "failed"}`.slice(0, 2000) });
  }
  legs[i] = { ...legs[i]!, status: "done", summary: patch.summary ?? "", finishedAt: now };
  return continueRun(env, ws, run, { ...input, legs }, run.leg + 1, deps);
}

/**
 * Runs the code legs from leg `from` on, then starts the next Claude leg, or closes the run when
 * no leg is left. The run row is written once, at the end, guarded by the leg it was read on.
 */
export async function continueRun(env: Env, ws: string, run: RunRow, input: LegInput, from: number, deps: LegDeps & { throwOnFail?: boolean }): Promise<RunRow> {
  const legs = input.legs.slice();
  const failures: Record<string, string[]> = {};
  let n = from;
  while (n <= legs.length && legs[n - 1]!.kind === "code") {
    const leg = legs[n - 1]!;
    const startedAt = new Date().toISOString();
    const r = await runCodeLeg(env, ws, run.id, input.projectId, leg);
    for (const [id, f] of Object.entries(r.failures)) failures[id] = [...(failures[id] ?? []), ...f];
    legs[n - 1] = { ...leg, status: "done", summary: r.summary, startedAt, finishedAt: new Date().toISOString() };
    await addRunEvents(env.DB, ws, run.id, [{ at: startedAt, type: "result", text: r.summary, step: leg.steps[0]?.id, leg: n }]);
    n++;
  }
  if (n > legs.length) {
    // No Claude session comes after the checks: posts that failed go back to draft with the reasons as the note.
    const pulled = await sendBackFailing(env.DB, ws, failures);
    const summary = summaryOf(legs) + (pulled ? ` ${pulled} sent back to draft.` : "");
    return setRunLeg(env.DB, ws, run.id, run.leg, { leg: legs.length, status: "done", input: { ...input, legs }, summary: summary.slice(0, 1000), error: null });
  }
  const leg = legs[n - 1]!;
  legs[n - 1] = { ...leg, status: "running", startedAt: new Date().toISOString(), summary: undefined, error: undefined, finishedAt: undefined };
  const postIds = n > 1 ? (await runPostsToCheck(env.DB, ws, run.id)).map((p) => p.id) : [];
  const next: LegInput = { ...input, legs, ...legFields(leg, legs.length, postIds, failures) };
  return startClaudeLeg(env, ws, run, next, deps);
}

/** Starts a Claude leg the way the run's first leg started. */
async function startClaudeLeg(env: Env, ws: string, run: RunRow, input: LegInput, deps: LegDeps & { throwOnFail?: boolean }): Promise<RunRow> {
  const n = input.leg!;
  let row = await setRunLeg(env.DB, ws, run.id, run.leg, { leg: n, status: "requested", input, summary: summaryOf(input.legs) || null, error: null, legStarted: true });
  // On the owner's computer: the leg waits as "requested" until the runner claims it.
  if (input.engine === "local") return row;
  if (input.engine === "anthropic") return legWithEngine(env, ws, row, input, deps);
  try {
    const fired = await (deps.client ?? new RoutineClient(env)).fire(ws, "create", forClaude(input));
    row = await setRunLeg(env.DB, ws, run.id, n, { leg: n, status: "requested", input, summary: row.summary, error: null, sessionUrl: fired.sessionUrl });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    const failed = await failLeg(env.DB, ws, row, input, message);
    if (deps.throwOnFail) throw err;
    return failed;
  }
  return row;
}

async function failLeg(db: D1Database, ws: string, run: RunRow, input: LegInput, message: string): Promise<RunRow> {
  const legs = input.legs.slice();
  const i = run.leg - 1;
  legs[i] = { ...legs[i]!, status: "failed", error: message, finishedAt: new Date().toISOString() };
  return setRunLeg(db, ws, run.id, run.leg, { leg: run.leg, status: "failed", input: { ...input, legs }, summary: summaryOf(legs) || null, error: `${legs[i]!.name}: ${message}`.slice(0, 2000) });
}

/** The API-key engine runs a leg inside the request, then reports it like Claude would. */
async function legWithEngine(env: Env, ws: string, run: RunRow, input: LegInput, deps: LegDeps): Promise<RunRow> {
  const row = await setRunLeg(env.DB, ws, run.id, run.leg, { leg: run.leg, status: "running", input, summary: run.summary, error: null });
  const leg = input.legs[run.leg - 1]!;
  // One meter for the whole request: every leg's calls add up on the run.
  const meter = (deps.meter ??= new UsageMeter());
  const saveUsage = async () => {
    const u = meter.toUsage();
    if (u) await setRunUsage(env.DB, ws, run.id, u).catch(() => {});
  };
  let summary: string;
  try {
    const llm = deps.complete ?? (await completeFor(env, ws, meter));
    if (run.leg === 1) {
      const r = await draftWithEngine(
        env,
        ws,
        { projectId: input.projectId, runId: run.id, count: Number(input.count ?? 6), focus: (input.focus as string | null) ?? null, plan: leg.plan ?? null, score: leg.scores !== false },
        llm,
      );
      summary = `${r.drafted} drafted${r.rewritten ? `, ${r.rewritten} rewritten` : ""}${leg.scores !== false ? `, ${r.passed} sent to review` : ""}. ${r.summary}`;
    } else {
      const r = await judgeWithEngine(
        env,
        ws,
        { projectId: input.projectId, postIds: (input.postIds as string[]) ?? [], postChecks: (input.postChecks as Record<string, string[]>) ?? {}, plan: leg.plan ?? "", score: !!leg.scores },
        llm,
      );
      summary = `${r.judged} judged, ${r.edited} edited${leg.scores ? `, ${r.passed} sent to review` : ""}. ${r.summary}`;
    }
  } catch (err) {
    await failLeg(env.DB, ws, row, input, err instanceof Error ? err.message : "Unknown error");
    await saveUsage();
    throw err;
  }
  const done = await reportLeg(env, ws, row, { status: "done", summary: summary.slice(0, 1000) }, deps);
  await saveUsage();
  return (await getRun(env.DB, ws, done.id)) ?? done;
}

/**
 * A code leg: Postline's own checks on every post of the run. Stores what it found on each post
 * (checks_json, shown in Review) and returns the failures per post for the next leg.
 */
export async function runCodeLeg(env: Env, ws: string, runId: string, projectId: string, leg: Pick<PlanLeg, "checks">): Promise<{ failures: Record<string, string[]>; summary: string }> {
  const project = await projectBy(env.DB, ws, projectId);
  const posts = await runPostsToCheck(env.DB, ws, runId);
  const failures: Record<string, string[]> = {};
  for (const p of posts) {
    const thread = p.thread_json ? (JSON.parse(p.thread_json) as string[]) : [];
    const checks = checksFor(project.rules_json, p.platform, p.body, thread);
    if (!checks) continue;
    await editPost(env.DB, ws, p.id, p.version, { checksJson: JSON.stringify(checks) }).catch(() => null);
    const f = codeCheckFailures(checks, leg.checks ?? ["rules", "slop"]);
    if (f.length) failures[p.id] = f;
  }
  const failed = Object.keys(failures).length;
  const summary = posts.length ? `${posts.length - failed} of ${posts.length} drafts passed Postline's checks` : "No drafts to check";
  return { failures, summary };
}

/** Posts that failed the last checks of a run go back to draft, the failures as the note, so the next run rewrites them. */
async function sendBackFailing(db: D1Database, ws: string, failures: Record<string, string[]>): Promise<number> {
  let n = 0;
  for (const [postId, f] of Object.entries(failures)) {
    const note = `Failed Postline's checks: ${f.join("; ")}`.slice(0, 1000);
    try {
      await transition(db, { workspaceId: ws, postId, to: "draft", actor: "system", note });
      n++;
    } catch {
      // Already a draft (never scored), or moved on: the failures stay on the post either way.
    }
  }
  return n;
}

const summaryOf = (legs: LegState[]): string =>
  legs
    .filter((l) => l.status === "done" && l.summary)
    .map((l) => `${l.name}: ${l.summary!.trim().replace(/\.?$/, ".")}`)
    .join(" ");

/**
 * Retry a failed run from one of its legs, in the same run row: the posts it already made stay,
 * and the code legs just before it run again so the leg gets their findings.
 */
export async function retryLeg(env: Env, ws: string, run: RunRow, n: number, deps: LegDeps = {}): Promise<RunRow> {
  const legs = legsOf(run);
  if (!legs) throw new ApiError(400, "invalid_input", "This run has one session: retry it without a leg");
  if (run.status !== "failed") throw new ApiError(409, "run_active", "Only a failed run can be retried from a leg");
  if (!Number.isInteger(n) || n < 1 || n > legs.length) throw new ApiError(400, "invalid_input", `Pick a leg from 1 to ${legs.length}`);
  let from = n;
  while (from > 1 && legs[from - 2]!.kind === "code") from--;
  const input = inputOf(run) as LegInput;
  const reset = legs.map((l) => (l.n >= from ? { ...l, status: undefined, summary: undefined, error: undefined, startedAt: undefined, finishedAt: undefined } : l));
  // Leg 1 starts from the plan it had; later legs get theirs from legFields.
  const base: LegInput = from === 1 ? { ...input, legs: reset, ...legFields(reset[0]!, reset.length, [], {}) } : { ...input, legs: reset };
  const reopened = await setRunLeg(env.DB, ws, run.id, run.leg, { leg: from, status: "requested", input: base, summary: summaryOf(reset) || null, error: null, legStarted: true });
  return continueRun(env, ws, reopened, base, from, { ...deps, throwOnFail: true });
}
