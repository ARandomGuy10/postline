// Per-workspace settings (scheduler choice, AI engine, and later their keys).
// Secret values will be encrypted by the Worker before they reach this table;
// rows marked secret are never returned to the browser.

export interface SettingRow {
  key: string;
  value: string;
  secret: number;
  updated_at: string;
}

export async function getSetting(db: D1Database, ws: string, key: string): Promise<string | null> {
  const row = await db.prepare("SELECT value FROM settings WHERE workspace_id = ? AND key = ?").bind(ws, key).first<{ value: string }>();
  return row?.value ?? null;
}

/** Non-secret settings only, safe to send to the browser. */
export async function publicSettings(db: D1Database, ws: string): Promise<Record<string, string>> {
  const { results } = await db.prepare("SELECT key, value FROM settings WHERE workspace_id = ? AND secret = 0").bind(ws).all<{ key: string; value: string }>();
  return Object.fromEntries(results.map((r) => [r.key, r.value]));
}

export async function putSetting(db: D1Database, ws: string, key: string, value: string, secret = false): Promise<void> {
  await db
    .prepare(
      `INSERT INTO settings (workspace_id, key, value, secret, updated_at) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT (workspace_id, key) DO UPDATE SET value = excluded.value, secret = excluded.secret, updated_at = excluded.updated_at`,
    )
    .bind(ws, key, value, secret ? 1 : 0, new Date().toISOString())
    .run();
}

/** Every setting name in the workspace; secret values replaced by "" so they never leave the Worker. */
export async function settingsFor(db: D1Database, ws: string): Promise<Record<string, string>> {
  const { results } = await db
    .prepare("SELECT key, CASE WHEN secret = 1 THEN '' ELSE value END AS value FROM settings WHERE workspace_id = ?")
    .bind(ws)
    .all<{ key: string; value: string }>();
  return Object.fromEntries(results.map((r) => [r.key, r.value]));
}

export async function deleteSetting(db: D1Database, ws: string, key: string): Promise<void> {
  await db.prepare("DELETE FROM settings WHERE workspace_id = ? AND key = ?").bind(ws, key).run();
}

/** Workspaces where a setting has this value, for the cron. */
export async function workspacesWith(db: D1Database, key: string, value: string): Promise<string[]> {
  const { results } = await db.prepare("SELECT workspace_id FROM settings WHERE key = ? AND value = ?").bind(key, value).all<{ workspace_id: string }>();
  return results.map((r) => r.workspace_id);
}
