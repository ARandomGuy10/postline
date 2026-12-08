-- Why the last try to send an approved post to the scheduler failed, so Today
-- can show it. Cleared when the post is sent. Only adds.
ALTER TABLE posts ADD COLUMN send_error TEXT;
