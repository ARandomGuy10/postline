import type { Env } from "../env";
import { ApiError } from "./errors";

// The only file that talks to Anthropic's routine /fire endpoint, so an API
// change (it is marked experimental) is a one-file fix.
// Docs: https://platform.claude.com/docs/en/api/claude-code/routines-fire

export type RoutineKind = "create" | "rescore" | "weekly";

const FIRE_URL = "https://api.anthropic.com/v1/claude_code/routines";
const API_VERSION = "2026-10-21";

export interface FireResult {
  sessionId: string;
  sessionUrl: string;
}

function credentials(env: Env, kind: RoutineKind): { id: string; token: string } {
  const map = {
    create: [env.ROUTINE_CREATE_ID, env.ROUTINE_CREATE_TOKEN],
    rescore: [env.ROUTINE_RESCORE_ID, env.ROUTINE_RESCORE_TOKEN],
    weekly: [env.ROUTINE_WEEKLY_ID, env.ROUTINE_WEEKLY_TOKEN],
  } as const;
  const [id, token] = map[kind];
  if (!id || !token) throw new ApiError(503, "routine_not_configured", `The ${kind} routine is not set up yet. Add its id and token as Worker secrets`);
  return { id, token };
}

export class RoutineClient {
  constructor(
    private readonly env: Env,
    private readonly fetcher: typeof fetch = fetch,
  ) {}

  /** Fires once. No automatic retry: the endpoint has no idempotency key, so a retry could start a second run. */
  async fire(kind: RoutineKind, payload: Record<string, unknown>): Promise<FireResult> {
    const { id, token } = credentials(this.env, kind);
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
    const body = (await res.json()) as { claude_code_session_id: string; claude_code_session_url: string };
    return { sessionId: body.claude_code_session_id, sessionUrl: body.claude_code_session_url };
  }
}
