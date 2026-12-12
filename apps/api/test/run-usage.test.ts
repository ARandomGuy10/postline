import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { runCostLine } from "@postline/shared";
import { createScheduledRun, startRun } from "../src/db/runs";
import { putSetting } from "../src/db/settings";
import { UsageMeter, type Complete } from "../src/lib/ai-engine";
import { NWT, WS, call } from "./helpers";

const report = (id: string, body: unknown) => call(`/agent/runs/${id}/usage`, { method: "PUT", actor: "routine", body: JSON.stringify(body) });
const usage = { source: "claude-code", inputTokens: 1200, outputTokens: 9000, cacheReadTokens: 150000, cacheWriteTokens: 20000, costUsd: 1.2, durationMs: 840_000, turns: 42, model: "claude-opus-5-5" };

describe("run cost", () => {
  beforeEach(async () => {
    await env.DB.batch([env.DB.prepare("DELETE FROM run_events"), env.DB.prepare("DELETE FROM post_events"), env.DB.prepare("DELETE FROM posts"), env.DB.prepare("DELETE FROM runs")]);
  });

  it("stores what the runner reports, also after the run closed, and shows it with the run", async () => {
    const run = await createScheduledRun(env.DB, WS, "create", NWT);
    await call(`/agent/runs/${run.id}`, { method: "PATCH", actor: "routine", body: JSON.stringify({ status: "done", summary: "Two drafts" }) });
    expect((await report(run.id, usage)).status).toBe(200);
    const { run: got } = (await (await call(`/api/runs/${run.id}`)).json()) as { run: { usage_json: string; started_at: string; finished_at: string } };
    expect(JSON.parse(got.usage_json)).toEqual(usage);
    expect(runCostLine(got)).toBe("14 min, 180k tokens, about $1.20 at API prices");
  });

  it("refuses bad usage, other actors and unknown runs", async () => {
    const run = await createScheduledRun(env.DB, WS, "create", NWT);
    expect((await report(run.id, { ...usage, inputTokens: -1 })).status).toBe(400);
    expect((await report(run.id, { ...usage, model: "<b>x</b>" })).status).toBe(400);
    expect((await report("01NOPE0000000000000000000", usage)).status).toBe(404);
    expect((await call(`/agent/runs/${run.id}/usage`, { method: "PUT", actor: "me", body: JSON.stringify(usage) })).status).toBe(403);
  });

  it("adds up the API-key engine's calls, also when the run fails", async () => {
    await putSetting(env.DB, WS, "ai.engine", "anthropic");
    const meter = new UsageMeter();
    const complete = (async () => {
      meter.add({ input_tokens: 3000, output_tokens: 1500, cache_read_input_tokens: 500, cache_creation_input_tokens: null }, "claude-opus-5-5");
      throw new Error("boom");
    }) as unknown as Complete;
    await expect(startRun(env, { workspaceId: WS, projectId: NWT, kind: "create", requestedBy: "me", payload: {} }, undefined, complete, meter)).rejects.toThrow("boom");
    const row = await env.DB.prepare("SELECT status, usage_json FROM runs").first<{ status: string; usage_json: string }>();
    expect(row!.status).toBe("failed");
    expect(JSON.parse(row!.usage_json)).toMatchObject({ source: "api", inputTokens: 3000, outputTokens: 1500, cacheReadTokens: 500, cacheWriteTokens: 0, turns: 1, model: "claude-opus-5-5" });
  });

  it("a run with nothing reported shows minutes only", () => {
    expect(runCostLine({ started_at: "2026-12-11T08:00:00Z", finished_at: "2026-12-11T08:06:20Z", usage_json: null })).toBe("6 min");
    expect(runCostLine({ started_at: "2026-12-11T08:00:00Z", finished_at: null })).toBeNull();
  });
});
