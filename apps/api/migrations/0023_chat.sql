-- The Claude chat (drawer on laptops, Claude tab on phones). Each request is a
-- chat job the runner on the owner's computer claims and does with Claude Code on
-- the owner's own plan, through Postline's MCP tools and a short-lived agent
-- token made for that job only. chat_actions are what it changed (an edit, a
-- saved rule, a run it started), so the app can show them as cards with Undo.
-- Only adds.
CREATE TABLE chat_jobs (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL,
  project_id TEXT,
  screen TEXT,
  post_id TEXT,
  text TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'queued', -- queued, running, done, failed, stopped
  activity TEXT,
  reply TEXT,
  next_json TEXT,
  error TEXT,
  token_id TEXT,
  created_at TEXT NOT NULL,
  started_at TEXT,
  finished_at TEXT,
  cleared_at TEXT
);
CREATE INDEX idx_chat_jobs_ws ON chat_jobs(workspace_id, status, created_at);

CREATE TABLE chat_actions (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL,
  job_id TEXT NOT NULL,
  kind TEXT NOT NULL, -- edit, move, rule, run, note, post
  ref_id TEXT NOT NULL,
  project_id TEXT,
  before_json TEXT,
  after_json TEXT,
  undone_at TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX idx_chat_actions_job ON chat_actions(workspace_id, job_id);

-- A chat job's own token: hidden from Settings > Agents, revoked when the job ends.
ALTER TABLE agent_tokens ADD COLUMN chat_job_id TEXT;
