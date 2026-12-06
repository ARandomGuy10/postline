import { describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { transition } from "../src/db/posts";
import { ApiError } from "../src/lib/errors";
import { seedPost, WS } from "./helpers";

const events = (postId: string) =>
  env.DB.prepare("SELECT from_stage, to_stage, actor, note FROM post_events WHERE post_id = ? ORDER BY at, id").bind(postId).all();

async function expectApiError(p: Promise<unknown>, status: number, code: string) {
  const err = await p.then(
    () => null,
    (e: unknown) => e,
  );
  expect(err).toBeInstanceOf(ApiError);
  expect(err).toMatchObject({ status, code });
}

describe("transition()", () => {
  it("moves the stage, bumps version and writes one audit event", async () => {
    const id = await seedPost("review");
    const post = await transition(env.DB, { workspaceId: WS, postId: id, to: "approved", actor: "me", version: 1 });
    expect(post).toMatchObject({ stage: "approved", version: 2 });
    const row = await env.DB.prepare("SELECT stage, version FROM posts WHERE id = ?").bind(id).first();
    expect(row).toEqual({ stage: "approved", version: 2 });
    expect((await events(id)).results).toEqual([{ from_stage: "review", to_stage: "approved", actor: "me", note: null }]);
  });

  it("refuses a stale version with 409 and writes nothing", async () => {
    const id = await seedPost("review");
    await expectApiError(transition(env.DB, { workspaceId: WS, postId: id, to: "approved", actor: "me", version: 7 }), 409, "version_conflict");
    expect((await events(id)).results).toEqual([]);
  });

  it("refuses a routine approving with 403", async () => {
    const id = await seedPost("review");
    await expectApiError(transition(env.DB, { workspaceId: WS, postId: id, to: "approved", actor: "routine" }), 403, "forbidden");
    const row = await env.DB.prepare("SELECT stage FROM posts WHERE id = ?").bind(id).first();
    expect(row).toEqual({ stage: "review" });
  });

  it("stores the send-back note on the post and the event", async () => {
    const id = await seedPost("review");
    await expectApiError(transition(env.DB, { workspaceId: WS, postId: id, to: "draft", actor: "me", version: 1 }), 400, "note_required");
    const post = await transition(env.DB, { workspaceId: WS, postId: id, to: "draft", actor: "me", version: 1, note: "Shorter hook" });
    expect(post.review_note).toBe("Shorter hook");
    expect((await events(id)).results).toEqual([{ from_stage: "review", to_stage: "draft", actor: "me", note: "Shorter hook" }]);
  });

  it("writes no event when a concurrent writer wins", async () => {
    const id = await seedPost("review");
    // Simulate another writer bumping the row between our read and our write.
    const [a, b] = await Promise.allSettled([
      transition(env.DB, { workspaceId: WS, postId: id, to: "approved", actor: "me", version: 1 }),
      transition(env.DB, { workspaceId: WS, postId: id, to: "archived", actor: "me", version: 1 }),
    ]);
    const ok = [a, b].filter((r) => r.status === "fulfilled");
    expect(ok).toHaveLength(1);
    expect((await events(id)).results).toHaveLength(1);
  });

  it("sets scheduler fields when the system schedules", async () => {
    const id = await seedPost("approved");
    await transition(env.DB, { workspaceId: WS, postId: id, to: "scheduled", actor: "system", set: { scheduler_post_id: "buf_1" } });
    const row = await env.DB.prepare("SELECT stage, scheduler_post_id FROM posts WHERE id = ?").bind(id).first();
    expect(row).toEqual({ stage: "scheduled", scheduler_post_id: "buf_1" });
  });
});
