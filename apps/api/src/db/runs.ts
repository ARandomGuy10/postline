import { ulid, type RunUsage } from "@postline/shared";
import type { Env } from "../env";
import { ApiError } from "../lib/errors";
import { RoutineClient, type RoutineKind } from "../lib/routine-client";
import { K } from "../lib/config";
import { getSetting } from "./settings";
import { startLegs } from "../lib/run-legs";
import { completeFor, draftWithEngine, rescoreWithEngine, UsageMeter, weeklyWithEngine, type Complete } from "../lib/ai-engine";

export interface RunRow {
  id: string;
  project_id: string | null;
  kind: RoutineKind;
  status: "requested" | "running" | "done" | "failed";
  session_url: string | null;
  requested_by: string;
  input_json: string | null;
  started_at: string;
  finished_at: string | null;
  summary: string | null;
  error: string | null;
  /** The leg the run is on (1 unless its pipeline has several sessions or code checks). */
  leg: number;
  /** When that leg started; null for runs before legs and for leg 1. */
  leg_started_at: string | null;
  /** What the run used (runUsageSchema), when its engine reported it. Migration 0017. */
  usage_json?: string | null;
}

const ACTIVE_WINDOW_MS = 60 * 60 * 1000;

/**
 * Creates the run row first, then fires the routine with the run id in the
 * payload. Refuses while a run of the same kind and project is still active
 * (younger than an hour), which also stops double clicks starting two runs.
 */
export async function startRun(
  env: Env,
  input: { workspaceId: string; projectId: string | null; kind: RoutineKind; requestedBy: string; payload: Record<string, unknown>; engine?: "routines" },
  client = new RoutineClient(env),
  complete?: Complete,
  meter?: UsageMeter,
): Promise<RunRow> {
  const active = await activeRunOf(env.DB, input.workspaceId, input.kind, input.projectId, typeof input.payload.pipelineId === "string" ? input.payload.pipelineId : null);
  if (active) throw new ApiError(409, "run_active", "A run like this is already going. Wait for it to finish");
  // The cron passes engine "routines" when the owner's computer is offline and the fallback is on.
  const engineName = input.engine ?? (await getSetting(env.DB, input.workspaceId, K.aiEngine));
  const engine = engineName === "anthropic";
  const local = engineName === "local";
  // Routines review every project when none is named; the API engine and the runner do one project per run.
  if ((engine || local) && input.kind === "weekly" && !input.projectId) throw new ApiError(400, "invalid_input", "Pick the project to review");

  const id = ulid();
  const now = new Date().toISOString();
  const legs = Array.isArray(input.payload.legs);
  // Runs with legs remember their engine, so each leg starts the same way the first did.
  const payload = { ...input.payload, kind: input.kind, projectId: input.projectId, runId: id, ...(local ? { engine: "local" } : legs ? { engine: engine ? "anthropic" : "routines" } : {}) };
  await env.DB.prepare(
    `INSERT INTO runs (id, workspace_id, project_id, kind, status, requested_by, input_json, started_at) VALUES (?, ?, ?, ?, 'requested', ?, ?, ?)`,
  )
    .bind(id, input.workspaceId, input.projectId, input.kind, input.requestedBy, JSON.stringify(payload), now)
    .run();

  // A pipeline with several sessions or code checks runs leg by leg (lib/run-legs.ts).
  if (legs) return startLegs(env, input.workspaceId, id, { client, complete, meter });
  if (engine) return runWithEngine(env, id, input, payload, complete, meter);
  // Claude Code on the owner's computer: the run waits as "requested" until the runner claims it.
  if (local) return (await getRun(env.DB, input.workspaceId, id))!;

  try {
    const fired = await client.fire(input.workspaceId, input.kind, payload);
    await env.DB.prepare("UPDATE runs SET session_url = ? WHERE id = ?").bind(fired.sessionUrl, id).run();
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    await env.DB.prepare("UPDATE runs SET status = 'failed', error = ?, finished_at = ? WHERE id = ?").bind(message, now, id).run();
    throw err;
  }
  return (await getRun(env.DB, input.workspaceId, id))!;
}

