import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { SENDS_PER_RUN, pickForQueue, runOutbox, unschedule } from "../src/lib/outbox";
import type { Sendable } from "../src/db/posts";
import type { RemoteStatus, Scheduler, ScheduleInput } from "../src/scheduler/types";
import { WS, call, seedPost } from "./helpers";

const ACCOUNT = "01KBNWTX000000000000000000";
let remoteIds = 0;

function fakeScheduler(opts: { fail?: boolean; status?: RemoteStatus } = {}) {
  const sent: ScheduleInput[] = [];
  const s: Scheduler = {
    name: "buffer",
    channels: async () => [],
    schedule: async (input) => {
      if (opts.fail) throw new Error("Queue is full");
      sent.push(input);
      return { id: `remote-${++remoteIds}`, dueAt: "2027-01-01T10:00:00.000Z" };
    },
    status: async () => opts.status ?? { state: "scheduled", dueAt: null },
    unschedule: async () => {},
  };
  return { s, sent };
}

const stageOf = async (id: string) =>
  (await env.DB.prepare("SELECT stage, version, scheduler_post_id, platform_url, send_error FROM posts WHERE id = ?").bind(id).first<{ stage: string; version: number; scheduler_post_id: string | null; platform_url: string | null; send_error: string | null }>())!;

