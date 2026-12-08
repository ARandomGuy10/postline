import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { startScheduledRuns } from "../src/cron";
import { NWT, call } from "./helpers";

const pipeline = { schedule: { enabled: true, days: ["mon"], hour: 8 }, draftsPerRun: 4, focus: "Year-end reviews", scoreThreshold: 75 };
const local = { ...env, DISPLAY_TZ: "Europe/Amsterdam" };
const MONDAY_0830_AMS = new Date("2026-12-07T07:30:00Z");

describe("pipeline", () => {
  beforeEach(async () => {
    await env.DB.prepare("DELETE FROM run_events").run();
    await env.DB.prepare("DELETE FROM runs").run();
    await env.DB.prepare("INSERT OR REPLACE INTO settings (workspace_id, key, value, secret, updated_at) VALUES ('default', 'ai.engine', 'local', 0, ?)").bind(new Date().toISOString()).run();
  });

  it("saves the pipeline and the score bar, and lists it with the project", async () => {
    const res = await call(`/api/projects/${NWT}/pipeline`, { method: "PUT", body: JSON.stringify(pipeline) });
    expect(res.status).toBe(200);
    const { projects } = (await (await call("/api/projects")).json()) as { projects: { id: string; score_threshold: number; pipeline: unknown }[] };
    const p = projects.find((x) => x.id === NWT)!;
    expect(p.score_threshold).toBe(75);
    expect(p.pipeline).toEqual({ schedule: { enabled: true, days: ["mon"], hour: 8 }, draftsPerRun: 4, focus: "Year-end reviews" });
  });

  it("refuses bad values", async () => {
    const res = await call(`/api/projects/${NWT}/pipeline`, { method: "PUT", body: JSON.stringify({ ...pipeline, draftsPerRun: 50 }) });
    expect(res.status).toBe(400);
  });

  it("starts one scheduled run when due, none otherwise, and never doubles up", async () => {
    await call(`/api/projects/${NWT}/pipeline`, { method: "PUT", body: JSON.stringify(pipeline) });
    expect(await startScheduledRuns(local, new Date("2026-12-07T09:30:00Z"))).toBe(0);
    expect(await startScheduledRuns(local, MONDAY_0830_AMS)).toBe(1);
    expect(await startScheduledRuns(local, MONDAY_0830_AMS)).toBe(0);
    const run = await env.DB.prepare("SELECT requested_by, input_json FROM runs").first<{ requested_by: string; input_json: string }>();
    expect(run!.requested_by).toBe("schedule");
    expect(JSON.parse(run!.input_json)).toMatchObject({ count: 4, focus: "Year-end reviews", engine: "local" });
  });
});
