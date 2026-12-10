-- Media storage (R2) for images and video on posts, with Postline's own count
-- of bytes and billable calls so it can stay inside R2's free tier.
-- Only adds columns and a table.

ALTER TABLE media ADD COLUMN workspace_id TEXT REFERENCES workspaces(id);
ALTER TABLE media ADD COLUMN bytes INTEGER NOT NULL DEFAULT 0;
-- Random part of the file's address (/media/<id>/<token>), so addresses can't be guessed.
ALTER TABLE media ADD COLUMN token TEXT;
-- Who added it: me, routine or agent:<name>.
ALTER TABLE media ADD COLUMN added_by TEXT;
CREATE INDEX idx_media_workspace ON media(workspace_id);

-- One row per workspace. class_a / class_b count this UTC month's calls and
-- reset when the month changes; stored_bytes is what sits in the bucket now
-- (it includes uploads in flight, which reserve their size first).
CREATE TABLE media_usage (
  workspace_id TEXT PRIMARY KEY REFERENCES workspaces(id),
  month TEXT NOT NULL,
  class_a INTEGER NOT NULL DEFAULT 0,
  class_b INTEGER NOT NULL DEFAULT 0,
  stored_bytes INTEGER NOT NULL DEFAULT 0
);
