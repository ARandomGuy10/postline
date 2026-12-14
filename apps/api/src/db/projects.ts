import { notFound } from "../lib/errors";
import { freshNotes } from "./notes";

// Projects and social accounts. Every query is scoped to one workspace.

export interface ProjectRow {
  id: string;
  name: string;
  slug: string;
  accent: string;
  rules_json: string;
  score_threshold: number;
  pipeline_json: string | null;
  created_at: string;
}

const COLS = "id, name, slug, accent, rules_json, score_threshold, pipeline_json, created_at";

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

/** The account's platform when it exists in this workspace and belongs to the project, else null. */
export async function accountPlatform(db: D1Database, ws: string, accountId: string, projectId: string): Promise<string | null> {
  const row = await db
    .prepare("SELECT platform FROM social_accounts WHERE workspace_id = ? AND id = ? AND project_id = ? AND active = 1")
    .bind(ws, accountId, projectId)
    .first<{ platform: string }>();
  return row?.platform ?? null;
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
    notes: await freshNotes(db, ws, projectId),
    accounts: accounts!.results,
    recentPosted: recent!.results,
    openPosts: open!.results,
    sentBack: sentBack!.results,
    learnings: learnings!.results,
  };
}

export interface AccountRow {
  id: string;
  project_id: string;
  platform: string;
  handle: string;
  scheduler_channel_id: string | null;
  active: number;
  created_at: string;
}

const ACCOUNT_COLS = "id, project_id, platform, handle, scheduler_channel_id, active, created_at";

/** A slug free across all workspaces (the column is globally unique): name, name-2, name-3... */
async function freeSlug(db: D1Database, name: string): Promise<string> {
  const base =
    name
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "project";
  const { results } = await db
    .prepare("SELECT slug FROM projects WHERE slug = ? OR slug LIKE ?")
    .bind(base, `${base}-%`)
    .all<{ slug: string }>();
  const taken = new Set(results.map((r) => r.slug));
  if (!taken.has(base)) return base;
  for (let i = 2; ; i++) if (!taken.has(`${base}-${i}`)) return `${base}-${i}`;
}

