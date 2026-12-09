import { BUILTIN_SKILLS, builtinSkill, ulid, type Skill, type SkillInput, type SkillLookup } from "@postline/shared";

// The owner's skills (migration 0011). Built-in skills come from
// packages/shared and are merged in here, so callers see one list.

interface SkillRow {
  id: string;
  name: string;
  description: string;
  body: string;
  source_url: string | null;
  created_at: string;
  updated_at: string;
}

export type SkillOut = Skill & { createdAt: string | null; updatedAt: string | null };

const out = (r: SkillRow): SkillOut => ({ id: r.id, name: r.name, description: r.description, body: r.body, builtIn: false, sourceUrl: r.source_url, createdAt: r.created_at, updatedAt: r.updated_at });
const builtin = (s: Skill): SkillOut => ({ ...s, sourceUrl: null, createdAt: null, updatedAt: null });

const COLS = "id, name, description, body, source_url, created_at, updated_at";

/** Built-in skills first (in their own order), then the owner's by name. */
export async function listSkills(db: D1Database, ws: string): Promise<SkillOut[]> {
  const { results } = await db.prepare(`SELECT ${COLS} FROM skills WHERE workspace_id = ? ORDER BY name COLLATE NOCASE`).bind(ws).all<SkillRow>();
  return [...BUILTIN_SKILLS.map(builtin), ...results.map(out)];
}

export async function getSkill(db: D1Database, ws: string, id: string): Promise<SkillOut | null> {
  const b = builtinSkill(id);
  if (b) return builtin(b);
  const row = await db.prepare(`SELECT ${COLS} FROM skills WHERE workspace_id = ? AND id = ?`).bind(ws, id).first<SkillRow>();
  return row ? out(row) : null;
}

export async function countSkills(db: D1Database, ws: string): Promise<number> {
  const r = await db.prepare("SELECT COUNT(*) AS n FROM skills WHERE workspace_id = ?").bind(ws).first<{ n: number }>();
  return r?.n ?? 0;
}

export async function addSkill(db: D1Database, ws: string, input: SkillInput, sourceUrl: string | null): Promise<SkillOut> {
  const now = new Date().toISOString();
  const row: SkillRow = { id: ulid(), name: input.name, description: input.description, body: input.body, source_url: sourceUrl, created_at: now, updated_at: now };
  await db
    .prepare("INSERT INTO skills (id, workspace_id, name, description, body, source_url, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .bind(row.id, ws, row.name, row.description, row.body, row.source_url, row.created_at, row.updated_at)
    .run();
  return out(row);
}

export async function updateSkill(db: D1Database, ws: string, id: string, patch: Partial<SkillInput>): Promise<SkillOut | null> {
  const cur = await db.prepare(`SELECT ${COLS} FROM skills WHERE workspace_id = ? AND id = ?`).bind(ws, id).first<SkillRow>();
  if (!cur) return null;
  const next: SkillRow = { ...cur, name: patch.name ?? cur.name, description: patch.description ?? cur.description, body: patch.body ?? cur.body, updated_at: new Date().toISOString() };
  await db.prepare("UPDATE skills SET name = ?, description = ?, body = ?, updated_at = ? WHERE workspace_id = ? AND id = ?").bind(next.name, next.description, next.body, next.updated_at, ws, id).run();
  return out(next);
}

export async function deleteSkill(db: D1Database, ws: string, id: string): Promise<boolean> {
  const r = await db.prepare("DELETE FROM skills WHERE workspace_id = ? AND id = ?").bind(ws, id).run();
  return (r.meta.changes ?? 0) > 0;
}

/** A lookup over built-in and the workspace's skills, for building a run plan or checking a pipeline. */
export async function skillLookup(db: D1Database, ws: string): Promise<SkillLookup & { has: (id: string) => boolean }> {
  const all = await listSkills(db, ws);
  const byId = new Map(all.map((s) => [s.id, s]));
  const find = ((id: string) => byId.get(id)) as SkillLookup & { has: (id: string) => boolean };
  find.has = (id) => byId.has(id);
  return find;
}
