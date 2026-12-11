-- Postline's own free checks on a post's text (guardrails a rule can check, and
-- the slop check), as JSON { rules: { passed, failures }, slop: [...] }.
-- Set when a post is written by hand and whenever its text is edited.
-- Only adds a column.
ALTER TABLE posts ADD COLUMN checks_json TEXT;