/**
 * The active run of a pipeline, if any: one at a time per pipeline, so a project's reels and posts
 * pipelines may run side by side. A run with legs to go stays active: its window counts from the
 * leg it is on.
 */
export async function activeRunOf(db: D1Database, ws: string, kind: RoutineKind, projectId: string | null, pipelineId: string | null, exceptId = ""): Promise<string | null> {
  const since = new Date(Date.now() - ACTIVE_WINDOW_MS).toISOString();
  const row = await db
    .prepare(
      `SELECT id FROM runs WHERE workspace_id = ? AND kind = ? AND project_id IS ? AND json_extract(input_json, '$.pipelineId') IS ? AND status IN ('requested','running') AND COALESCE(leg_started_at, started_at) > ? AND id != ? LIMIT 1`,
    )
    .bind(ws, kind, projectId, pipelineId, since, exceptId)
    .first<{ id: string }>();
  return row?.id ?? null;
}

export async function getRun(db: D1Database, ws: string, id: string): Promise<RunRow | null> {
  return db.prepare("SELECT * FROM runs WHERE workspace_id = ? AND id = ?").bind(ws, id).first<RunRow>();
}

export async function listRuns(db: D1Database, ws: string, projectId?: string): Promise<RunRow[]> {
  const stmt = projectId
    ? db.prepare("SELECT * FROM runs WHERE workspace_id = ? AND project_id = ? ORDER BY started_at DESC LIMIT 50").bind(ws, projectId)
    : db.prepare("SELECT * FROM runs WHERE workspace_id = ? ORDER BY started_at DESC LIMIT 50").bind(ws);
  return (await stmt.all<RunRow>()).results;
}

/**
 * Cron: a scheduled run that wasn't queued because nothing could run it (the
 * runner on the owner's computer is offline). Stored as a failed run marked
 * `skipped`, so it shows in the run list, counts for the twice-a-day top-up
 * limit and can be retried, while Today folds it into "Runs can't start".
 */
export async function logSkippedRun(db: D1Database, ws: string, projectId: string, pipelineId: string, reason: string, now = new Date()): Promise<RunRow> {
  const id = ulid();
  const at = now.toISOString();
  const input = JSON.stringify({ kind: "create", projectId, pipelineId, runId: id, skipped: true });
  await db
    .prepare("INSERT INTO runs (id, workspace_id, project_id, kind, status, requested_by, input_json, started_at, finished_at, error) VALUES (?, ?, ?, 'create', 'failed', 'schedule', ?, ?, ?, ?)")
    .bind(id, ws, projectId, input, at, at, reason.slice(0, 500))
    .run();
  return (await getRun(db, ws, id))!;
}

/** Cron: a weekly review that couldn't start. A failed weekly run, so Today shows the reason. */
export async function logSkippedWeekly(db: D1Database, ws: string, projectId: string, reason: string, now = new Date()): Promise<RunRow> {
  const id = ulid();
  const at = now.toISOString();
  await db
    .prepare("INSERT INTO runs (id, workspace_id, project_id, kind, status, requested_by, input_json, started_at, finished_at, error) VALUES (?, ?, ?, 'weekly', 'failed', 'schedule', ?, ?, ?, ?)")
    .bind(id, ws, projectId, JSON.stringify({ kind: "weekly", projectId, runId: id }), at, at, reason.slice(0, 500))
    .run();
  return (await getRun(db, ws, id))!;
}

export interface RunnerQueue { waiting: number; skipped: { project_id: string; pipeline_id: string | null; started_at: string } | null }

