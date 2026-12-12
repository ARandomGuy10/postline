-- Runs in legs ("Make and judge"): one run row, several Claude sessions with
-- Postline's own checks between them. runs.leg is the leg the run is on (1 for
-- every run before legs), leg_started_at when that leg started (the 1-hour
-- active window and the 2-hour pick-up timeout count from it). The legs
-- themselves (plans, outcomes) live in runs.input_json. run_events.leg says
-- which leg an event came from, for the run log's sections. Only adds.
ALTER TABLE runs ADD COLUMN leg INTEGER NOT NULL DEFAULT 1;
ALTER TABLE runs ADD COLUMN leg_started_at TEXT;
ALTER TABLE run_events ADD COLUMN leg INTEGER;
