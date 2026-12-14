-- The library (redesign phase 3): a catalogue of the owner's own photos and
-- videos. library_roots are folders on the owner's computer that the runner
-- scans (queued, working, done, failed). library_items are the files it found:
-- text and a small JPEG thumbnail only (data URL, about 40 KB), never the file,
-- so nothing goes to R2. file_key is the runner's hash of path, size and
-- modified time, so a rescan only describes new files. duration, transcript and
-- moments (timed lines, JSON) are kept for cutting reels later. Only adds.
CREATE TABLE library_roots (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL REFERENCES workspaces(id),
  path TEXT NOT NULL,
  created_at TEXT NOT NULL,
  scan_status TEXT NOT NULL DEFAULT 'queued',
  scan_claimed_at TEXT,
  scanned_at TEXT,
  scan_error TEXT,
  files_found INTEGER NOT NULL DEFAULT 0,
  files_left INTEGER NOT NULL DEFAULT 0,
  UNIQUE (workspace_id, path)
);

CREATE TABLE library_items (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL REFERENCES workspaces(id),
  root_id TEXT NOT NULL REFERENCES library_roots(id),
  file_key TEXT NOT NULL,
  path TEXT NOT NULL,
  kind TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  tags_json TEXT NOT NULL DEFAULT '[]',
  folder TEXT,
  taken_at TEXT,
  duration_s REAL,
  width INTEGER,
  height INTEGER,
  bytes INTEGER,
  transcript TEXT,
  moments_json TEXT,
  thumb TEXT,
  status TEXT NOT NULL DEFAULT 'review',
  duplicate_of TEXT,
  used_at TEXT,
  used_post_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (workspace_id, file_key)
);
CREATE INDEX idx_library_items_ws ON library_items(workspace_id, status, taken_at);
CREATE INDEX idx_library_items_root ON library_items(workspace_id, root_id);
CREATE INDEX idx_library_items_folder ON library_items(workspace_id, folder);
CREATE INDEX idx_library_items_size ON library_items(workspace_id, bytes);
