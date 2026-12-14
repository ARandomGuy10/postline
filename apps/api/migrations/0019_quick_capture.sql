-- Quick capture (redesign phase 1): ideas land in the notes table from the
-- capture sheet, the Android share sheet, the iPhone Shortcut and agents.
-- kind says how it was captured, source where from. A photo is a small JPEG
-- the browser shrank first (data URL, at most ~300 KB), kept in D1 so it costs
-- nothing and needs no R2. A link waits for the runner on the owner's computer
-- to read it (enrich_status queued, working, done, failed; NULL when there is
-- nothing to read); what it found is enrich_json. Only adds.
ALTER TABLE notes ADD COLUMN kind TEXT NOT NULL DEFAULT 'text';
ALTER TABLE notes ADD COLUMN source TEXT NOT NULL DEFAULT 'app';
ALTER TABLE notes ADD COLUMN photo TEXT;
ALTER TABLE notes ADD COLUMN enrich_status TEXT;
ALTER TABLE notes ADD COLUMN enrich_json TEXT;
ALTER TABLE notes ADD COLUMN enrich_claimed_at TEXT;
ALTER TABLE notes ADD COLUMN enriched_at TEXT;
CREATE INDEX idx_notes_enrich ON notes(workspace_id, enrich_status, created_at);
