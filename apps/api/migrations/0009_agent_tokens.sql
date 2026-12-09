-- Tokens for the owner's own agents (Claude Code, Claude Desktop...) to drive
-- the app over MCP (/mcp) or the REST API. Separate from the routine/run token:
-- an agent token can't call /agent/*, and a run token can't call /api or /mcp.
-- Only a SHA-256 of the token is stored; the token itself is shown once.
CREATE TABLE agent_tokens (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL REFERENCES workspaces(id),
  name TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  hint TEXT NOT NULL,
  created_at TEXT NOT NULL,
  last_used_at TEXT,
  revoked_at TEXT
);
CREATE INDEX idx_agent_tokens_ws ON agent_tokens(workspace_id, created_at);

-- Who acted through what: 'agent:<token name>' when the owner's agent moved a
-- post. Actor stays 'me' (the agent acts for the owner, with fewer rights). Only adds.
ALTER TABLE post_events ADD COLUMN via TEXT;
