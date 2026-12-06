-- First-run setup. A workspace is set up once its owner finishes the setup
-- flow in the app; until then the dashboard shows setup instead of Today.
ALTER TABLE workspaces ADD COLUMN setup_completed_at TEXT;

-- 0002 used to seed two starter projects. Installs that ran it before it
-- became a no-op still have them; remove them while nothing refers to them,
-- so those installs also start from setup.
DELETE FROM social_accounts
WHERE id = '01KBNWTX000000000000000000'
  AND NOT EXISTS (SELECT 1 FROM posts WHERE posts.account_id = social_accounts.id);

DELETE FROM projects
WHERE id IN ('01KBNWT0000000000000000000', '01KBWLL0000000000000000000')
  AND NOT EXISTS (SELECT 1 FROM posts WHERE posts.project_id = projects.id)
  AND NOT EXISTS (SELECT 1 FROM runs WHERE runs.project_id = projects.id)
  AND NOT EXISTS (SELECT 1 FROM learnings WHERE learnings.project_id = projects.id)
  AND NOT EXISTS (SELECT 1 FROM social_accounts WHERE social_accounts.project_id = projects.id);
