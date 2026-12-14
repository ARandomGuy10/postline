-- What a post is: a post for the scheduler, or something a recipe made that stays in Postline
-- (a script to film, clip picks, a reel). Only 'post' ever goes to the scheduler.
ALTER TABLE posts ADD COLUMN output TEXT NOT NULL DEFAULT 'post' CHECK (output IN ('post','script','clips','reel'));
