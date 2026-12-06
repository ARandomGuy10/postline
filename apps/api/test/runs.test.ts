import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { startRun } from "../src/db/runs";
import { RoutineClient } from "../src/lib/routine-client";
import { NWT, WS, call } from "./helpers";

const configured = { ...env, ROUTINE_CREATE_ID: "trig_1", ROUTINE_CREATE_TOKEN: "sk-ant-oat01-x" };

function fakeFetch(status: number, body: unknown, headers: Record<string, string> = {}) {
  const calls: { url: string; init: RequestInit }[] = [];
  const f = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return new Response(JSON.stringify(body), { status, headers });
  }) as unknown as typeof fetch;
  return { f, calls };
}

describe("startRun + RoutineClient", () => {
  beforeEach(async () => {
    await env.DB.prepare("DELETE FROM runs").run();
  });

  it("creates the run row, fires once with the run id, saves the session url", async () => {
    const { f, calls } = fakeFetch(200, { type: "routine_fire", claude_code_session_id: "s1", claude_code_session_url: "https://claude.ai/code/s1" });
    const run = await startRun(configured, { workspaceId: WS, projectId: NWT, kind: "create", requestedBy: "me", payload: { count: 6 } }, new RoutineClient(configured, f));
    expect(run).toMatchObject({ status: "requested", session_url: "https://claude.ai/code/s1" });
    expect(calls).toHaveLength(1);
    expect(calls[0]!.url).toBe("https://api.anthropic.com/v1/claude_code/routines/trig_1/fire");
    const sent = JSON.parse(JSON.parse(calls[0]!.init.body as string).text);
    expect(sent).toMatchObject({ count: 6, kind: "create", projectId: NWT, runId: run.id });
    expect((calls[0]!.init.headers as Record<string, string>)["anthropic-version"]).toBeTruthy();
  });

  it("refuses a second run while one is active", async () => {
    const { f } = fakeFetch(200, { claude_code_session_id: "s", claude_code_session_url: "u" });
    const client = new RoutineClient(configured, f);
    await startRun(configured, { workspaceId: WS, projectId: NWT, kind: "create", requestedBy: "me", payload: {} }, client);
    await expect(startRun(configured, { workspaceId: WS, projectId: NWT, kind: "create", requestedBy: "me", payload: {} }, client)).rejects.toMatchObject({ status: 409 });
  });

  it("turns a 429 into a friendly message and marks the run failed", async () => {
    const { f } = fakeFetch(429, { type: "error" }, { "retry-after": "300" });
    await expect(startRun(configured, { workspaceId: WS, projectId: NWT, kind: "create", requestedBy: "me", payload: {} }, new RoutineClient(configured, f))).rejects.toMatchObject({
      status: 429,
      message: "Claude is busy, try again in 5 minutes",
    });
    const row = await env.DB.prepare("SELECT status FROM runs ORDER BY started_at DESC LIMIT 1").first();
    expect(row).toEqual({ status: "failed" });
  });

  it("explains when the routine is not configured", async () => {
    const res = await call("/api/runs", { method: "POST", body: JSON.stringify({ kind: "create", projectId: "nwt" }) });
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({ error: { code: "routine_not_configured" } });
  });
});
