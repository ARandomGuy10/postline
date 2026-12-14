import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { localSlot } from "@postline/shared";
import { startRun } from "../src/db/runs";
import { putSetting } from "../src/db/settings";
import { startWeeklyReviews } from "../src/cron";
import { weekOf } from "../src/db/learnings";
import type { Complete } from "../src/lib/ai-engine";
import { NWT, WS, call, seedPost } from "./helpers";

const local = { ...env, DISPLAY_TZ: "Europe/Amsterdam" };
// Saturday 12 Dec 2026, 09:30 in Amsterdam.
const SAT_9 = new Date("2026-12-12T08:30:00.000Z");

async function postedWithNumbers(n: number, format = "text"): Promise<string[]> {
  const ids: string[] = [];
  for (let i = 0; i < n; i++) {
    const posted = new Date(SAT_9.getTime() - (i + 2) * 86_400_000).toISOString();
    const id = await seedPost("posted", { format, posted_at: posted, scheduler_post_id: `r-${format}-${i}`, pipeline_id: format === "video" ? "reels" : "main" });
    await env.DB.prepare("INSERT INTO metrics (workspace_id, post_id, captured_at, impressions, likes, replies) VALUES ('default', ?, ?, ?, ?, ?)")
      .bind(id, new Date(Date.parse(posted) + 25 * 3_600_000).toISOString(), 1000, format === "video" ? 80 : 30, 5)
      .run();
    ids.push(id);
  }
  return ids;
}

function fakeComplete(answer: (user: string) => unknown) {
  const seen: { system: string; user: string }[] = [];
  const complete = (async (req: { system: string; user: string }) => {
    seen.push(req);
    return answer(req.user);
  }) as unknown as Complete;
  return { complete, seen };
}

const reset = () =>
  env.DB.batch([
    env.DB.prepare("DELETE FROM metrics"), env.DB.prepare("DELETE FROM learnings"), env.DB.prepare("DELETE FROM post_events"),
    env.DB.prepare("DELETE FROM posts"), env.DB.prepare("DELETE FROM runs"), env.DB.prepare("DELETE FROM settings"),
  ]);

