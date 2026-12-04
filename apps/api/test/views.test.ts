import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { call, NWT, seedPost } from "./helpers";

const ACC = "01KBNWTX000000000000000000";

describe("today", () => {
  beforeEach(async () => {
    await env.DB.prepare("DELETE FROM post_events").run();
    await env.DB.prepare("DELETE FROM posts").run();
  });

  it("counts covered days per channel from the project's cadence", async () => {
    // NWT posts 2 a day: 4 scheduled = 2 days, 2 approved = 1 more day, 2 in review = 1 more.
    for (let i = 0; i < 4; i++) await seedPost("scheduled", { account_id: ACC });
    for (let i = 0; i < 2; i++) await seedPost("approved", { account_id: ACC });
    for (let i = 0; i < 2; i++) await seedPost("review", { account_id: ACC });
    const res = await call("/api/today?project=nwt");
    expect(res.status).toBe(200);
    const d = (await res.json()) as { reviewCount: number; channels: { queuedDays: number; approvedDays: number }[]; coveredUntil: string; ifApproved: string; needs: { kind: string }[] };
    expect(d.reviewCount).toBe(2);
    expect(d.channels[0]).toMatchObject({ queuedDays: 2, approvedDays: 1 });
    expect(Date.parse(d.ifApproved) - Date.parse(d.coveredUntil)).toBeCloseTo(86_400_000, -4);
    // The seeded account has no scheduler channel yet, and has approved posts waiting.
    expect(d.needs.map((n) => n.kind)).toContain("unconnected");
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
