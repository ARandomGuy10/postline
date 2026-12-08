-- Which pipeline step an event belongs to, when Claude reports it, so the live
-- rail can light up the run's own steps. NULL for older events. Only adds.
ALTER TABLE run_events ADD COLUMN step TEXT;
