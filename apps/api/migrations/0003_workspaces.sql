-- Every row belongs to a workspace. Self-hosted installs have exactly one
-- ('default'); hosted SaaS later gives each customer their own.
-- No REFERENCES on the added columns: SQLite only allows a foreign key on
-- ALTER TABLE ADD COLUMN when the default is NULL.

CREATE TABLE workspaces (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL
);
INSERT INTO workspaces (id, name, created_at) VALUES ('default', 'Default', '2026-12-06T00:00:00.000Z');

ALTER TABLE projects ADD COLUMN workspace_id TEXT NOT NULL DEFAULT 'default';
ALTER TABLE social_accounts ADD COLUMN workspace_id TEXT NOT NULL DEFAULT 'default';
ALTER TABLE runs ADD COLUMN workspace_id TEXT NOT NULL DEFAULT 'default';
ALTER TABLE posts ADD COLUMN workspace_id TEXT NOT NULL DEFAULT 'default';
ALTER TABLE learnings ADD COLUMN workspace_id TEXT NOT NULL DEFAULT 'default';

CREATE INDEX idx_projects_ws ON projects(workspace_id, archived_at);
CREATE INDEX idx_accounts_ws ON social_accounts(workspace_id, project_id);
CREATE INDEX idx_runs_ws ON runs(workspace_id, started_at);
CREATE INDEX idx_posts_ws_stage ON posts(workspace_id, stage);
CREATE INDEX idx_learnings_ws ON learnings(workspace_id, project_id);

-- Per-workspace settings (scheduler choice, AI engine, keys). Values that are
-- secret are stored encrypted by the Worker; `secret` marks them so they are
-- never returned to the browser.
CREATE TABLE settings (
  workspace_id TEXT NOT NULL REFERENCES workspaces(id),
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  secret INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (workspace_id, key)
);
