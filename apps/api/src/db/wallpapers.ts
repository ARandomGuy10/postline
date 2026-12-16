// The owner's own wallpaper: one row per workspace (see migration 0022).

export interface WallpaperInfo { v: string; hue: number | null }

/** Version (the save time, used as a cache key) and Auto-accent hue, or null when none is uploaded. */
export async function wallpaperInfo(db: D1Database, ws: string): Promise<WallpaperInfo | null> {
  const r = await db.prepare("SELECT hue, updated_at FROM wallpapers WHERE workspace_id = ?").bind(ws).first<{ hue: number | null; updated_at: string }>();
  return r ? { v: r.updated_at, hue: r.hue } : null;
}

/** The picture as a data URL, or null. */
export async function wallpaperData(db: D1Database, ws: string): Promise<string | null> {
  const r = await db.prepare("SELECT data FROM wallpapers WHERE workspace_id = ?").bind(ws).first<{ data: string }>();
  return r?.data ?? null;
}

export async function putWallpaper(db: D1Database, ws: string, data: string, hue: number | null): Promise<WallpaperInfo> {
  const at = new Date().toISOString();
  await db
    .prepare(
      `INSERT INTO wallpapers (workspace_id, data, hue, updated_at) VALUES (?, ?, ?, ?)
       ON CONFLICT (workspace_id) DO UPDATE SET data = excluded.data, hue = excluded.hue, updated_at = excluded.updated_at`,
    )
    .bind(ws, data, hue, at)
    .run();
  return { v: at, hue };
}

export async function deleteWallpaper(db: D1Database, ws: string): Promise<void> {
  await db.prepare("DELETE FROM wallpapers WHERE workspace_id = ?").bind(ws).run();
}
