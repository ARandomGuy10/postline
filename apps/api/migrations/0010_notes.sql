-- The owner's own raw material: things they did, saw or think, as short notes
-- or links. A "From your notes" step builds posts on them, so drafts carry a
-- real take instead of what any AI could write. Only adds.
CREATE TABLE notes (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL REFERENCES workspaces(id),
  project_id TEXT NOT NULL REFERENCES projects(id),
  body TEXT NOT NULL,
  url TEXT,
  created_at TEXT NOT NULL,
  -- Set when a draft used the note; the first post that used it.
  used_at TEXT,
  used_post_id TEXT,
  archived_at TEXT
);
CREATE INDEX idx_notes_project ON notes(workspace_id, project_id, created_at);
