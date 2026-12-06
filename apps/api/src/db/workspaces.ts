import { notFound } from "../lib/errors";

// The workspace row and first-run setup state.

export interface WorkspaceRow {
  id: string;
  name: string;
  created_at: string;
  setup_completed_at: string | null;
}

export async function getWorkspace(db: D1Database, ws: string): Promise<WorkspaceRow> {
  const row = await db.prepare("SELECT id, name, created_at, setup_completed_at FROM workspaces WHERE id = ?").bind(ws).first<WorkspaceRow>();
  if (!row) throw notFound("Workspace");
  return row;
}

export async function renameWorkspace(db: D1Database, ws: string, name: string): Promise<void> {
  await db.prepare("UPDATE workspaces SET name = ? WHERE id = ?").bind(name, ws).run();
}

export async function completeSetup(db: D1Database, ws: string): Promise<void> {
  await db.prepare("UPDATE workspaces SET setup_completed_at = COALESCE(setup_completed_at, ?) WHERE id = ?").bind(new Date().toISOString(), ws).run();
}

/** Counts the setup checklist needs. */
export async function setupCounts(db: D1Database, ws: string): Promise<{ projects: number; accounts: number }> {
  const row = await db
    .prepare(
      `SELECT (SELECT COUNT(*) FROM projects WHERE workspace_id = ?1 AND archived_at IS NULL) AS projects,
              (SELECT COUNT(*) FROM social_accounts a JOIN projects p ON p.id = a.project_id
                 WHERE a.workspace_id = ?1 AND a.active = 1 AND p.archived_at IS NULL) AS accounts`,
    )
    .bind(ws)
    .first<{ projects: number; accounts: number }>();
  return { projects: row?.projects ?? 0, accounts: row?.accounts ?? 0 };
}
