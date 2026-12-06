import { ulid } from "@postline/shared";
import type { Env } from "../env";
import { ApiError } from "../lib/errors";
import { RoutineClient, type RoutineKind } from "../lib/routine-client";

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
}

const ACTIVE_WINDOW_MS = 60 * 60 * 1000;

/**
 * Creates the run row first, then fires the routine with the run id in the
 * payload. Refuses while a run of the same kind and project is still active
 * (younger than an hour), which also stops double clicks starting two runs.
 */
export async function startRun(
  env: Env,
  input: { projectId: string | null; kind: RoutineKind; requestedBy: string; payload: Record<string, unknown> },
  client = new RoutineClient(env),
): Promise<RunRow> {
  const since = new Date(Date.now() - ACTIVE_WINDOW_MS).toISOString();
  const active = await env.DB.prepare(
    `SELECT id FROM runs WHERE kind = ? AND project_id IS ? AND status IN ('requested','running') AND started_at > ? LIMIT 1`,
  )
    .bind(input.kind, input.projectId, since)
    .first();
  if (active) throw new ApiError(409, "run_active", "A run like this is already going. Wait for it to finish");

  const id = ulid();
  const now = new Date().toISOString();
  const payload = { ...input.payload, kind: input.kind, projectId: input.projectId, runId: id };
  await env.DB.prepare(
    `INSERT INTO runs (id, project_id, kind, status, requested_by, input_json, started_at) VALUES (?, ?, ?, 'requested', ?, ?, ?)`,
  )
    .bind(id, input.projectId, input.kind, input.requestedBy, JSON.stringify(payload), now)
    .run();

  try {
    const fired = await client.fire(input.kind, payload);
    await env.DB.prepare("UPDATE runs SET session_url = ? WHERE id = ?").bind(fired.sessionUrl, id).run();
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    await env.DB.prepare("UPDATE runs SET status = 'failed', error = ?, finished_at = ? WHERE id = ?").bind(message, now, id).run();
    throw err;
  }
  return (await env.DB.prepare("SELECT * FROM runs WHERE id = ?").bind(id).first<RunRow>())!;
}
