-- Sign in with OAuth for the MCP server, so the Claude apps (web, desktop,
-- phone) can add Postline as a connector without pasting a token.
-- Only adds tables and columns.

-- Apps that registered themselves (RFC 7591 dynamic client registration).
-- Registration happens before anyone signs in, so a client has no workspace
-- yet; the workspace comes from the owner who clicks Allow, and lives on the
-- request and the token below.
CREATE TABLE oauth_clients (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  redirect_uris TEXT NOT NULL, -- JSON array
  created_at TEXT NOT NULL
);

-- One "may <app> use Postline?" request, from /oauth/authorize to the code
-- exchange. Lives 10 minutes; the code is single use and stored as a hash.
CREATE TABLE oauth_requests (
  id TEXT PRIMARY KEY,
  client_id TEXT NOT NULL REFERENCES oauth_clients(id),
  redirect_uri TEXT NOT NULL,
  state TEXT,
  code_challenge TEXT NOT NULL,
  scope TEXT,
  resource TEXT,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  workspace_id TEXT REFERENCES workspaces(id), -- set when the owner allows it
  code_hash TEXT UNIQUE,
  approved_at TEXT,
  used_at TEXT
);
CREATE INDEX idx_oauth_requests_expires ON oauth_requests(expires_at);

-- An app connected through OAuth is an agent token like any other (same rights,
-- listed and revoked in Settings > Agents), whose secret expires and rotates.
ALTER TABLE agent_tokens ADD COLUMN client_id TEXT REFERENCES oauth_clients(id);
ALTER TABLE agent_tokens ADD COLUMN expires_at TEXT;
ALTER TABLE agent_tokens ADD COLUMN refresh_hash TEXT;
CREATE UNIQUE INDEX idx_agent_tokens_refresh ON agent_tokens(refresh_hash) WHERE refresh_hash IS NOT NULL;
