import { describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { call, NWT, seedPost } from "./helpers";

const json = (b: unknown) => JSON.stringify(b);
const asRoutine = (path: string, init: RequestInit = {}) => call(path, { ...init, actor: "routine" });
const breakdown = (p: number[]) =>
  ["hook", "themeFit", "formatFit", "novelty", "pastWinners", "clarity"].map((key, i) => ({ key, points: p[i], reason: "r" }));

describe("/agent", () => {
  it("is closed to the browser", async () => {
    expect((await call("/agent/projects")).status).toBe(403);
  });

  it("returns project context with rules", async () => {
    await seedPost("draft", { review_note: "Shorter hook" });
    const body = (await (await asRoutine("/agent/context?project=nwt")).json()) as {
      project: { rules: { persona: { name: string } } };
      accounts: unknown[];
      sentBack: { review_note: string }[];
    };
    expect(body.project.rules.persona.name).toBe("Emma");
    expect(body.accounts).toHaveLength(1);
    expect(body.sentBack[0]!.review_note).toBe("Shorter hook");
  });

  it("creates a draft, strips HTML, and records the event", async () => {
    const res = await asRoutine("/agent/posts", {
      method: "POST",
      body: json({ projectId: "nwt", stage: "draft", format: "image", hook: "<b>One number</b>", body: "Body<script>x</script>" }),
    });
    expect(res.status).toBe(201);
    const { post } = (await res.json()) as { post: { id: string; hook: string; body: string; stage: string } };
    expect(post).toMatchObject({ hook: "One number", body: "Bodyx", stage: "draft", project_id: NWT });
    const ev = await env.DB.prepare("SELECT from_stage, to_stage, actor FROM post_events WHERE post_id = ?").bind(post.id).first();
    expect(ev).toEqual({ from_stage: null, to_stage: "draft", actor: "routine" });
  });

  it("records which pipeline drafted the post, from its run", async () => {
    await env.DB.prepare("INSERT INTO runs (id, workspace_id, project_id, kind, status, requested_by, input_json, started_at) VALUES ('RUNPIPE1', 'default', ?, 'create', 'running', 'me', '{\"pipelineId\":\"reels\"}', '2026-12-11T00:00:00.000Z')").bind(NWT).run();
    const res = await asRoutine("/agent/posts", { method: "POST", body: json({ projectId: "nwt", runId: "RUNPIPE1", stage: "draft", format: "text", hook: "h", body: "b" }) });
    const { post } = await res.json<{ post: { id: string; pipeline_id: string | null } }>();
    expect(post.pipeline_id).toBe("reels");
    const plain = await (await asRoutine("/agent/posts", { method: "POST", body: json({ projectId: "nwt", stage: "draft", format: "text" }) })).json<{ post: { pipeline_id: string | null } }>();
    expect(plain.post.pipeline_id).toBeNull();
  });

  it("cannot create a post straight into review", async () => {
    const res = await asRoutine("/agent/posts", { method: "POST", body: json({ projectId: "nwt", stage: "review", format: "text" }) });
    expect(res.status).toBe(400);
  });

  it("scores a draft and auto-promotes it when it passes the threshold", async () => {
    const id = await seedPost("draft");
    const res = await asRoutine(`/agent/posts/${id}/score`, {
      method: "POST",
      body: json({ breakdown: breakdown([22, 18, 12, 11, 9, 7]), ruleCheck: { passed: true } }),
    });
    const body = (await res.json()) as { post: { stage: string; score: number }; promoted: boolean };
    expect(body).toMatchObject({ promoted: true, post: { stage: "review", score: 79 } });
    const { results } = await env.DB.prepare("SELECT to_stage, actor FROM post_events WHERE post_id = ? ORDER BY at, id").bind(id).all();
    expect(results).toEqual([
      { to_stage: "scored", actor: "routine" },
      { to_stage: "review", actor: "system" },
    ]);
  });

  it("keeps a failing post in scored with the total capped", async () => {
    const id = await seedPost("draft");
    const res = await asRoutine(`/agent/posts/${id}/score`, {
      method: "POST",
      body: json({ breakdown: breakdown([25, 20, 15, 15, 15, 10]), ruleCheck: { passed: false, failures: ["guaranteed returns"] } }),
    });
    expect(await res.json()).toMatchObject({ promoted: false, post: { stage: "scored", score: 49 } });
  });

  it("can never approve, even by asking", async () => {
    const id = await seedPost("review");
    const res = await asRoutine(`/agent/posts/${id}`, { method: "PATCH", body: json({ version: 1, hook: "x" }) });
    expect(res.status).toBe(403);
    expect((await call(`/api/posts/${id}/transition`, { method: "POST", actor: "routine", body: json({ to: "approved", version: 1 }) })).status).toBe(403);
  });

  it("moves research to draft with an edit", async () => {
    const id = await seedPost("research");
    const res = await asRoutine(`/agent/posts/${id}`, { method: "PATCH", body: json({ version: 1, stage: "draft", hook: "New hook" }) });
    expect(await res.json()).toMatchObject({ post: { stage: "draft", hook: "New hook", version: 3 } });
  });

  it("opens and closes a scheduled run", async () => {
    const created = (await (await asRoutine("/agent/runs", { method: "POST", body: json({ kind: "create", projectId: "nwt" }) })).json()) as {
      run: { id: string; status: string };
    };
    expect(created.run.status).toBe("running");
    const done = await asRoutine(`/agent/runs/${created.run.id}`, { method: "PATCH", body: json({ status: "done", summary: "6 drafts" }) });
    expect(await done.json()).toMatchObject({ run: { status: "done", summary: "6 drafts" } });
    expect((await asRoutine(`/agent/runs/${created.run.id}`, { method: "PATCH", body: json({ status: "failed" }) })).status).toBe(409);
  });
});
