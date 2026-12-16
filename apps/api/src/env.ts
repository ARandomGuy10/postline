export interface Env {
  DB: D1Database;
  /** Media storage (R2 bucket). Optional: without it media is off and uploads get 503. See lib/media.ts for the free-tier guard. */
  MEDIA?: R2Bucket;
  ENVIRONMENT: string;
  DISPLAY_TZ: string;
  ACCESS_TEAM_DOMAIN: string;
  ACCESS_AUD: string;
  OWNER_EMAIL?: string;
  ROUTINE_ACCESS_CLIENT_ID?: string;
  DEV_AUTH?: string;
  /** Which scheduler adapter to use: "buffer" or "postiz". */
  SCHEDULER?: string;
  /** Base URL, only for self-hosted schedulers such as Postiz. */
  SCHEDULER_URL?: string;
  SCHEDULER_API_KEY?: string;
  /** base64 of 32 random bytes; encrypts per-workspace keys stored in D1. */
  SETTINGS_KEY?: string;
  ROUTINE_CREATE_ID?: string;
  ROUTINE_CREATE_TOKEN?: string;
  ROUTINE_RESCORE_ID?: string;
  ROUTINE_RESCORE_TOKEN?: string;
  ROUTINE_WEEKLY_ID?: string;
  ROUTINE_WEEKLY_TOKEN?: string;
}

/** me = the owner in the browser, routine = a run (service token), agent = the owner's own agent with an agent token. */
export type RequestActor = "me" | "routine" | "agent";

/** The workspace every query is scoped to. Self-hosted installs have one. */
export const DEFAULT_WORKSPACE = "default";

/** The agent token a request came with, when actor = agent. */
export interface AgentCaller {
  id: string;
  name: string;
  /** Set when the token belongs to one Claude chat job: what it changes is recorded for the chat's cards and Undo. */
  chatJobId?: string;
}

export type AppEnv = { Bindings: Env; Variables: { actor: RequestActor; workspaceId: string; agent?: AgentCaller } };
