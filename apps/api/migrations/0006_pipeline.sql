-- Per-project pipeline settings (schedule, drafts per run, standing focus) as
-- JSON, read with readPipeline() in packages/shared. NULL means the defaults:
-- no schedule, 6 drafts. Only adds.
ALTER TABLE projects ADD COLUMN pipeline_json TEXT;
