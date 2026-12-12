import type { Env } from "../env";
import { ApiError } from "./errors";
import { K, routineCredentials, type RoutineKind } from "./config";
import { getSetting, putSetting } from "../db/settings";

// The only file that talks to Anthropic's routine /fire endpoint, so an API
// change (it is marked experimental) is a one-file fix.
// Docs: https://platform.claude.com/docs/en/api/claude-code/routines-fire

export type { RoutineKind };

const FIRE_URL = "https://api.anthropic.com/v1/claude_code/routines";
const API_VERSION = "2026-10-21";

/** Routines allow this many fires an hour (claude.ai/code/routines). A run with legs fires once per Claude leg. */
export const ROUTINE_FIRES_PER_HOUR = 30;

export interface FireResult {
  sessionId: string;
  sessionUrl: string;
}

async function credentials(env: Env, ws: string, kind: RoutineKind): Promise<{ id: string; token: string }> {
  const { id, token } = await routineCredentials(env, ws, kind);
  if (!id || !token) throw new ApiError(503, "routine_not_configured", `The ${kind} routine is not set up yet. Add its id and token in Settings > AI`);
  return { id, token };
}

export class RoutineClient {
  constructor(
    private readonly env: Env,
    private readonly fetcher: typeof fetch = fetch,
  ) {}

  /** Fires once. No automatic retry: the endpoint has no idempotency key, so a retry could start a second run. */
  async fire(ws: string, kind: RoutineKind, payload: Record<string, unknown>): Promise<FireResult> {
    const { id, token } = await credentials(this.env, ws, kind);
    const recent = await this.recentFires(ws);
    if (recent.length >= ROUTINE_FIRES_PER_HOUR) {
      const at = new Date(Date.parse(recent[0]!) + 3600_000).toISOString().slice(11, 16);
      throw new ApiError(429, "routine_limit", `Routines allow ${ROUTINE_FIRES_PER_HOUR} starts an hour and this hour's are used. Try again after ${at} UTC`);
    }
    const res = await this.fetcher(`${FIRE_URL}/${encodeURIComponent(id)}/fire`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "anthropic-version": API_VERSION,
        "content-type": "application/json",
      },
      body: JSON.stringify({ text: JSON.stringify(payload) }),
    });
    if (res.status === 429) {
      const minutes = Math.max(1, Math.ceil(Number(res.headers.get("retry-after") ?? "60") / 60));
      throw new ApiError(429, "routine_busy", `Claude is busy, try again in ${minutes} minute${minutes === 1 ? "" : "s"}`);
    }
    if (!res.ok) {
      const detail = await res.json().catch(() => null) as { error?: { message?: string } } | null;
      throw new ApiError(502, "routine_fire_failed", `Starting the ${kind} routine failed (${res.status})${detail?.error?.message ? `: ${detail.error.message}` : ""}`);
    }
    await putSetting(this.env.DB, ws, K.routineFires, JSON.stringify([...recent, new Date().toISOString()]));
    const body = (await res.json()) as { claude_code_session_id: string; claude_code_session_url: string };
    return { sessionId: body.claude_code_session_id, sessionUrl: body.claude_code_session_url };
  }

  /** Fires in the last hour, oldest first. */
  private async recentFires(ws: string): Promise<string[]> {
    const raw = await getSetting(this.env.DB, ws, K.routineFires).catch(() => null);
    let list: unknown = [];
    try {
      list = JSON.parse(raw ?? "[]");
    } catch {
      list = [];
    }
    const since = Date.now() - 3600_000;
    return (Array.isArray(list) ? list : []).filter((t): t is string => typeof t === "string" && Date.parse(t) > since).sort();
  }
}
