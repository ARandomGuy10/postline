import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { env } from "cloudflare:workers";
import { DEFAULT_PIPELINE, type Pipeline } from "@postline/shared";
import { startScheduledRuns } from "../src/cron";
import { runnerProblem, RUNNER_GONE_MS } from "../src/lib/runner-health";
import { NWT, call } from "./helpers";

const local = { ...env, DISPLAY_TZ: "Europe/Amsterdam" };
const withRoutine = { ...local, ROUTINE_CREATE_ID: "trig_1", ROUTINE_CREATE_TOKEN: "sk-ant-oat01-x" };
const MONDAY_0830_AMS = new Date("2026-12-07T07:30:00Z");
const pipeline: Pipeline = { ...DEFAULT_PIPELINE, name: "Daily tips", schedule: { enabled: true, days: ["mon"], hour: 8 } };

const set = (key: string, value: string) =>
  env.DB.prepare("INSERT OR REPLACE INTO settings (workspace_id, key, value, secret, updated_at) VALUES ('default', ?, ?, 0, ?)").bind(key, value, new Date().toISOString()).run();
const runs = async () =>
  (await env.DB.prepare("SELECT status, error, requested_by, input_json FROM runs ORDER BY started_at").all<{ status: string; error: string | null; requested_by: string; input_json: string }>()).results;
type Need = { kind: string; title: string; detail: string; href: string };
const needs = async () => ((await (await call("/api/today?project=nwt")).json()) as { needs: Need[] }).needs;

describe("runnerProblem", () => {
  const base = { engine: "local", lastSeen: new Date(0).toISOString(), now: Date.now(), waitingRuns: 0, scheduled: false, fallbackReady: false };
  it("only speaks for the local engine", () => {
    expect(runnerProblem({ ...base, engine: "routines", waitingRuns: 3, scheduled: true })).toBeNull();
  });
  it("flags a run waiting 10 minutes for a runner that's gone", () => {
    expect(runnerProblem({ ...base, waitingRuns: 1, lastSeen: new Date(base.now - 11 * 60_000).toISOString() })).toBe("waiting");
    expect(runnerProblem({ ...base, waitingRuns: 1, lastSeen: new Date(base.now - 60_000).toISOString() })).toBeNull();
  });
  it("flags a schedule once the runner has been gone a day, unless routines cover", () => {
    const gone = new Date(base.now - RUNNER_GONE_MS - 1).toISOString();
    expect(runnerProblem({ ...base, scheduled: true, lastSeen: gone })).toBe("scheduled");
    expect(runnerProblem({ ...base, scheduled: true, lastSeen: null })).toBe("scheduled");
    expect(runnerProblem({ ...base, scheduled: true, lastSeen: gone, fallbackReady: true })).toBeNull();
    expect(runnerProblem({ ...base, scheduled: true, lastSeen: new Date(base.now - 3_600_000).toISOString() })).toBeNull();
  });
});