describe("weekly learnings", () => {
  beforeEach(reset);

  it("the API engine turns results into learnings with real evidence", async () => {
    await putSetting(env.DB, WS, "ai.engine", "anthropic");
    const video = await postedWithNumbers(3, "video");
    await postedWithNumbers(3, "text");
    const { complete, seen } = fakeComplete(() => ({
      learnings: [{ insight: "Video got <b>2.4x</b> the engagement of text (8.5% vs 3.5%)", evidence: [...video, "not-a-post"] }],
      summary: "Video wins",
    }));
    const run = await startRun(env, { workspaceId: WS, projectId: NWT, kind: "weekly", requestedBy: "me", payload: {} }, undefined, complete);
    expect(run).toMatchObject({ status: "done" });
    expect(run.summary).toContain("1 learning written");
    expect(seen[0]!.user).toContain('"engagementRate": 8.5');
    const { learnings } = await (await call("/api/learnings?project=nwt")).json<{ learnings: { insight: string; evidence: string[]; week_of: string }[] }>();
    expect(learnings[0]).toMatchObject({ insight: "Video got 2.4x the engagement of text (8.5% vs 3.5%)", evidence: video, week_of: weekOf() });
  });

  it("says when there aren't enough results yet", async () => {
    await putSetting(env.DB, WS, "ai.engine", "anthropic");
    await postedWithNumbers(2);
    const { complete, seen } = fakeComplete(() => ({ learnings: [], summary: "" }));
    const run = await startRun(env, { workspaceId: WS, projectId: NWT, kind: "weekly", requestedBy: "me", payload: {} }, undefined, complete);
    expect(run.summary).toContain("Not enough results yet");
    expect(seen).toHaveLength(0);
  });

  it("the cron queues one review on Saturday 09:00 for the runner, once a week", async () => {
    expect(localSlot(SAT_9, "Europe/Amsterdam")).toEqual({ day: "sat", hour: 9 });
    await putSetting(env.DB, WS, "ai.engine", "local");
    await putSetting(env.DB, WS, "local.lastSeen", new Date(SAT_9.getTime() - 60_000).toISOString());
    await postedWithNumbers(5);
    expect(await startWeeklyReviews(local, new Date("2026-12-11T08:30:00.000Z"))).toBe(0); // Friday
    expect(await startWeeklyReviews(local, SAT_9)).toBe(1);
    expect(await startWeeklyReviews(local, SAT_9)).toBe(0);
    const claim = await (await call("/agent/runs/claim", { method: "POST", actor: "routine" })).json<{ run: { kind: string; projectId: string; payload: { engine: string } } }>();
    expect(claim.run).toMatchObject({ kind: "weekly", projectId: NWT, payload: { engine: "local" } });
  });

  it("skips and says so on Today when the engine can't do it", async () => {
    await putSetting(env.DB, WS, "ai.engine", "routines");
    await postedWithNumbers(5);
    expect(await startWeeklyReviews(local, SAT_9)).toBe(0);
    const run = await env.DB.prepare("SELECT kind, status, error FROM runs").first<{ kind: string; status: string; error: string }>();
    expect(run).toMatchObject({ kind: "weekly", status: "failed" });
    expect(run!.error).toContain("weekly routine");
    // Today lists failed runs from the last two days; SAT_9 is a fixed date, so move the run to now.
    await env.DB.prepare("UPDATE runs SET started_at = ?").bind(new Date().toISOString()).run();
    const today = await (await call("/api/today?project=all")).json<{ needs: { kind: string; title: string; detail: string }[] }>();
    expect(today.needs.find((n) => n.kind === "run_failed")).toMatchObject({ title: "The weekly review for NetWorthTrackr didn't run" });
  });

  it("leaves projects with fewer than 5 measured posts alone", async () => {
    await putSetting(env.DB, WS, "ai.engine", "anthropic");
    await postedWithNumbers(4);
    expect(await startWeeklyReviews(local, SAT_9)).toBe(0);
    expect(await env.DB.prepare("SELECT COUNT(*) AS n FROM runs").first("n")).toBe(0);
  });
});

describe("/agent weekly routes", () => {
  beforeEach(reset);

  it("gives a routine the results table and takes its learnings", async () => {
    const ids = await postedWithNumbers(5);
    const res = await (await call("/agent/results?project=nwt", { actor: "routine" })).json<{ results: { postId: string; impressions: number; engagementRate: number }[] }>();
    expect(res.results).toHaveLength(5);
    expect(res.results[0]).toMatchObject({ impressions: 1000, engagementRate: 3.5 });
    const post = await call("/agent/learnings", {
      method: "POST", actor: "routine",
      body: JSON.stringify({ projectId: "nwt", learnings: [{ insight: "Short hooks did better", evidence: [ids[0], "nope"] }] }),
    });
    expect(post.status).toBe(201);
    expect((await post.json<{ learnings: { evidence: string[] }[] }>()).learnings[0]!.evidence).toEqual([ids[0]]);
    const ctx = await (await call("/agent/context?project=nwt", { actor: "routine" })).json<{ learnings: { insight: string }[] }>();
    expect(ctx.learnings[0]!.insight).toBe("Short hooks did better");
  });

  it("is closed to the browser, and a routine can't write four at once", async () => {
    expect((await call("/agent/learnings", { method: "POST", body: JSON.stringify({ projectId: "nwt", learnings: [{ insight: "x" }] }) })).status).toBe(403);
    const many = Array.from({ length: 4 }, () => ({ insight: "x" }));
    expect((await call("/agent/learnings", { method: "POST", actor: "routine", body: JSON.stringify({ projectId: "nwt", learnings: many }) })).status).toBe(400);
  });
});
