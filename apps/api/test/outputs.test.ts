import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { ulid } from "@postline/shared";
import { createPost, sendablePosts, transition } from "../src/db/posts";
import { NWT, WS, call, seedPost } from "./helpers";

// Recipe outputs: a recipe can make scripts, clip picks or reels as well as posts. They are
// reviewed like posts but never reach the scheduler.
const ACCOUNT = "01KBNWTX000000000000000000";
const json = (b: unknown) => JSON.stringify(b);

async function runWith(input: Record<string, unknown>): Promise<string> {
  const id = ulid();
  await env.DB.prepare("INSERT INTO runs (id, workspace_id, project_id, kind, status, requested_by, input_json, started_at) VALUES (?, ?, ?, 'create', 'running', 'me', ?, ?)")
    .bind(id, WS, NWT, json(input), new Date().toISOString())
    .run();
  return id;
}

describe("recipe outputs", () => {
  beforeEach(async () => {
    await env.DB.prepare("UPDATE social_accounts SET scheduler_channel_id = 'chan-x' WHERE id = ?").bind(ACCOUNT).run();
    await env.DB.prepare("UPDATE posts SET stage = 'archived' WHERE stage = 'approved'").run();
  });

  it("gives a run's posts its recipe's output, and post when the run has none", async () => {
    const scripts = await runWith({ pipelineId: "scripts", makes: "script" });
    const old = await runWith({ pipelineId: "main" });
    const base = { workspaceId: WS, projectId: NWT, stage: "draft" as const, format: "video", hook: "Hook", body: "Line one" };
    expect((await createPost(env.DB, { ...base, runId: scripts }, "routine")).output).toBe("script");
    expect((await createPost(env.DB, { ...base, runId: old }, "routine")).output).toBe("post");
    expect((await createPost(env.DB, base, "me")).output).toBe("post");
  });

  it("never hands an approved script to the scheduler", async () => {
    const script = await seedPost("approved", { format: "text", account_id: ACCOUNT, output: "script" });
    const post = await seedPost("approved", { format: "text", account_id: ACCOUNT });
    const ids = (await sendablePosts(env.DB, WS)).map((p) => p.id);
    expect(ids).toContain(post);
    expect(ids).not.toContain(script);
    await expect(transition(env.DB, { workspaceId: WS, postId: script, to: "scheduled", actor: "system" })).rejects.toMatchObject({ status: 409 });
  });

  it("creates a script by hand and lists by output", async () => {
    const res = await call("/api/posts", { method: "POST", body: json({ projectId: "nwt", accountId: ACCOUNT, format: "video", output: "script", body: "Open on the spreadsheet.\nSay the number." }) });
    expect(res.status).toBe(201);
    const { post } = (await res.json()) as { post: { id: string; output: string } };
    expect(post.output).toBe("script");
    const list = (await (await call("/api/posts?project=nwt&output=script&pageSize=50")).json()) as { posts: { id: string; output: string }[] };
    expect(list.posts.every((p) => p.output === "script")).toBe(true);
    expect(list.posts.map((p) => p.id)).toContain(post.id);
    // A script has no file of its own, so it never shows "Needs media".
    const detail = (await (await call(`/api/posts/${post.id}`)).json()) as { needsMedia: boolean };
    expect(detail.needsMedia).toBe(false);
  });

  it("starts a recipe from the scripts template, or empty with what it makes", async () => {
    const res = await call(`/api/projects/nwt/pipelines`, { method: "POST", body: json({ name: "Scripts", template: "scripts" }) });
    expect(res.status).toBe(201);
    const { pipeline } = (await res.json()) as { pipeline: { makes: string; steps: { type: string }[] } };
    expect(pipeline.makes).toBe("script");
    expect(pipeline.steps.map((s) => s.type)).not.toContain("schedule");
    const empty = (await (await call(`/api/projects/nwt/pipelines`, { method: "POST", body: json({ name: "Reel plan", template: "empty", makes: "reel" }) })).json()) as { pipeline: { makes: string; steps: { type: string }[] } };
    expect(empty.pipeline).toMatchObject({ makes: "reel", steps: [{ type: "review" }] });
    const copyAsPosts = (await (await call(`/api/projects/nwt/pipelines`, { method: "POST", body: json({ name: "Scripts as posts", template: "scripts", makes: "post" }) })).json()) as { pipeline: { makes: string; steps: { type: string }[] } };
    expect(copyAsPosts.pipeline.makes).toBe("post");
    expect(copyAsPosts.pipeline.steps.at(-1)!.type).toBe("schedule");
  });
});
