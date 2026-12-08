import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { runOutbox, unschedule } from "../src/lib/outbox";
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
    const text = await seedPost("approved", { format: "text", account_id: ACCOUNT, body: "Ship it" });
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
});
