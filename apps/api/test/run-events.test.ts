import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { createScheduledRun, MAX_RUN_EVENTS } from "../src/db/runs";
import { NWT, WS, call } from "./helpers";

const at = new Date().toISOString();
const post = (id: string, events: unknown[]) =>
  call(`/agent/runs/${id}/events`, { method: "POST", actor: "routine", body: JSON.stringify({ events }) });

describe("run log", () => {
  beforeEach(async () => {
    await env.DB.prepare("DELETE FROM run_events").run();
  });

  it("stores events in order and returns them with the run", async () => {
    const run = await createScheduledRun(env.DB, WS, "create", NWT);
    expect((await post(run.id, [{ at, type: "search", text: "Searched: <b>FX</b>" }, { at, type: "error", text: "403 on approve" }])).status).toBe(200);
    expect((await post(run.id, [{ at, type: "result", text: "Done" }])).status).toBe(200);
    const body = (await (await call(`/api/runs/${run.id}`)).json()) as { events: { seq: number; type: string; text: string }[]; postCount: number };
    expect(body.events.map((e) => [e.seq, e.type])).toEqual([[1, "search"], [2, "error"], [3, "result"]]);
    expect(body.events[0]!.text).toBe("Searched: FX");
    expect(body.postCount).toBe(0);
    expect((body as unknown as { posts: unknown[] }).posts).toEqual([]);
  });

  it("keeps the step Claude reports, and refuses a malformed one", async () => {
    const run = await createScheduledRun(env.DB, WS, "create", NWT);
    expect((await post(run.id, [{ at, type: "note", text: "Starting Web research", step: "web-1" }])).status).toBe(200);
    expect((await post(run.id, [{ at, type: "note", text: "x", step: "no spaces please" }])).status).toBe(400);
    const body = (await (await call(`/api/runs/${run.id}`)).json()) as { events: { step: string | null }[] };
    expect(body.events.map((e) => e.step)).toEqual(["web-1"]);
  });

  it("caps a run's log and refuses unknown runs and the browser", async () => {
    const run = await createScheduledRun(env.DB, WS, "create", NWT);
    const many = Array.from({ length: 100 }, () => ({ at, type: "note", text: "x" }));
    for (let i = 0; i < 5; i++) await post(run.id, many);
    const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM run_events WHERE run_id = ?").bind(run.id).first<{ n: number }>();
    expect(n!.n).toBe(MAX_RUN_EVENTS);
    expect((await post("nope", [{ at, type: "note", text: "x" }])).status).toBe(404);
    expect((await call(`/agent/runs/${run.id}/events`, { method: "POST", body: JSON.stringify({ events: [] }) })).status).toBe(403);
  });
});
