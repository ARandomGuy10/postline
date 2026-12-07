-- What happened inside a run, step by step, so the owner can see why a run
-- produced nothing or failed: web searches, Postline API calls, Claude's notes,
-- errors. Written by the runner (and later the other engines). Only adds.
CREATE TABLE run_events (
  run_id TEXT NOT NULL REFERENCES runs(id),
  seq INTEGER NOT NULL,
  workspace_id TEXT NOT NULL DEFAULT 'default',
  at TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('note','search','fetch','api','tool','error','result')),
  text TEXT NOT NULL,
  PRIMARY KEY (run_id, seq)
);
CREATE INDEX idx_run_events_ws ON run_events(workspace_id, run_id);
