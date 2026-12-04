import { describe, expect, it } from "vitest";
import { call, seedPost } from "./helpers";

describe("/api", () => {
  it("requires a signed-in actor", async () => {
    const res = await call("/api/projects", { actor: null });
    expect(res.status).toBe(401);
    expect(await res.json()).toMatchObject({ error: { code: "unauthenticated" } });
  });

  it("is closed to routines", async () => {
    const res = await call("/api/projects", { actor: "routine" });
    expect(res.status).toBe(403);
  });

  it("lists the seeded projects with parsed rules", async () => {
    const res = await call("/api/projects");
    const body = (await res.json()) as { projects: { slug: string; rules: { persona: { name: string } } }[] };
    expect(body.projects.map((p) => p.slug)).toEqual(["nwt", "wll"]);
    expect(body.projects[0]!.rules.persona.name).toBe("Emma");
  });

  it("filters and pages posts", async () => {
    await seedPost("review", { hook: "Net worth by age" });
    await seedPost("review", { hook: "Three currencies, one number" });
    await seedPost("draft", { hook: "Draft only" });
    const res = await call("/api/posts?project=nwt&stage=review&pageSize=10&q=currencies");
    const body = (await res.json()) as { posts: { hook: string }[]; total: number };
    expect(body.total).toBe(1);
    expect(body.posts[0]!.hook).toBe("Three currencies, one number");
  });

  it("rejects page sizes other than 10, 25, 50", async () => {
    expect((await call("/api/posts?pageSize=13")).status).toBe(400);
  });

  it("approves through the transition route and returns the audit trail", async () => {
    const id = await seedPost("review");
    const res = await call(`/api/posts/${id}/transition`, { method: "POST", body: JSON.stringify({ to: "approved", version: 1 }) });
    expect(res.status).toBe(200);
    const detail = (await (await call(`/api/posts/${id}`)).json()) as { post: { stage: string }; events: { to_stage: string }[] };
    expect(detail.post.stage).toBe("approved");
    expect(detail.events.map((e) => e.to_stage)).toEqual(["approved"]);
  });

  it("does not let the browser schedule a post", async () => {
    const id = await seedPost("approved");
    const res = await call(`/api/posts/${id}/transition`, { method: "POST", body: JSON.stringify({ to: "scheduled", version: 1 }) });
    expect(res.status).toBe(403);
  });
});