export async function createProject(
  db: D1Database,
  ws: string,
  input: { id: string; name: string; accent?: string; rulesJson: string; scoreThreshold: number },
): Promise<ProjectRow> {
  const count = await db.prepare("SELECT COUNT(*) AS n FROM projects WHERE workspace_id = ?").bind(ws).first<{ n: number }>();
  const accent = input.accent ?? `accent-${((count?.n ?? 0) % 5) + 1}`;
  await db
    .prepare(
      "INSERT INTO projects (id, workspace_id, name, slug, accent, rules_json, score_threshold, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .bind(input.id, ws, input.name, await freeSlug(db, input.name), accent, input.rulesJson, input.scoreThreshold, new Date().toISOString())
    .run();
  return projectBy(db, ws, input.id);
}

export async function updateProject(
  db: D1Database,
  ws: string,
  id: string,
  patch: { name?: string; accent?: string; rulesJson?: string; scoreThreshold?: number },
): Promise<ProjectRow> {
  await projectBy(db, ws, id);
  await db
    .prepare(
      `UPDATE projects SET name = COALESCE(?, name), accent = COALESCE(?, accent), rules_json = COALESCE(?, rules_json),
         score_threshold = COALESCE(?, score_threshold) WHERE workspace_id = ? AND id = ?`,
    )
    .bind(patch.name ?? null, patch.accent ?? null, patch.rulesJson ?? null, patch.scoreThreshold ?? null, ws, id)
    .run();
  return projectBy(db, ws, id);
}

export async function setPipeline(db: D1Database, ws: string, id: string, pipelineJson: string): Promise<void> {
  await db.prepare("UPDATE projects SET pipeline_json = ? WHERE workspace_id = ? AND id = ?").bind(pipelineJson, ws, id).run();
}

/** Every active project in every workspace with a saved pipeline, for the hourly cron, which checks each pipeline's schedule and top-up. */
export async function scheduledProjects(db: D1Database): Promise<{ id: string; workspace_id: string; pipeline_json: string }[]> {
  return (
    await db
      .prepare(
        // shortcut: reads every saved pipeline each hour; filter in SQL (a pipelines table) when hosted with many workspaces.
        "SELECT id, workspace_id, pipeline_json FROM projects WHERE archived_at IS NULL AND pipeline_json IS NOT NULL",
      )
      .all<{ id: string; workspace_id: string; pipeline_json: string }>()
  ).results;
}

/**
 * About how many days of posts a pipeline has lined up: its posts waiting for
 * review, approved, or scheduled from now on, divided by what the project's
 * accounts post a day (the cadence). Rough on purpose: it only decides when to
 * top up. Each pipeline counts only the posts it made (posts.pipeline_id), so a
 * Reels pipeline still tops up while text posts fill the calendar. Posts made
 * before that column was set count for every pipeline whose writing step
 * drafts their format.
 */
export async function daysCovered(
  db: D1Database,
  ws: string,
  projectId: string,
  pipeline: { id: string; formats: string[] },
  now: Date,
): Promise<number> {
  const formats = pipeline.formats.length ? pipeline.formats : [""];
  const row = await db
    .prepare(
      `SELECT p.rules_json,
        (SELECT COUNT(*) FROM social_accounts a WHERE a.project_id = p.id AND a.active = 1) AS accounts,
        (SELECT COUNT(*) FROM posts x WHERE x.project_id = p.id AND x.output = 'post'
          AND (x.pipeline_id = ? OR (x.pipeline_id IS NULL AND x.format IN (${formats.map(() => "?").join(",")})))
          AND (x.stage IN ('review','approved') OR (x.stage = 'scheduled' AND (x.scheduled_at IS NULL OR x.scheduled_at >= ?)))) AS lined_up
       FROM projects p WHERE p.workspace_id = ? AND p.id = ?`,
    )
    .bind(pipeline.id, ...formats, now.toISOString(), ws, projectId)
    .first<{ rules_json: string; accounts: number; lined_up: number }>();
  if (!row) return 0;
  const perDay = Math.max(1, Number((JSON.parse(row.rules_json) as { cadence?: { perDay?: number } }).cadence?.perDay ?? 1)) * Math.max(1, row.accounts);
  return Math.floor(row.lined_up / perDay);
}

/** Archived projects drop out of every list; their posts and history stay. */
export async function archiveProject(db: D1Database, ws: string, id: string): Promise<void> {
  await projectBy(db, ws, id);
  await db.prepare("UPDATE projects SET archived_at = ? WHERE workspace_id = ? AND id = ?").bind(new Date().toISOString(), ws, id).run();
}

export async function listAccounts(db: D1Database, ws: string, projectId?: string): Promise<AccountRow[]> {
  const sql = `SELECT a.${ACCOUNT_COLS.split(", ").join(", a.")} FROM social_accounts a JOIN projects p ON p.id = a.project_id
     WHERE a.workspace_id = ? AND a.active = 1 AND p.archived_at IS NULL ${projectId ? "AND a.project_id = ?" : ""} ORDER BY a.created_at`;
  const stmt = projectId ? db.prepare(sql).bind(ws, projectId) : db.prepare(sql).bind(ws);
  return (await stmt.all<AccountRow>()).results;
}

export async function getAccount(db: D1Database, ws: string, id: string): Promise<AccountRow> {
  const row = await db.prepare(`SELECT ${ACCOUNT_COLS} FROM social_accounts WHERE workspace_id = ? AND id = ? AND active = 1`).bind(ws, id).first<AccountRow>();
  if (!row) throw notFound("Account");
  return row;
}

/** True when the project already has an active account with this platform and handle. */
export async function accountExists(db: D1Database, ws: string, projectId: string, platform: string, handle: string): Promise<boolean> {
  const row = await db
    .prepare("SELECT 1 FROM social_accounts WHERE workspace_id = ? AND project_id = ? AND platform = ? AND lower(handle) = lower(?) AND active = 1")
    .bind(ws, projectId, platform, handle)
    .first();
  return !!row;
}

export async function createAccount(
  db: D1Database,
  ws: string,
  input: { id: string; projectId: string; platform: string; handle: string; schedulerChannelId: string | null },
): Promise<AccountRow> {
  await db
    .prepare(
      "INSERT INTO social_accounts (id, workspace_id, project_id, platform, handle, scheduler_channel_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
    )
    .bind(input.id, ws, input.projectId, input.platform, input.handle, input.schedulerChannelId, new Date().toISOString())
    .run();
  return getAccount(db, ws, input.id);
}

export async function updateAccount(
  db: D1Database,
  ws: string,
  id: string,
  patch: { handle?: string; schedulerChannelId?: string | null },
): Promise<AccountRow> {
  await getAccount(db, ws, id);
  const sets: string[] = [];
  const binds: unknown[] = [];
  if (patch.handle !== undefined) {
    sets.push("handle = ?");
    binds.push(patch.handle);
  }
  if (patch.schedulerChannelId !== undefined) {
    sets.push("scheduler_channel_id = ?");
    binds.push(patch.schedulerChannelId);
  }
  if (sets.length) await db.prepare(`UPDATE social_accounts SET ${sets.join(", ")} WHERE workspace_id = ? AND id = ?`).bind(...binds, ws, id).run();
  return getAccount(db, ws, id);
}

/** Accounts are switched off, not deleted, so old posts keep their account. */
export async function removeAccount(db: D1Database, ws: string, id: string): Promise<void> {
  await getAccount(db, ws, id);
  await db.prepare("UPDATE social_accounts SET active = 0 WHERE workspace_id = ? AND id = ?").bind(ws, id).run();
}
