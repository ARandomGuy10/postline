-- Postline schema. D1 is SQLite: TEXT ids (ULIDs), ISO 8601 UTC timestamps.

CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  accent TEXT NOT NULL DEFAULT 'accent-1',
  rules_json TEXT NOT NULL,
  score_threshold INTEGER NOT NULL DEFAULT 70 CHECK (score_threshold BETWEEN 0 AND 100),
  created_at TEXT NOT NULL,
  archived_at TEXT
);

CREATE TABLE social_accounts (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id),
  platform TEXT NOT NULL CHECK (platform IN ('x','instagram','tiktok','linkedin','threads')),
  handle TEXT NOT NULL,
  scheduler_workspace_id TEXT,
  scheduler_channel_id TEXT,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);
CREATE INDEX idx_accounts_project ON social_accounts(project_id);

CREATE TABLE runs (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id),
  kind TEXT NOT NULL CHECK (kind IN ('create','rescore','weekly')),
  status TEXT NOT NULL CHECK (status IN ('requested','running','done','failed')),
  session_url TEXT,
  requested_by TEXT NOT NULL,
  input_json TEXT,
  started_at TEXT NOT NULL,
  finished_at TEXT,
  summary TEXT,
  error TEXT
);
CREATE INDEX idx_runs_project ON runs(project_id, kind, status);

CREATE TABLE posts (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id),
  account_id TEXT REFERENCES social_accounts(id),
  stage TEXT NOT NULL CHECK (stage IN ('research','draft','scored','review','approved','scheduled','posted','archived')),
  format TEXT NOT NULL CHECK (format IN ('image','video','text','thread','carousel')),
  hook TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  thread_json TEXT,
  alt_text TEXT,
  research_json TEXT,
  score INTEGER CHECK (score IS NULL OR score BETWEEN 0 AND 100),
  score_json TEXT,
  review_note TEXT,
  scheduler_post_id TEXT,
  scheduled_at TEXT,
  posted_at TEXT,
  platform_url TEXT,
  run_id TEXT REFERENCES runs(id),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX idx_posts_project_stage ON posts(project_id, stage);
CREATE INDEX idx_posts_stage_updated ON posts(stage, updated_at);
CREATE UNIQUE INDEX idx_posts_scheduler ON posts(scheduler_post_id) WHERE scheduler_post_id IS NOT NULL;

CREATE TABLE media (
  id TEXT PRIMARY KEY,
  post_id TEXT NOT NULL REFERENCES posts(id),
  r2_key TEXT NOT NULL,
  public_url TEXT NOT NULL,
  mime TEXT NOT NULL,
  width INTEGER,
  height INTEGER,
  duration_s REAL,
  created_at TEXT NOT NULL
);
CREATE INDEX idx_media_post ON media(post_id);

CREATE TABLE metrics (
  post_id TEXT NOT NULL REFERENCES posts(id),
  captured_at TEXT NOT NULL,
  impressions INTEGER,
  likes INTEGER,
  reposts INTEGER,
  replies INTEGER,
  clicks INTEGER,
  saves INTEGER,
  PRIMARY KEY (post_id, captured_at)
);
CREATE INDEX idx_metrics_post ON metrics(post_id);

-- Audit log: one row per stage change, written in the same batch as the change.
CREATE TABLE post_events (
  id TEXT PRIMARY KEY,
  post_id TEXT NOT NULL REFERENCES posts(id),
  from_stage TEXT,
  to_stage TEXT NOT NULL,
  actor TEXT NOT NULL CHECK (actor IN ('me','routine','system')),
  note TEXT,
  at TEXT NOT NULL
);
CREATE INDEX idx_events_post ON post_events(post_id, at);

CREATE TABLE learnings (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id),
  week_of TEXT NOT NULL,
  insight TEXT NOT NULL,
  evidence_json TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX idx_learnings_project ON learnings(project_id, week_of);
