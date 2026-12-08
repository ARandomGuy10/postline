import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { DEFAULT_PIPELINE, step, type Pipeline } from "@postline/shared";
import { startScheduledRuns } from "../src/cron";
import { NWT, call } from "./helpers";

const local = { ...env, DISPLAY_TZ: "Europe/Amsterdam" };
const MONDAY_0830_AMS = new Date("2026-12-07T07:30:00Z");
const withSteps = (p: Pipeline, f: (s: Pipeline["steps"][number]) => Pipeline["steps"][number]): Pipeline => ({ ...p, steps: p.steps.map(f) });
const pipeline: Pipeline = withSteps(
  { ...DEFAULT_PIPELINE, schedule: { enabled: true, days: ["mon"], hour: 8 } },
  (s) => (s.type === "draft" ? { ...s, cfg: { ...s.cfg, perRun: 4, mix: { text: 2, image: 2, video: 0 } } } : s.type === "web" ? { ...s, cfg: { ...s.cfg, focus: "Year-end reviews" } } : s),
);
const save = (p: unknown, scoreThreshold = 75) => call(`/api/projects/${NWT}/pipeline`, { method: "PUT", body: JSON.stringify({ pipeline: p, scoreThreshold }) });

describe("pipeline", () => {
  beforeEach(async () => {
    await env.DB.prepare("DELETE FROM run_events").run();
    await env.DB.prepare("DELETE FROM runs").run();
    await env.DB.prepare("INSERT OR REPLACE INTO settings (workspace_id, key, value, secret, updated_at) VALUES ('default', 'ai.engine', 'local', 0, ?)").bind(new Date().toISOString()).run();
  });

  it("saves the steps and the score bar, and lists them with the project", async () => {
    expect((await save(pipeline)).status).toBe(200);
    const { projects } = (await (await call("/api/projects")).json()) as { projects: { id: string; score_threshold: number; pipeline: unknown }[] };
    const p = projects.find((x) => x.id === NWT)!;
    expect(p.score_threshold).toBe(75);
    expect(p.pipeline).toEqual(pipeline);
  });

  it("refuses a pipeline that puts schedule before your review", async () => {
    const s = pipeline.steps;
    expect((await save({ ...pipeline, steps: [...s.slice(0, -2), s.at(-1), s.at(-2)] })).status).toBe(400);
    expect((await save({ ...pipeline, steps: s.filter((x) => x.type !== "review") })).status).toBe(400);
  });

  it("serves the schema for agents", async () => {
    const body = (await (await call("/api/pipeline/schema")).json()) as { schema: { type: string }; steps: Record<string, unknown>; templates: unknown[] };
    expect(body.schema.type).toBe("object");
    expect(Object.keys(body.steps)).toContain("custom");
    expect(body.templates.length).toBeGreaterThan(1);
  });

  it("won't start a run while a step needs filling in", async () => {
    await save({ ...pipeline, steps: [step("custom", "mine"), ...pipeline.steps] });
    const res = await call("/api/runs", { method: "POST", body: JSON.stringify({ kind: "create", projectId: NWT }) });
    expect(res.status).toBe(409);
  });

  it("sends the plan with a run, and a test run writes one draft", async () => {
    await save(pipeline);
    const res = await call("/api/runs", { method: "POST", body: JSON.stringify({ kind: "create", projectId: NWT, count: 1 }) });
    expect(res.status).toBe(201);
    const row = await env.DB.prepare("SELECT input_json FROM runs").first<{ input_json: string }>();
    const input = JSON.parse(row!.input_json) as { count: number; focus: string; plan: string };
    expect(input.count).toBe(1);
    expect(input.focus).toBe("Year-end reviews");
    expect(input.plan).toContain("Write 1 new posts");
    expect(input.plan).toContain("scoring 75 or more");
  });

  it("starts one scheduled run when due, none otherwise, and never doubles up", async () => {
    await save(pipeline);
    expect(await startScheduledRuns(local, new Date("2026-12-07T09:30:00Z"))).toBe(0);
    expect(await startScheduledRuns(local, MONDAY_0830_AMS)).toBe(1);
    expect(await startScheduledRuns(local, MONDAY_0830_AMS)).toBe(0);
    const run = await env.DB.prepare("SELECT requested_by, input_json FROM runs").first<{ requested_by: string; input_json: string }>();
    expect(run!.requested_by).toBe("schedule");
    expect(JSON.parse(run!.input_json)).toMatchObject({ count: 4, focus: "Year-end reviews", engine: "local" });
  });

  it("tops up when fewer days are covered than the pipeline keeps, at most twice a day", async () => {
    await save({ ...pipeline, schedule: { ...pipeline.schedule, enabled: false }, keepDays: 30 });
    expect(await startScheduledRuns(local, MONDAY_0830_AMS)).toBe(1);
    await env.DB.prepare("UPDATE runs SET status = 'done'").run();
    expect(await startScheduledRuns(local, new Date(MONDAY_0830_AMS.getTime() + 60 * 60 * 1000))).toBe(0);
  });
});

describe("today, for a new project", () => {
  it("asks for what blocks the pipeline, then suggests a first test run", async () => {
    await env.DB.prepare("DELETE FROM runs").run();
    const rules = (await env.DB.prepare("SELECT rules_json FROM projects WHERE id = ?").bind(NWT).first<{ rules_json: string }>())!.rules_json;
    const empty = JSON.stringify({ ...JSON.parse(rules), themes: [] });
    await env.DB.prepare("UPDATE projects SET rules_json = ?, pipeline_json = NULL WHERE id = ?").bind(empty, NWT).run();
    type Need = { kind: string; href: string };
    const needs = async () => ((await (await call(`/api/today?project=${NWT}`)).json()) as { needs: Need[] }).needs;
    expect((await needs()).find((n) => n.kind === "pipeline_not_ready")?.href).toContain("tab=project");
    await env.DB.prepare("UPDATE projects SET rules_json = ? WHERE id = ?").bind(rules, NWT).run();
    expect((await needs()).some((n) => n.kind === "pipeline_not_ready")).toBe(false);
  });
});
