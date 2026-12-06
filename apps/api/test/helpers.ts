import { env, exports } from "cloudflare:workers";
import { ulid, type Stage } from "@postline/shared";

export const NWT = "01KBNWT0000000000000000000";
export const WS = "default";

export async function seedPost(stage: Stage, overrides: Record<string, unknown> = {}): Promise<string> {
  const id = ulid();
  const now = new Date().toISOString();
  const row = { id, project_id: NWT, stage, format: "image", hook: "Hook", body: "Body", created_at: now, updated_at: now, ...overrides };
  const cols = Object.keys(row);
  await env.DB.prepare(`INSERT INTO posts (${cols.join(",")}) VALUES (${cols.map(() => "?").join(",")})`)
    .bind(...Object.values(row))
    .run();
  return id;
}

export function call(path: string, init: RequestInit & { actor?: "me" | "routine" | null } = {}) {
  const headers = new Headers(init.headers);
  if (init.actor !== null) headers.set("x-dev-actor", init.actor ?? "me");
  if (init.body) headers.set("content-type", "application/json");
  return exports.default.fetch(new Request(`https://postline.test${path}`, { ...init, headers }));
}
