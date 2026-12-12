-- Run cost: tokens (and, from Claude Code, its cost estimate at API prices)
-- per run, as JSON (runUsageSchema in packages/shared), when the engine reports
-- them. Minutes come from started_at and finished_at. Only adds a column.
ALTER TABLE runs ADD COLUMN usage_json TEXT;
