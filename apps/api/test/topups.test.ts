import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { DEFAULT_PIPELINE, draftFormats, writePipelines, type Pipeline } from "@postline/shared";
import { startScheduledRuns } from "../src/cron";
import { daysCovered } from "../src/db/projects";
import { NWT, WS, seedPost } from "./helpers";

const local = { ...env, DISPLAY_TZ: "Europe/Amsterdam" };
const NOW = new Date("2026-12-07T07:30:00Z");
const withMix = (p: Pipeline, mix: { text: number; image: number; video: number }): Pipeline => ({
  ...p,
  steps: p.steps.map((s) => (s.type === "draft" ? { ...s, cfg: { ...s.cfg, perRun: mix.text + mix.image + mix.video, mix } } : s)),
});
const off = { enabled: false, days: [], hour: 8 } as Pipeline["schedule"];
const text = withMix({ ...DEFAULT_PIPELINE, id: "main", name: "Text", schedule: off, keepDays: 3 }, { text: 3, image: 0, video: 0 });
const reels = withMix({ ...DEFAULT_PIPELINE, id: "reels", name: "Reels", schedule: off, keepDays: 3 }, { text: 0, image: 0, video: 2 });
const covered = (p: Pipeline) => daysCovered(env.DB, WS, NWT, { id: p.id, formats: draftFormats(p) }, NOW);

describe("top-ups count each pipeline's own posts", () => {
  beforeEach(async () => {
    for (const t of ["run_events", "runs", "metrics", "post_events", "posts"]) await env.DB.prepare(`DELETE FROM ${t}`).run();
    await env.DB.prepare("UPDATE projects SET pipeline_json = ? WHERE id = ?").bind(writePipelines([text, reels]), NWT).run();
    await env.DB.prepare("INSERT OR REPLACE INTO settings (workspace_id, key, value, secret, updated_at) VALUES ('default', 'ai.engine', 'local', 0, ?)").bind(NOW.toISOString()).run();
    await env.DB.prepare("INSERT OR REPLACE INTO settings (workspace_id, key, value, secret, updated_at) VALUES ('default', 'local.lastSeen', ?, 0, ?)").bind(NOW.toISOString(), NOW.toISOString()).run();
  });

  it("reads the formats a pipeline drafts", () => {
    expect(draftFormats(text)).toEqual(["text", "thread"]);
    expect(draftFormats(reels)).toEqual(["video"]);
    expect(draftFormats({ ...text, steps: text.steps.filter((s) => s.type !== "draft") })).toHaveLength(5);
  });

  it("counts a pipeline's own posts, and older posts by the formats it drafts", async () => {
    for (let i = 0; i < 5; i++) await seedPost("review", { format: "text", pipeline_id: "main" });
    await seedPost("approved", { format: "video", pipeline_id: "reels" });
    // Made before posts.pipeline_id: counted by format.
    await seedPost("scheduled", { format: "video", scheduled_at: "2026-12-09T08:00:00.000Z" });
    await seedPost("review", { format: "thread" });
    // Not lined up: already went out.
    await seedPost("scheduled", { format: "video", pipeline_id: "reels", scheduled_at: "2026-12-01T08:00:00.000Z" });
    // The project posts twice a day: 6 text posts cover 3 days, 2 videos 1 day.
    expect(await covered(text)).toBe(3);
    expect(await covered(reels)).toBe(1);
  });

  it("tops up the pipeline that is short even when another fills the calendar", async () => {
    for (let i = 0; i < 6; i++) await seedPost("approved", { format: "text", pipeline_id: "main" });
    expect(await startScheduledRuns(local, NOW)).toBe(1);
    const runs = (await env.DB.prepare("SELECT input_json FROM runs").all<{ input_json: string }>()).results;
    expect(runs.map((r) => (JSON.parse(r.input_json) as { pipelineId: string }).pipelineId)).toEqual(["reels"]);
  });
});
