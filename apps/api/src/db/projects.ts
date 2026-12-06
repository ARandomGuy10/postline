import { notFound } from "../lib/errors";

// Projects and social accounts. Every query is scoped to one workspace.

export interface ProjectRow {
  id: string;
  name: string;
  slug: string;
  accent: string;
  rules_json: string;
  score_threshold: number;
  created_at: string;
}

const COLS = "id, name, slug, accent, rules_json, score_threshold, created_at";

export async function listProjects(db: D1Database, ws: string): Promise<ProjectRow[]> {
  return (
    await db.prepare(`SELECT ${COLS} FROM projects WHERE workspace_id = ? AND archived_at IS NULL ORDER BY created_at`).bind(ws).all<ProjectRow>()
  ).results;
}

/** An active project by id or slug, or 404. */
export async function projectBy(db: D1Database, ws: string, idOrSlug: string): Promise<ProjectRow> {
  const p = await db
    .prepare(`SELECT ${COLS} FROM projects WHERE workspace_id = ? AND (id = ? OR slug = ?) AND archived_at IS NULL`)
    .bind(ws, idOrSlug, idOrSlug)
    .first<ProjectRow>();
  if (!p) throw notFound("Project");
  return p;
}

/** True when the account exists in this workspace and belongs to the project. */
export async function accountInProject(db: D1Database, ws: string, accountId: string, projectId: string): Promise<boolean> {
  const row = await db
    .prepare("SELECT 1 FROM social_accounts WHERE workspace_id = ? AND id = ? AND project_id = ?")
    .bind(ws, accountId, projectId)
    .first();
  return !!row;
}

/** Everything a routine needs to write for a project. */
export async function agentContext(db: D1Database, ws: string, projectId: string) {
  const [accounts, recent, open, sentBack, learnings] = await db.batch([
    db.prepare("SELECT id, platform, handle, active FROM social_accounts WHERE workspace_id = ? AND project_id = ? AND active = 1").bind(ws, projectId),
    db
      .prepare(
        `SELECT p.id, p.format, p.hook, p.body, p.score, p.posted_at,
                m.impressions, m.likes, m.reposts, m.replies, m.clicks
         FROM posts p
         LEFT JOIN metrics m ON m.post_id = p.id AND m.captured_at = (SELECT MAX(captured_at) FROM metrics WHERE post_id = p.id)
         WHERE p.workspace_id = ? AND p.project_id = ? AND p.stage = 'posted' ORDER BY p.posted_at DESC LIMIT 30`,
      )
      .bind(ws, projectId),
    db
      .prepare(
        "SELECT id, stage, format, hook FROM posts WHERE workspace_id = ? AND project_id = ? AND stage IN ('research','scored','review','approved','scheduled') ORDER BY updated_at DESC LIMIT 50",
      )
      .bind(ws, projectId),
    db
      .prepare(
        "SELECT id, version, format, hook, body, review_note FROM posts WHERE workspace_id = ? AND project_id = ? AND stage = 'draft' AND review_note IS NOT NULL ORDER BY updated_at",
      )
      .bind(ws, projectId),
    db
      .prepare("SELECT week_of, insight, evidence_json FROM learnings WHERE workspace_id = ? AND project_id = ? ORDER BY week_of DESC, created_at DESC LIMIT 10")
      .bind(ws, projectId),
  ]);
  return {
    accounts: accounts!.results,
    recentPosted: recent!.results,
    openPosts: open!.results,
    sentBack: sentBack!.results,
    learnings: learnings!.results,
  };
}