describe("outbox", () => {
  beforeEach(async () => {
    await env.DB.prepare("UPDATE social_accounts SET scheduler_channel_id = 'chan-x' WHERE id = ?").bind(ACCOUNT).run();
  });

  it("sends approved text posts and leaves the rest alone", async () => {
    const text = await seedPost("approved", { format: "text", account_id: ACCOUNT, hook: "Ship it", body: "Ship it" });
    const noMedia = await seedPost("approved", { format: "image", account_id: ACCOUNT });
    const draft = await seedPost("draft", { format: "text", account_id: ACCOUNT });
    const { s, sent } = fakeScheduler();
    const r = await runOutbox(env, WS, s);
    expect(r.sent).toBe(1);
    expect(sent).toEqual([{ channelId: "chan-x", text: "Ship it", mediaUrls: [] }]);
    expect(await stageOf(text)).toMatchObject({ stage: "scheduled", scheduler_post_id: `remote-${remoteIds}` });
    expect((await stageOf(noMedia)).stage).toBe("approved");
    expect((await stageOf(draft)).stage).toBe("draft");
    const ev = await env.DB.prepare("SELECT actor, to_stage FROM post_events WHERE post_id = ? ORDER BY at DESC LIMIT 1").bind(text).first();
    expect(ev).toMatchObject({ actor: "system", to_stage: "scheduled" });
  });

  it("sends the hook too when the body doesn't start with it", async () => {
    await env.DB.prepare("UPDATE posts SET stage = 'archived' WHERE stage = 'approved'").run();
    await seedPost("approved", { format: "text", account_id: ACCOUNT, hook: "Net worth is a habit", body: "Log it once a month." });
    const { s, sent } = fakeScheduler();
    await runOutbox(env, WS, s);
    expect(sent.map((x) => x.text)).toEqual(["Net worth is a habit\n\nLog it once a month."]);
  });

  it("keeps a post approved when the scheduler refuses it", async () => {
    const id = await seedPost("approved", { format: "text", account_id: ACCOUNT });
    const r = await runOutbox(env, WS, fakeScheduler({ fail: true }).s);
    expect(r).toMatchObject({ sent: 0, failed: 1 });
    expect(await stageOf(id)).toMatchObject({ stage: "approved", send_error: "Queue is full" });
    const today = await (await call("/api/today?project=all")).json<{ needs: { kind: string; detail: string }[] }>();
    expect(today.needs.find((n) => n.kind === "send_failed")?.detail).toContain("Queue is full");
    await runOutbox(env, WS, fakeScheduler().s);
    expect(await stageOf(id)).toMatchObject({ stage: "scheduled", send_error: null });
  });

  it("unschedules: deletes it from the scheduler and puts it back in review", async () => {
    const id = await seedPost("scheduled", { format: "text", account_id: ACCOUNT, scheduler_post_id: "remote-7", scheduled_at: "2027-01-01T10:00:00.000Z" });
    const deleted: string[] = [];
    const s = { ...fakeScheduler().s, unschedule: async (rid: string) => { deleted.push(rid); } };
    const post = await unschedule(env, WS, id, (await stageOf(id)).version, s);
    expect(deleted).toEqual(["remote-7"]);
    expect(post.stage).toBe("review");
    expect(await stageOf(id)).toMatchObject({ stage: "review", scheduler_post_id: null });
  });

  it("unschedules from the app, and needs the current version", async () => {
    const id = await seedPost("scheduled", { format: "text", account_id: ACCOUNT });
    const stale = await call(`/api/posts/${id}/transition`, { method: "POST", body: JSON.stringify({ to: "approved", version: 99 }) });
    expect(stale.status).toBe(409);
    const res = await call(`/api/posts/${id}/transition`, { method: "POST", body: JSON.stringify({ to: "approved", version: 1 }) });
    expect((await res.json<{ post: { stage: string } }>()).post.stage).toBe("review");
  });

  it("marks posts the scheduler sent as posted", async () => {
    const id = await seedPost("scheduled", { format: "text", account_id: ACCOUNT, scheduler_post_id: "remote-9" });
    const r = await runOutbox(env, WS, fakeScheduler({ status: { state: "sent", sentAt: "2027-01-01T10:00:00.000Z", url: "https://x.com/p/1" } }).s);
    expect(r.posted).toBeGreaterThanOrEqual(1);
    expect(await stageOf(id)).toMatchObject({ stage: "posted", platform_url: "https://x.com/p/1" });
  });

  it("is off until the owner switches it on", async () => {
    const before = await (await call("/api/settings")).json<{ scheduler: { autoSend: boolean } }>();
    expect(before.scheduler.autoSend).toBe(false);
    const res = await call("/api/settings/auto-send", { method: "PUT", body: JSON.stringify({ on: true }) });
    expect((await res.json<{ scheduler: { autoSend: boolean } }>()).scheduler.autoSend).toBe(true);
    const routine = await call("/api/settings/auto-send", { method: "PUT", body: JSON.stringify({ on: true }), actor: "routine" });
    expect(routine.status).toBe(403);
  });

  it("keeps at most the queue limit scheduled per channel, oldest approved first", async () => {
    await env.DB.prepare("UPDATE posts SET stage = 'archived' WHERE stage IN ('approved', 'scheduled')").run();
    await seedPost("scheduled", { format: "text", account_id: ACCOUNT, scheduler_post_id: "remote-q1" });
    const ids: string[] = [];
    for (let i = 0; i < 3; i++) ids.push(await seedPost("approved", { format: "text", account_id: ACCOUNT, hook: `Post ${i}`, body: `Post ${i}`, updated_at: `2026-12-0${i + 1}T10:00:00.000Z` }));
    await call("/api/settings/queue-limit", { method: "PUT", body: JSON.stringify({ limit: 2 }) });
    const { s, sent } = fakeScheduler();
    const r = await runOutbox(env, WS, s);
    expect(r).toMatchObject({ sent: 1, failed: 0, waiting: 2 });
    expect(sent.map((x) => x.text)).toEqual(["Post 0"]);
    expect(await stageOf(ids[1]!)).toMatchObject({ stage: "approved", send_error: null });
    // The scheduled post goes out, so one more fits next hour.
    const firstOut: Scheduler = { ...fakeScheduler().s, status: async (id) => (id === "remote-q1" ? { state: "sent", sentAt: "2027-01-01T10:00:00.000Z", url: null } : { state: "scheduled", dueAt: null }) };
    const r2 = await runOutbox(env, WS, firstOut);
    expect(r2).toMatchObject({ sent: 1, waiting: 1 });
    expect((await stageOf(ids[1]!)).stage).toBe("scheduled");
    expect((await stageOf(ids[2]!)).stage).toBe("approved");
    await call("/api/settings/queue-limit", { method: "PUT", body: JSON.stringify({ limit: "default" }) });
  });

  it("defaults to 10 for Buffer and no limit for others, and only the owner sets it", async () => {
    const posts = Array.from({ length: 12 }, (_, i): Sendable => ({ id: `p${i}`, version: 1, format: "text", hook: null, body: "", channel_id: i < 11 ? "a" : "b", media: null }));
    expect(pickForQueue(posts, new Map([["a", 3]]), 10)).toMatchObject({ waiting: 4 });
    expect(pickForQueue(posts, new Map(), null).send).toHaveLength(12);
    const many = Array.from({ length: 30 }, (_, i): Sendable => ({ id: `m${i}`, version: 1, format: "text", hook: null, body: "", channel_id: "c", media: null }));
    expect(pickForQueue(many, new Map(), null)).toMatchObject({ waiting: 30 - SENDS_PER_RUN });

    const put = (limit: unknown, actor?: "routine") => call("/api/settings/queue-limit", { method: "PUT", body: JSON.stringify({ limit }), actor });
    expect((await put(null, "routine")).status).toBe(403);
    expect((await put(0)).status).toBe(400);
    const off = await (await put(null)).json<{ scheduler: { queueLimit: number | null; queueLimitDefault: boolean } }>();
    expect(off.scheduler).toMatchObject({ queueLimit: null, queueLimitDefault: false });
    const def = await (await put("default")).json<{ scheduler: { provider: string | null; queueLimit: number | null; queueLimitDefault: boolean } }>();
    expect(def.scheduler.queueLimitDefault).toBe(true);
    expect(def.scheduler.queueLimit).toBe(def.scheduler.provider === "buffer" ? 10 : null);
  });
});