/** For Today: runs queued for the owner's computer, and the latest scheduled run skipped because it was offline (last 2 days). */
export async function runnerQueue(db: D1Database, ws: string, projectIds: string[], now = Date.now()): Promise<RunnerQueue> {
  if (!projectIds.length) return { waiting: 0, skipped: null };
  const marks = projectIds.map(() => "?").join(",");
  const [waiting, skipped] = await db.batch([
    db.prepare(`SELECT COUNT(*) AS n FROM runs WHERE workspace_id = ? AND project_id IN (${marks}) AND status = 'requested' AND json_extract(input_json, '$.engine') = 'local'`).bind(ws, ...projectIds),
    db.prepare(
      `SELECT project_id, json_extract(input_json, '$.pipelineId') AS pipeline_id, started_at FROM runs
       WHERE workspace_id = ? AND project_id IN (${marks}) AND status = 'failed' AND json_extract(input_json, '$.skipped') = 1 AND started_at > ?
       ORDER BY started_at DESC LIMIT 1`,
    ).bind(ws, ...projectIds, new Date(now - 2 * 86_400_000).toISOString()),
  ]);
  return {
    waiting: (waiting!.results[0] as { n: number } | undefined)?.n ?? 0,
    skipped: (skipped!.results[0] as RunnerQueue["skipped"] | undefined) ?? null,
  };
}

/** A run a routine started on its own schedule (no row was created for it). */
export async function createScheduledRun(db: D1Database, ws: string, kind: RoutineKind, projectId: string | null, payload: Record<string, unknown> | null = null): Promise<RunRow> {
  const id = ulid();
  const input = payload ? JSON.stringify({ ...payload, kind, projectId, runId: id }) : null;
  await db
    .prepare("INSERT INTO runs (id, workspace_id, project_id, kind, status, requested_by, input_json, started_at) VALUES (?, ?, ?, ?, 'running', 'schedule', ?, ?)")
    .bind(id, ws, projectId, kind, input, new Date().toISOString())
    .run();
  return (await getRun(db, ws, id))!;
}

/** Status report from a routine. Only open runs can change. */
export async function updateRun(
  db: D1Database,
  ws: string,
  id: string,
  patch: { status: "running" | "done" | "failed"; summary?: string; error?: string },
): Promise<RunRow> {
  const finished = patch.status === "running" ? null : new Date().toISOString();
  const res = await db
    .prepare(
      `UPDATE runs SET status = ?, summary = COALESCE(?, summary), error = COALESCE(?, error), finished_at = COALESCE(?, finished_at)
       WHERE workspace_id = ? AND id = ? AND status IN ('requested','running')`,
    )
    .bind(patch.status, patch.summary ?? null, patch.error ?? null, finished, ws, id)
    .run();
  if (!res.meta.changes) throw new ApiError(409, "run_closed", "Run not found or already finished");
  return (await getRun(db, ws, id))!;
}

/**
 * Moves a run with legs: its leg, status, payload (input_json) and outcome in one statement.
 * `from` is the leg the caller read the run on: when another report moved it since, nothing changes (409).
 */
export async function setRunLeg(
  db: D1Database,
  ws: string,
  id: string,
  from: number,
  next: { leg: number; status: RunRow["status"]; input: Record<string, unknown>; summary?: string | null; error?: string | null; sessionUrl?: string | null; legStarted?: boolean },
): Promise<RunRow> {
  const now = new Date().toISOString();
  const closed = next.status === "done" || next.status === "failed";
  const res = await db
    .prepare(
      `UPDATE runs SET leg = ?, status = ?, input_json = ?, summary = ?, error = ?, finished_at = ?,
         leg_started_at = CASE WHEN ? THEN ? ELSE leg_started_at END, session_url = COALESCE(?, session_url)
       WHERE workspace_id = ? AND id = ? AND leg = ?`,
    )
    .bind(next.leg, next.status, JSON.stringify(next.input), next.summary ?? null, next.error ?? null, closed ? now : null, next.legStarted ? 1 : 0, now, next.sessionUrl ?? null, ws, id, from)
    .run();
  if (!res.meta.changes) throw new ApiError(409, "run_closed", "This run moved on in the meantime");
  return (await getRun(db, ws, id))!;
}

export interface RunPostText { id: string; version: number; stage: string; body: string; thread_json: string | null; platform: string | null }

