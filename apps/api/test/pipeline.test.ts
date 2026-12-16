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
    await env.DB.prepare("UPDATE projects SET pipeline_json = NULL WHERE id = ?").bind(NWT).run();
    await env.DB.prepare("DELETE FROM pipeline_versions").run();
    await env.DB.prepare("INSERT OR REPLACE INTO settings (workspace_id, key, value, secret, updated_at) VALUES ('default', 'ai.engine', 'local', 0, ?)").bind(new Date().toISOString()).run();
    // The runner checked in shortly before the Monday 08:30 cron, so scheduled runs are queued, not skipped.
    await env.DB.prepare("INSERT OR REPLACE INTO settings (workspace_id, key, value, secret, updated_at) VALUES ('default', 'local.lastSeen', '2026-12-07T07:00:00.000Z', 0, ?)").bind(new Date().toISOString()).run();
  });

  it("saves the steps and the score bar, and lists them with the project", async () => {
    expect((await save(pipeline)).status).toBe(200);
    const { projects } = (await (await call("/api/projects")).json()) as { projects: { id: string; score_threshold: number; pipeline: unknown }[] };
    const p = projects.find((x) => x.id === NWT)!;
    expect(p.score_threshold).toBe(75);
    expect(p.pipeline).toEqual(pipeline);
  });

  describe("history", () => {
    type V = { id: string; action: string; savedBy: string | null; current: boolean; changes: string[]; pipeline: Pipeline };
    const versions = async (id = "main") => ((await (await call(`/api/projects/${NWT}/pipelines/${id}/versions`)).json()) as { versions: V[] }).versions;

    it("keeps the state before the first save, then each save with who made it", async () => {
      await env.DB.prepare("UPDATE projects SET pipeline_json = ? WHERE id = ?").bind(JSON.stringify({ pipelines: [pipeline] }), NWT).run();
      await save({ ...pipeline, keepDays: 4 });
      const v = await versions();
      expect(v.map((x) => x.action)).toEqual(["save", "before"]);
      expect(v[0]).toMatchObject({ savedBy: "me", current: true, changes: ["Keeps 4 days lined up"] });
      expect(v[1]).toMatchObject({ savedBy: null, current: false });
    });

    it("adds no version when only the score bar changes", async () => {
      await save(pipeline);
      await save(pipeline, 80);
      expect(await versions()).toHaveLength(1);
    });

    it("keeps the last 10 saves", async () => {
      for (let i = 1; i <= 12; i++) await save({ ...pipeline, keepDays: i });
      const v = await versions();
      expect(v).toHaveLength(10);
      expect(v[0]!.pipeline.keepDays).toBe(12);
      expect(v.at(-1)!.pipeline.keepDays).toBe(3);
      const { n } = (await env.DB.prepare("SELECT COUNT(*) AS n FROM pipeline_versions").first<{ n: number }>())!;
      expect(n).toBe(10);
    });

    it("restores a version as a new save", async () => {
      await save(pipeline);
      await save(withSteps(pipeline, (s) => (s.type === "angles" ? { ...s, on: false } : s)));
      const [now, old] = await versions();
      expect(now!.changes).toEqual(["Turned off Pick angles"]);
      const res = await call(`/api/projects/${NWT}/pipelines/main/versions/${old!.id}/restore`, { method: "POST" });
      expect(res.status).toBe(200);
      expect(((await res.json()) as { pipeline: Pipeline }).pipeline).toEqual(pipeline);
      const after = await versions();
      expect(after).toHaveLength(3);
      expect(after[0]).toMatchObject({ action: "restore", current: true, changes: ["Turned on Pick angles"] });
    });

    it("404s a version of another pipeline", async () => {
      await save(pipeline);
      const [v] = await versions();
      expect((await call(`/api/projects/${NWT}/pipelines/reels/versions/${v!.id}/restore`, { method: "POST" })).status).toBe(404);
    });
  });

  it("warns, without blocking, that web steps need the computer or routines when the engine is an API key", async () => {
    const check = async () => (await (await call("/api/pipeline/validate", { method: "POST", body: JSON.stringify({ pipeline }) })).json()) as { ok: boolean; warnings: { stepId: string; message: string }[] };
    expect((await check()).warnings).toEqual([]);
    await env.DB.prepare("UPDATE settings SET value = 'anthropic' WHERE workspace_id = 'default' AND key = 'ai.engine'").run();
    const res = await check();
    expect(res.ok).toBe(true);
    const web = pipeline.steps.find((s) => s.type === "web")!;
    expect(res.warnings).toContainEqual({ stepId: web.id, message: expect.stringContaining("computer or routines") });
    const saved = (await (await save(pipeline)).json()) as { warnings: { stepId: string }[] };
    expect(saved.warnings.map((w) => w.stepId)).toContain(web.id);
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

  it("schedules in the workspace's own time zone over the env fallback", async () => {
    await save(pipeline);
    // 08:30 in New York on Monday is 13:30 UTC; Amsterdam (the env value) would be 14:30 there.
    const ny = new Date("2026-12-07T13:30:00Z");
    expect(await startScheduledRuns(local, ny)).toBe(0);
    const res = await call("/api/workspace", { method: "PATCH", body: JSON.stringify({ timeZone: "America/New_York" }) });
    expect(((await res.json()) as { workspace: { timeZone: string } }).workspace.timeZone).toBe("America/New_York");
    expect(await startScheduledRuns(local, MONDAY_0830_AMS)).toBe(0);
    expect(await startScheduledRuns(local, ny)).toBe(1);
    expect((await call("/api/workspace", { method: "PATCH", body: JSON.stringify({ timeZone: "Mars/Olympus" }) })).status).toBe(400);
    await env.DB.prepare("DELETE FROM settings WHERE key = 'workspace.timeZone'").run();
  });

  it("tops up when fewer days are covered than the pipeline keeps, at most twice a day", async () => {
    await save({ ...pipeline, schedule: { ...pipeline.schedule, enabled: false }, keepDays: 30 });
    expect(await startScheduledRuns(local, MONDAY_0830_AMS)).toBe(1);
    await env.DB.prepare("UPDATE runs SET status = 'done'").run();
    expect(await startScheduledRuns(local, new Date(MONDAY_0830_AMS.getTime() + 60 * 60 * 1000))).toBe(0);
  });
});

