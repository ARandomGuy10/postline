-- Pipeline history: the last saves of each pipeline (PIPELINE_HISTORY_MAX, 10),
-- who saved them ("me" or "agent:<token name>") and whether it was a save, a
-- restore or the state before history started. Older rows are dropped by the
-- save that pushes them out. Only adds a table.
CREATE TABLE pipeline_versions (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL REFERENCES workspaces(id),
  project_id TEXT NOT NULL REFERENCES projects(id),
  pipeline_id TEXT NOT NULL,
  pipeline_json TEXT NOT NULL,
  action TEXT NOT NULL CHECK (action IN ('save','restore','before')),
  saved_by TEXT,
  -- For a restore: the version it put back.
  restored_from TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX idx_pipeline_versions ON pipeline_versions(workspace_id, project_id, pipeline_id, created_at);
