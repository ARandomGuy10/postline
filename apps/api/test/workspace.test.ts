import { describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { ulid } from "@postline/shared";
import { transition } from "../src/db/posts";
import { getSetting, publicSettings, putSetting } from "../src/db/settings";
import { call, seedPost, WS } from "./helpers";

// Rows from another workspace must be invisible, even with a known id.
async function seedOtherWorkspace() {
  const projectId = ulid();
  const now = new Date().toISOString();
  await env.DB.batch([
    env.DB.prepare("INSERT INTO workspaces (id, name, created_at) VALUES ('other', 'Other', ?)").bind(now),
    env.DB.prepare("INSERT INTO projects (id, workspace_id, name, slug, rules_json, created_at) VALUES (?, 'other', 'Theirs', 'theirs', '{}', ?)").bind(projectId, now),
  ]);
  const postId = await seedPost("review", { project_id: projectId, workspace_id: "other" });
  return { projectId, postId };
}

describe("workspace isolation", () => {
  it("hides another workspace's projects and posts", async () => {
    const { projectId, postId } = await seedOtherWorkspace();
    const projects = (await (await call("/api/projects")).json()) as { projects: { slug: string }[] };
    expect(projects.projects.map((p) => p.slug)).not.toContain("theirs");
    expect((await call(`/api/posts/${postId}`)).status).toBe(404);
    expect((await call(`/api/posts?project=${projectId}`)).status).toBe(200);
    const list = (await (await call(`/api/posts?project=${projectId}`)).json()) as { total: number };
    expect(list.total).toBe(0);
    await expect(transition(env.DB, { workspaceId: WS, postId, to: "approved", actor: "me", version: 1 })).rejects.toMatchObject({ status: 404 });
    expect((await call(`/agent/posts/${postId}`, { actor: "routine" })).status).toBe(404);
  });

  it("stores settings per workspace and keeps secrets out of the public list", async () => {
    await putSetting(env.DB, WS, "scheduler", "buffer");
    await putSetting(env.DB, WS, "ai.apiKey", "enc:abc", true);
    await putSetting(env.DB, WS, "scheduler", "postiz");
    expect(await getSetting(env.DB, WS, "scheduler")).toBe("postiz");
    expect(await getSetting(env.DB, "other", "scheduler")).toBeNull();
    expect(await publicSettings(env.DB, WS)).toEqual({ scheduler: "postiz" });
  });
});
