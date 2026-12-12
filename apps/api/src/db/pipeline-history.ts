import { PIPELINE_HISTORY_MAX, ulid, type Pipeline, type PipelineVersionAction } from "@postline/shared";

// Pipeline history (migration 0016): the last PIPELINE_HISTORY_MAX saves of each
// pipeline, written in the same batch as the save itself.

export interface PipelineVersionRow {
  id: string;
  pipeline_id: string;
  pipeline_json: string;
  action: PipelineVersionAction;
  saved_by: string | null;
  restored_from: string | null;
  created_at: string;
}

const COLS = "id, pipeline_id, pipeline_json, action, saved_by, restored_from, created_at";

/**
 * Saves all of a project's pipelines (`pipelinesJson`, from writePipelines) and
 * records `version` in that pipeline's history, in one batch. When the
 * pipeline has no history yet, `previous` (how it was before this save) goes in
 * first as a "before" version, so the first tracked save can be undone too.
 * Versions past the newest PIPELINE_HISTORY_MAX are dropped.
 */
export async function savePipelinesWithHistory(
  db: D1Database,
  ws: string,
  projectId: string,
  pipelinesJson: string,
  version: { pipeline: Pipeline; previous: Pipeline | null; action: Exclude<PipelineVersionAction, "before">; savedBy: string; restoredFrom?: string | null },
  now = new Date(),
): Promise<string> {
  const pid = version.pipeline.id;
  const id = ulid();
  // A "before" row sorts just before the save it was taken for.
  const at = now.toISOString();
  const before = new Date(now.getTime() - 1).toISOString();
  const stmts = [db.prepare("UPDATE projects SET pipeline_json = ? WHERE workspace_id = ? AND id = ?").bind(pipelinesJson, ws, projectId)];
  if (version.previous) {
    stmts.push(
      db
        .prepare(
          `INSERT INTO pipeline_versions (id, workspace_id, project_id, pipeline_id, pipeline_json, action, saved_by, created_at)
           SELECT ?, ?, ?, ?, ?, 'before', NULL, ?
           WHERE NOT EXISTS (SELECT 1 FROM pipeline_versions WHERE workspace_id = ? AND project_id = ? AND pipeline_id = ?)`,
        )
        .bind(ulid(), ws, projectId, pid, JSON.stringify(version.previous), before, ws, projectId, pid),
    );
  }
  stmts.push(
    db
      .prepare("INSERT INTO pipeline_versions (id, workspace_id, project_id, pipeline_id, pipeline_json, action, saved_by, restored_from, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(id, ws, projectId, pid, JSON.stringify(version.pipeline), version.action, version.savedBy, version.restoredFrom ?? null, at),
    db
      .prepare(
        `DELETE FROM pipeline_versions WHERE workspace_id = ? AND project_id = ? AND pipeline_id = ? AND id NOT IN (
           SELECT id FROM pipeline_versions WHERE workspace_id = ? AND project_id = ? AND pipeline_id = ? ORDER BY created_at DESC, id DESC LIMIT ?
         )`,
      )
      .bind(ws, projectId, pid, ws, projectId, pid, PIPELINE_HISTORY_MAX),
  );
  await db.batch(stmts);
  return id;
}

/** A pipeline's versions, newest first. */
export async function listPipelineVersions(db: D1Database, ws: string, projectId: string, pipelineId: string): Promise<PipelineVersionRow[]> {
  return (
    await db
      .prepare(`SELECT ${COLS} FROM pipeline_versions WHERE workspace_id = ? AND project_id = ? AND pipeline_id = ? ORDER BY created_at DESC, id DESC LIMIT ?`)
      .bind(ws, projectId, pipelineId, PIPELINE_HISTORY_MAX)
      .all<PipelineVersionRow>()
  ).results;
}

export async function getPipelineVersion(db: D1Database, ws: string, projectId: string, pipelineId: string, id: string): Promise<PipelineVersionRow | null> {
  return db
    .prepare(`SELECT ${COLS} FROM pipeline_versions WHERE workspace_id = ? AND project_id = ? AND pipeline_id = ? AND id = ?`)
    .bind(ws, projectId, pipelineId, id)
    .first<PipelineVersionRow>();
}