describe("several pipelines per project", () => {
  type Out = { pipeline: Pipeline; pipelines: Pipeline[] };
  const add = (body: unknown) => call(`/api/projects/${NWT}/pipelines`, { method: "POST", body: JSON.stringify(body) });

  beforeEach(async () => {
    await env.DB.prepare("DELETE FROM run_events").run();
    await env.DB.prepare("DELETE FROM runs").run();
    await env.DB.prepare("UPDATE projects SET pipeline_json = NULL WHERE id = ?").bind(NWT).run();
  });

  it("adds one from a template or a copy, without a schedule, and edits each on its own", async () => {
    await save(pipeline);
    const reels = (await (await add({ name: "Reels", template: "trends" })).json()) as Out;
    expect(reels.pipeline).toMatchObject({ id: "reels", name: "Reels", template: "trends", schedule: { enabled: false } });
    expect(reels.pipelines.map((p) => p.id)).toEqual(["main", "reels"]);
    const copy = (await (await add({ name: "Reels", copyOf: "main" })).json()) as Out;
    expect(copy.pipeline.id).toBe("reels-2");
    expect(copy.pipeline.steps).toEqual(pipeline.steps);

    expect((await save({ ...reels.pipeline, name: "Short videos" })).status).toBe(200);
    const { project } = (await (await call(`/api/projects/${NWT}`)).json()) as { project: { pipeline: Pipeline; pipelines: Pipeline[] } };
    expect(project.pipelines.map((p) => p.name)).toEqual(["Research to post", "Short videos", "Reels"]);
    expect(project.pipeline.id).toBe("main");

    expect((await add({ name: "X", template: "nope" })).status).toBe(400);
    expect((await add({ name: "X", copyOf: "nope" })).status).toBe(404);
  });

  it("starts an empty one with only your review and schedule", async () => {
    const out = (await (await add({ name: "Reels", template: "empty" })).json()) as Out;
    expect(out.pipeline.steps.map((s) => s.type)).toEqual(["review", "schedule"]);
    expect(out.pipeline.template).toBe("empty");
  });

  it("names the pipeline that isn't ready on Today, and links to it", async () => {
    await save(pipeline);
    await add({ name: "Reels", template: "empty" });
    type Need = { kind: string; title: string; href: string };
    const { needs } = (await (await call(`/api/today?project=${NWT}`)).json()) as { needs: Need[] };
    const need = needs.find((n) => n.kind === "pipeline_not_ready")!;
    expect(need.title).toContain("Reels");
    expect(need.href).toContain("pipeline=reels");
  });

  it("removes one, and the last leaves none: runs then say to make a recipe", async () => {
    await add({ name: "Reels" });
    const del = (id: string) => call(`/api/projects/${NWT}/pipelines/${id}`, { method: "DELETE" });
    expect((await del("reels")).status).toBe(200);
    expect((await del("reels")).status).toBe(404);
    expect((await del("main")).status).toBe(200);
    const { project } = (await (await call(`/api/projects/${NWT}`)).json()) as { project: { pipelines: unknown[] } };
    expect(project.pipelines).toEqual([]);
    const run = await call("/api/runs", { method: "POST", body: JSON.stringify({ kind: "create", projectId: NWT }) });
    expect(run.status).toBe(409);
    expect(((await run.json()) as { error: { code: string } }).error.code).toBe("no_pipeline");
    expect((await add({ name: "Posts" })).status).toBe(201);
  });

  it("runs the pipeline asked for, one run at a time per pipeline, and schedules each on its own", async () => {
    await save(pipeline);
    await save({ ...pipeline, id: "reels", name: "Reels", steps: pipeline.steps.map((s) => (s.type === "draft" ? { ...s, cfg: { ...s.cfg, perRun: 2, mix: { text: 0, image: 0, video: 2 } } } : s)) });
    const start = (pipelineId?: string) => call("/api/runs", { method: "POST", body: JSON.stringify({ kind: "create", projectId: NWT, pipelineId }) });
    expect((await start("reels")).status).toBe(201);
    expect((await start("reels")).status).toBe(409);
    expect((await start()).status).toBe(201);
    expect((await start("gone")).status).toBe(404);
    const rows = (await env.DB.prepare("SELECT input_json FROM runs ORDER BY started_at").all<{ input_json: string }>()).results.map((r) => JSON.parse(r.input_json) as { pipelineId: string; count: number });
    expect(rows.map((r) => [r.pipelineId, r.count])).toEqual([["reels", 2], ["main", 4]]);

    await env.DB.prepare("DELETE FROM runs").run();
    expect(await startScheduledRuns(local, MONDAY_0830_AMS)).toBe(2);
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

describe("test runs keep the format mix sendable", () => {
  it("scales a mix by largest remainder, ties to text", async () => {
    const { scaleMix } = await import("../src/lib/pipeline-run");
    expect(scaleMix({ text: 3, image: 3, video: 0 }, 1)).toEqual({ text: 1, image: 0, video: 0 });
    expect(scaleMix({ text: 3, image: 3, video: 0 }, 3)).toEqual({ text: 2, image: 1, video: 0 });
    expect(scaleMix({ text: 1, image: 1, video: 1 }, 2)).toEqual({ text: 1, image: 1, video: 0 });
    expect(scaleMix({ text: 0, image: 6, video: 0 }, 1)).toEqual({ text: 0, image: 1, video: 0 });
    expect(scaleMix({ text: 1, image: 4, video: 1 }, 3)).toEqual({ text: 1, image: 2, video: 0 });
    expect(scaleMix({ text: 0, image: 0, video: 0 }, 2)).toEqual({ text: 2, image: 0, video: 0 });
    for (let n = 1; n <= 12; n++) {
      const m = scaleMix({ text: 2, image: 3, video: 1 }, n);
      expect(m.text + m.image + m.video).toBe(n);
    }
  });

  it("a test run with 1 draft from a 3 text / 3 image mix writes text", async () => {
    const { withDraftCount } = await import("../src/lib/pipeline-run");
    const p = withSteps(DEFAULT_PIPELINE, (s) => (s.type === "draft" ? { ...s, cfg: { ...s.cfg, perRun: 6, mix: { text: 3, image: 3, video: 0 } } } : s));
    const draft = withDraftCount(p, 1).steps.find((s) => s.type === "draft")!;
    expect(draft.cfg).toMatchObject({ perRun: 1, mix: { text: 1, image: 0, video: 0 } });
  });
});