/** A run's posts with what the code checks read: text, thread and the account's platform. Archived posts are left out. */
export async function runPostsToCheck(db: D1Database, ws: string, runId: string): Promise<RunPostText[]> {
  return (
    await db
      .prepare(
        `SELECT p.id, p.version, p.stage, p.body, p.thread_json, a.platform FROM posts p LEFT JOIN social_accounts a ON a.id = p.account_id
         WHERE p.workspace_id = ? AND p.run_id = ? AND p.stage != 'archived' ORDER BY p.created_at LIMIT 50`,
      )
      .bind(ws, runId)
      .all<RunPostText>()
  ).results;
}

/**
 * The runner on the owner's computer asks for the oldest queued run. Claiming
 * is one UPDATE, so two runners can never take the same run.
 */
export async function claimLocalRun(db: D1Database, ws: string): Promise<RunRow | null> {
  return db
    .prepare(
      `UPDATE runs SET status = 'running' WHERE id = (
         SELECT id FROM runs WHERE workspace_id = ? AND status = 'requested' AND json_extract(input_json, '$.engine') = 'local'
         ORDER BY started_at LIMIT 1
       ) AND status = 'requested' RETURNING *`,
    )
    .bind(ws)
    .first<RunRow>();
}

export type RunEventType = "note" | "search" | "fetch" | "api" | "tool" | "error" | "result";
export interface RunEvent { seq: number; at: string; type: RunEventType; text: string; step?: string | null; leg?: number | null }

/** Per run, so one chatty run can't fill the database. */
export const MAX_RUN_EVENTS = 400;

/**
 * Appends events to a run's log, numbering them after the last one. Events past
 * MAX_RUN_EVENTS are dropped; the return value says how many were kept.
 */
