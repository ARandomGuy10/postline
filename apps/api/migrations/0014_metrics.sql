-- Metrics read from the scheduler, and which pipeline made each post.
-- Only adds columns and indexes, and fills the new columns in.

ALTER TABLE metrics ADD COLUMN workspace_id TEXT NOT NULL DEFAULT 'default';
UPDATE metrics SET workspace_id = COALESCE((SELECT workspace_id FROM posts WHERE posts.id = metrics.post_id), 'default');
ALTER TABLE metrics ADD COLUMN reach INTEGER;
ALTER TABLE metrics ADD COLUMN views INTEGER;
ALTER TABLE metrics ADD COLUMN shares INTEGER;
CREATE INDEX idx_metrics_ws ON metrics(workspace_id, post_id, captured_at);

-- The pipeline (pipelines[].id in projects.pipeline_json) whose run drafted the post.
ALTER TABLE posts ADD COLUMN pipeline_id TEXT;
UPDATE posts SET pipeline_id = (SELECT json_extract(r.input_json, '$.pipelineId') FROM runs r WHERE r.id = posts.run_id) WHERE run_id IS NOT NULL;
CREATE INDEX idx_posts_posted ON posts(workspace_id, stage, posted_at);
