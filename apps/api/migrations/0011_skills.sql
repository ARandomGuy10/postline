-- The owner's own skills: SKILL.md text pasted or imported from a link, which
-- pipeline steps can follow (cfg.skillIds). Postline's built-in skills live in
-- packages/shared/src/skills.ts, not here. Only adds.
CREATE TABLE skills (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL REFERENCES workspaces(id),
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL,
  source_url TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX idx_skills_workspace ON skills(workspace_id, name);
