import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { BufferScheduler } from "../src/scheduler/buffer";
import { PostizScheduler, postizBase } from "../src/scheduler/postiz";
import { matchByHandle } from "../src/scheduler";
import { WS, call } from "./helpers";

function fake(responses: unknown[]) {
  const calls: { url: string; init: RequestInit }[] = [];
  const f = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return new Response(JSON.stringify(responses.shift()), { status: 200 });
  }) as unknown as typeof fetch;
  return { f, calls };
}

describe("BufferScheduler", () => {
  it("lists channels across organizations and maps twitter to x", async () => {
    const { f, calls } = fake([
      { data: { account: { organizations: [{ id: "org1" }] } } },
      { data: { channels: [{ id: "c1", name: "networthtrackr", displayName: null, service: "twitter", isDisconnected: false }] } },
    ]);
    const chans = await new BufferScheduler("key", f).channels();
    expect(chans).toEqual([{ id: "c1", platform: "x", name: "networthtrackr", connected: true }]);
    expect((calls[0]!.init.headers as Record<string, string>).authorization).toBe("Bearer key");
    expect(JSON.parse(calls[1]!.init.body as string).variables).toEqual({ org: "org1" });
  });

  it("queues a post with images, or schedules it at a time", async () => {
    const { f, calls } = fake([
      { data: { createPost: { __typename: "PostActionSuccess", post: { id: "p1", dueAt: null } } } },
      { data: { createPost: { __typename: "PostActionSuccess", post: { id: "p2", dueAt: "2027-01-01T10:00:00.000Z" } } } },
    ]);
    const b = new BufferScheduler("key", f);
    expect(await b.schedule({ channelId: "c1", text: "Hi", mediaUrls: ["https://m/x.png"] })).toEqual({ id: "p1", dueAt: null });
    expect(JSON.parse(calls[0]!.init.body as string).variables.input).toMatchObject({ mode: "addToQueue", schedulingType: "automatic", assets: [{ image: { url: "https://m/x.png" } }] });
    await b.schedule({ channelId: "c1", text: "Hi", mediaUrls: [], dueAt: "2027-01-01T10:00:00.000Z" });
    expect(JSON.parse(calls[1]!.init.body as string).variables.input).toMatchObject({ mode: "customScheduled", dueAt: "2027-01-01T10:00:00.000Z" });
  });

  it("turns a mutation error and a refused key into readable errors", async () => {
    const { f } = fake([{ data: { createPost: { __typename: "LimitReachedError", message: "Queue is full" } } }]);
    await expect(new BufferScheduler("key", f).schedule({ channelId: "c1", text: "Hi", mediaUrls: [] })).rejects.toMatchObject({ code: "scheduler_failed", message: expect.stringContaining("Queue is full") });
    const denied = (async () => new Response("{}", { status: 401 })) as unknown as typeof fetch;
    await expect(new BufferScheduler("bad", denied).channels()).rejects.toMatchObject({ code: "scheduler_auth" });
  });
});

describe("Buffer metrics", () => {
  it("maps Buffer's metric types to our columns, deprecated names as a fallback", async () => {
    const { f, calls } = fake([
      { data: { post: { metrics: [
        { type: "impressions", value: 1200 }, { type: "reactions", value: 31 }, { type: "comments", value: 4 },
        { type: "retweets", value: 2 }, { type: "clicks", value: 9.4 }, { type: "engagementRate", value: 3.8 },
      ] } } },
      { data: { post: { metrics: null } } },
    ]);
    const b = new BufferScheduler("key", f);
    expect(await b.metrics("p1")).toEqual({ impressions: 1200, reach: null, views: null, likes: 31, replies: 4, reposts: 2, shares: null, clicks: 9, saves: null });
    expect(JSON.parse(calls[0]!.init.body as string).variables).toEqual({ id: "p1" });
    expect(await b.metrics("p2")).toBeNull();
  });
});

describe("PostizScheduler", () => {
  it("finds the API base for hosted and self-hosted installs", () => {
    expect(postizBase("https://api.postiz.com")).toBe("https://api.postiz.com/public/v1");
    expect(postizBase("https://postiz.example.com/")).toBe("https://postiz.example.com/api/public/v1");
    expect(postizBase("https://postiz.example.com/api/public/v1")).toBe("https://postiz.example.com/api/public/v1");
  });

  it("lists integrations with the bare key", async () => {
    const { f, calls } = fake([[{ id: "i1", name: "NWT", identifier: "linkedin-page", profile: "networthtrackr", disabled: false }]]);
    expect(await new PostizScheduler("https://postiz.example.com", "k", f).channels()).toEqual([{ id: "i1", platform: "linkedin", name: "networthtrackr", connected: true }]);
    expect(calls[0]!.url).toBe("https://postiz.example.com/api/public/v1/integrations");
    expect((calls[0]!.init.headers as Record<string, string>).authorization).toBe("k");
  });
});

describe("matchByHandle", () => {
  it("links by platform and handle, ignoring @ and case, never reusing a channel", () => {
    const accounts = [
      { id: "a1", platform: "x", handle: "@NetWorthTrackr", scheduler_channel_id: null },
      { id: "a2", platform: "instagram", handle: "@networthtrackr", scheduler_channel_id: null },
      { id: "a3", platform: "x", handle: "@other", scheduler_channel_id: "c9" },
    ];
    const channels = [
      { id: "c1", platform: "x", name: "networthtrackr" },
      { id: "c2", platform: "tiktok", name: "networthtrackr" },
    ];
    expect(matchByHandle(accounts, channels)).toEqual([{ accountId: "a1", channelId: "c1" }]);
  });
});

describe("scheduler routes", () => {
  beforeEach(async () => {
    await env.DB.prepare("DELETE FROM settings").run();
  });

  it("says to connect a scheduler first", async () => {
    const res = await call("/api/scheduler/channels");
    expect(res.status).toBe(409);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe("scheduler_not_configured");
  });

  it("is browser only", async () => {
    expect((await call("/api/scheduler/channels", { actor: "routine" })).status).toBe(403);
  });

  void WS;
});