describe("runs never silently go nowhere", () => {
  beforeEach(async () => {
    await env.DB.prepare("DELETE FROM run_events").run();
    await env.DB.prepare("DELETE FROM runs").run();
    await env.DB.prepare("DELETE FROM settings WHERE key IN ('local.lastSeen', 'local.offlineFallback')").run();
    await set("ai.engine", "local");
    await env.DB.prepare("UPDATE projects SET pipeline_json = ? WHERE id = ?").bind(JSON.stringify({ pipelines: [pipeline] }), NWT).run();
  });
  afterEach(() => vi.restoreAllMocks());

  it("skips a scheduled run when the runner hasn't checked in for a day, and names the pipeline on Today", async () => {
    await set("local.lastSeen", "2026-12-05T10:00:00.000Z");
    expect(await startScheduledRuns(local, MONDAY_0830_AMS)).toBe(0);
    // A second cron in the same hour doesn't log it twice.
    expect(await startScheduledRuns(local, MONDAY_0830_AMS)).toBe(0);
    const rows = await runs();
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ status: "failed", requested_by: "schedule" });
    expect(rows[0]!.error).toContain("hasn't checked in since 5 Dec");
    expect(JSON.parse(rows[0]!.input_json)).toMatchObject({ pipelineId: "main", skipped: true });

    // Inserted with a 2026-12-07 time; Today looks back 2 days from the real clock, so move it to now.
    await env.DB.prepare("UPDATE runs SET started_at = ?").bind(new Date().toISOString()).run();
    const n = await needs();
    const item = n.find((x) => x.kind === "runs_cant_start")!;
    expect(item).toMatchObject({ title: "Runs can't start", href: "/p/all/settings#ai" });
    expect(item.detail).toContain("Skipped the scheduled run of");
    expect(item.detail).toContain("Start the runner, or switch engine");
    // Not also listed as a failed run.
    expect(n.map((x) => x.kind)).not.toContain("run_failed");
  });

  it("names the pipeline when the project has several", async () => {
    const reels: Pipeline = { ...pipeline, id: "reels", name: "Reels" };
    await env.DB.prepare("UPDATE projects SET pipeline_json = ? WHERE id = ?").bind(JSON.stringify({ pipelines: [pipeline, reels] }), NWT).run();
    expect(await startScheduledRuns(local, MONDAY_0830_AMS)).toBe(0);
    expect((await runs()).map((r) => JSON.parse(r.input_json).pipelineId)).toEqual(["main", "reels"]);
    await env.DB.prepare("UPDATE runs SET started_at = ? WHERE json_extract(input_json, '$.pipelineId') = 'reels'").bind(new Date().toISOString()).run();
    const item = (await needs()).find((x) => x.kind === "runs_cant_start")!;
    expect(item.detail).toContain(": Reels.");
    expect(item.detail).toContain("hasn't checked in yet");
  });

  it("hands scheduled runs to routines when the fallback is on", async () => {
    const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ claude_code_session_id: "s1", claude_code_session_url: "https://claude.ai/code/s1" }), { status: 200 }),
    );
    await set("local.offlineFallback", "routines");
    expect(await startScheduledRuns(withRoutine, MONDAY_0830_AMS)).toBe(1);
    expect(fetch).toHaveBeenCalledOnce();
    const [row] = await runs();
    expect(row!.status).toBe("requested");
    expect(JSON.parse(row!.input_json).engine).toBeUndefined();
  });

  it("still skips when the fallback is on but no routine is set up", async () => {
    await set("local.offlineFallback", "routines");
    expect(await startScheduledRuns(local, MONDAY_0830_AMS)).toBe(0);
    expect((await runs())[0]!.error).toContain("Skipped");
  });

  it("queues as before while the runner is around", async () => {
    await set("local.lastSeen", "2026-12-07T07:00:00.000Z");
    expect(await startScheduledRuns(local, MONDAY_0830_AMS)).toBe(1);
    expect(JSON.parse((await runs())[0]!.input_json).engine).toBe("local");
  });

  it("warns on Today before anything is skipped, and when a run waits", async () => {
    await set("local.lastSeen", new Date(Date.now() - 2 * 86_400_000).toISOString());
    let item = (await needs()).find((x) => x.kind === "runs_cant_start")!;
    expect(item.detail).toContain("Scheduled runs will be skipped");

    expect((await call("/api/runs", { method: "POST", body: JSON.stringify({ kind: "create", projectId: NWT, count: 1 }) })).status).toBeLessThan(300);
    item = (await needs()).find((x) => x.kind === "runs_cant_start")!;
    expect(item.detail).toMatch(/^1 run is waiting/);

    // Back online: nothing to say.
    await set("local.lastSeen", new Date().toISOString());
    expect((await needs()).map((x) => x.kind)).not.toContain("runs_cant_start");
  });

  it("stores the fallback setting and shows it in settings", async () => {
    const res = await call("/api/settings/ai", { method: "PUT", body: JSON.stringify({ engine: "local", offlineFallback: true }) });
    expect(((await res.json()) as { ai: { offlineFallback: boolean } }).ai.offlineFallback).toBe(true);
    await call("/api/settings/ai", { method: "PUT", body: JSON.stringify({ engine: "local", offlineFallback: false }) });
    const cfg = (await (await call("/api/settings")).json()) as { ai: { offlineFallback: boolean } };
    expect(cfg.ai.offlineFallback).toBe(false);
  });
});
