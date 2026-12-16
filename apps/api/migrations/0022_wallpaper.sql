-- The owner's own wallpaper for the Appearance wallpaper styles: one per
-- workspace, a JPEG data URL the browser shrank first (at most ~1.1 MB), kept in
-- D1 so it needs no R2. hue is the colour the Auto accent takes from it (0-359,
-- NULL for a grey photo). Only adds.
CREATE TABLE wallpapers (
  workspace_id TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  hue INTEGER,
  updated_at TEXT NOT NULL
);
