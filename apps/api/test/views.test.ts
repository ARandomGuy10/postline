import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { call, NWT, seedPost } from "./helpers";

const ACC = "01KBNWTX000000000000000000";

describe("today", () => {
  beforeEach(async () => {
    await env.DB.prepare("DELETE FROM post_events").run();
    await env.DB.prepare("DELETE FROM posts").run();
  });

  it("counts a day as covered only when every slot that day is filled", async () => {
    // NWT posts 2 a day. Today and tomorrow are full in the scheduler; 2 approved fill day 3; 2 in review would fill day 4.
    const day = (k: number) => new Date(Date.now() + k * 86_400_000).toISOString();
    for (const k of [0, 0, 1, 1]) await seedPost("scheduled", { account_id: ACC, scheduled_at: day(k) });
    for (let i = 0; i < 2; i++) await seedPost("approved", { account_id: ACC });
    for (let i = 0; i < 2; i++) await seedPost("review", { account_id: ACC });
    const res = await call("/api/today?project=nwt");
    expect(res.status).toBe(200);
    const d = (await res.json()) as {
      today: string; reviewCount: number; coveredUntil: string; ifApproved: string; needs: { kind: string }[];
      channels: { accountId: string; coveredUntil: string; days: { scheduled: number; approved: number }[] }[];
    };
    const ch = d.channels.find((c) => c.accountId === ACC)!;
    expect(d.reviewCount).toBe(2);
    expect(ch.days.slice(0, 4).map((x) => [x.scheduled, x.approved])).toEqual([[2, 0], [2, 0], [0, 2], [0, 0]]);
    expect(ch.coveredUntil > d.today).toBe(true);
    expect(d.coveredUntil).toBe(ch.coveredUntil);
    expect(d.ifApproved > d.coveredUntil).toBe(true);
    // The seeded account has no scheduler channel yet, and has approved posts waiting.
    expect(d.needs.map((n) => n.kind)).toContain("unconnected");
    // Skipped setup steps show up as to-dos.
    expect(d.needs.map((n) => n.kind)).toEqual(expect.arrayContaining(["setup_ai", "setup_scheduler"]));
  });

  it("four posts on one day cover one day", async () => {
    for (let i = 0; i < 4; i++) await seedPost("scheduled", { account_id: ACC, scheduled_at: new Date().toISOString() });
    const d = (await (await call("/api/today?project=nwt")).json()) as { today: string; coveredUntil: string };
    expect(d.coveredUntil).toBe(d.today);
  });

  it("is null when nothing covers today", async () => {
    const d = (await (await call("/api/today?project=nwt")).json()) as { coveredUntil: string | null };
    expect(d.coveredUntil).toBeNull();
  });

  it("is for the owner only", async () => {
    expect((await call("/api/today", { actor: "routine" })).status).toBe(403);
  });
});

describe("studio", () => {
  it("counts work per agent", async () => {
    await env.DB.prepare("DELETE FROM posts").run();
    await seedPost("research");
    await seedPost("draft", { format: "image", review_note: "Too long" });
    await seedPost("scored");
    await seedPost("review");
    await seedPost("posted");
    const d = (await (await call(`/api/studio?project=${NWT}`)).json()) as { counts: Record<string, number>; sentBack: number };
    expect(d.counts).toMatchObject({ researcher: 1, writer: 1, critic: 1, you: 1, analyst: 1 });
    expect(d.counts.designer).toBe(2);
    expect(d.sentBack).toBe(1);
  });

  it("needs one project", async () => {
    expect((await call("/api/studio")).status).toBe(404);
  });
});

describe("post list", () => {
  it("filters by several stages at once", async () => {
    await env.DB.prepare("DELETE FROM posts").run();
    await seedPost("approved");
    await seedPost("scheduled");
    await seedPost("review");
    const d = (await (await call("/api/posts?stage=approved,scheduled")).json()) as { total: number };
    expect(d.total).toBe(2);
    expect((await call("/api/posts?stage=approved,nope")).status).toBe(400);
  });
});