export async function addRunEvents(
  db: D1Database,
  ws: string,
  runId: string,
  events: { at: string; type: RunEventType; text: string; step?: string; leg?: number }[],
): Promise<number> {
  const run = await getRun(db, ws, runId);
  if (!run) throw new ApiError(404, "not_found", "Run not found");
  const last = await db.prepare("SELECT COALESCE(MAX(seq), 0) AS n FROM run_events WHERE run_id = ?").bind(runId).first<{ n: number }>();
  const room = Math.max(0, MAX_RUN_EVENTS - (last?.n ?? 0));
  const kept = events.slice(0, room);
  if (!kept.length) return 0;
  const insert = db.prepare("INSERT INTO run_events (run_id, seq, workspace_id, at, type, text, step, leg) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
  await db.batch(kept.map((e, i) => insert.bind(runId, (last?.n ?? 0) + i + 1, ws, e.at, e.type, e.text, e.step ?? null, e.leg ?? run.leg ?? 1)));
  return kept.length;
}

export async function listRunEvents(db: D1Database, ws: string, runId: string): Promise<RunEvent[]> {
  return (
    await db.prepare("SELECT seq, at, type, text, step, leg FROM run_events WHERE workspace_id = ? AND run_id = ? ORDER BY seq").bind(ws, runId).all<RunEvent>()
  ).results;
}

export interface RunPost { id: string; hook: string; score: number | null; created_at: string; updated_at: string }

/** The posts a run wrote, oldest first, so the live run view can show each draft and its score. */
export async function listRunPosts(db: D1Database, ws: string, runId: string): Promise<RunPost[]> {
  return (
    await db
      .prepare("SELECT id, hook, score, created_at, updated_at FROM posts WHERE workspace_id = ? AND run_id = ? ORDER BY created_at LIMIT 24")
      .bind(ws, runId)
      .all<RunPost>()
  ).results;
}

/** How many posts a run created, so a "done" run with nothing to show stands out. */
export async function countRunPosts(db: D1Database, ws: string, runId: string): Promise<number> {
  const row = await db.prepare("SELECT COUNT(*) AS n FROM posts WHERE workspace_id = ? AND run_id = ?").bind(ws, runId).first<{ n: number }>();
  return row?.n ?? 0;
}

/** Cron: a run still "requested" after 2 hours never started properly. Runs across all workspaces. */
export async function timeOutStaleRuns(db: D1Database, now = Date.now()): Promise<number> {
  const cutoff = new Date(now - 2 * 60 * 60 * 1000).toISOString();
  const res = await db
    .prepare("UPDATE runs SET status = 'failed', error = 'Nothing picked this run up within 2 hours', finished_at = ? WHERE status = 'requested' AND COALESCE(leg_started_at, started_at) < ?")
    .bind(new Date(now).toISOString(), cutoff)
    .run();
  return res.meta.changes ?? 0;
}

/**
 * The Anthropic API engine runs inside the request: the person waits while
 * Claude writes (usually under a minute), then sees the result. waitUntil is
 * capped at 30 seconds after the response, too short for a batch of drafts.
 */
async function runWithEngine(
  env: Env,
  id: string,
  input: { workspaceId: string; projectId: string | null; kind: RoutineKind },
  payload: Record<string, unknown>,
  complete?: Complete,
  meter = new UsageMeter(),
): Promise<RunRow> {
  const ws = input.workspaceId;
  try {
    await env.DB.prepare("UPDATE runs SET status = 'running' WHERE id = ?").bind(id).run();
    const llm = complete ?? (await completeFor(env, ws, meter));
    let summary: string;
    if (input.kind === "create") {
      const r = await draftWithEngine(
        env,
        ws,
        { projectId: input.projectId!, runId: id, count: Number(payload.count ?? 6), focus: (payload.focus as string | null) ?? null, plan: (payload.plan as string | null) ?? null },
        llm,
      );
      summary = `${r.drafted} drafted${r.rewritten ? `, ${r.rewritten} rewritten` : ""}, ${r.passed} sent to review. ${r.summary}`.slice(0, 1000);
    } else if (input.kind === "weekly") {
      const r = await weeklyWithEngine(env, ws, { projectId: input.projectId! }, llm);
      summary = `${r.written} ${r.written === 1 ? "learning" : "learnings"} written. ${r.summary}`.slice(0, 1000);
    } else {
      const r = await rescoreWithEngine(env, ws, String(payload.postId), llm);
      summary = `Scored ${r.total}${r.promoted ? ", sent to review" : ""}`;
    }
    await env.DB.prepare("UPDATE runs SET status = 'done', summary = ?, finished_at = ?, usage_json = ? WHERE id = ?").bind(summary, new Date().toISOString(), usageJson(meter), id).run();
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    // A failed run still used what it used.
    await env.DB.prepare("UPDATE runs SET status = 'failed', error = ?, finished_at = ?, usage_json = ? WHERE id = ?").bind(message, new Date().toISOString(), usageJson(meter), id).run();
    throw err;
  }
  return (await getRun(env.DB, ws, id))!;
}

const usageJson = (meter: UsageMeter): string | null => {
  const u = meter.toUsage();
  return u ? JSON.stringify(u) : null;
};

/**
 * What a run used, reported by the runner after Claude Code ends (Claude
 * usually closes the run itself first, so this works on closed runs too).
 * A later report replaces an earlier one.
 */
export async function setRunUsage(db: D1Database, ws: string, id: string, usage: RunUsage): Promise<void> {
  const res = await db.prepare("UPDATE runs SET usage_json = ? WHERE workspace_id = ? AND id = ?").bind(JSON.stringify(usage), ws, id).run();
  if (!res.meta.changes) throw new ApiError(404, "not_found", "Run not found");
}

/** True when the project had a research run started since `since`. */
export async function createRunSince(db: D1Database, projectId: string, pipelineId: string, since: Date): Promise<boolean> {
  return !!(await db.prepare("SELECT 1 FROM runs WHERE project_id = ? AND kind = 'create' AND json_extract(input_json, '$.pipelineId') IS ? AND started_at > ? LIMIT 1").bind(projectId, pipelineId, since.toISOString()).first());
}
