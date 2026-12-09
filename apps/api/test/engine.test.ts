import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { startRun } from "../src/db/runs";
import { putSetting } from "../src/db/settings";
import type { Complete } from "../src/lib/ai-engine";
import { NWT, WS, call } from "./helpers";

const ACCOUNT = "01KBNWTX000000000000000000";
const score = (points: number, passed = true) => ({
  breakdown: [
    { key: "hook", points, reason: "r" },
    { key: "themeFit", points, reason: "r" },
    { key: "formatFit", points, reason: "r" },
    { key: "novelty", points, reason: "r" },
    { key: "pastWinners", points, reason: "r" },
    { key: "clarity", points, reason: "r" },
  ],
  ruleCheck: { passed, failures: passed ? [] : ["too long"] },
});

function fakeComplete(answer: unknown) {
  const seen: { system: string; user: string }[] = [];
  const complete = (async (req: { system: string; user: string }) => {
    seen.push(req);
    return answer;
  }) as unknown as Complete;
  return { complete, seen };
}

describe("drafting with the Anthropic API engine", () => {
  beforeEach(async () => {
    await env.DB.batch([env.DB.prepare("DELETE FROM post_events"), env.DB.prepare("DELETE FROM posts"), env.DB.prepare("DELETE FROM runs"), env.DB.prepare("DELETE FROM settings")]);
    await putSetting(env.DB, WS, "ai.engine", "anthropic");
  });

  it("writes drafts, scores them, sends passing ones to review and closes the run", async () => {
    const { complete, seen } = fakeComplete({
      rewrites: [],
      posts: [
        { accountId: ACCOUNT, format: "image", hook: "<b>Hook</b> one", body: "Body one", thread: [], altText: "A chart", angle: "a", notes: "n", score: score(15) },
        { accountId: "made-up", format: "text", hook: "Hook two", body: "Body two", thread: [], altText: "", angle: "b", notes: "", score: score(15, false) },
      ],
      summary: "Two posts",
    });
    const run = await startRun(env, { workspaceId: WS, projectId: NWT, kind: "create", requestedBy: "me", payload: { count: 6 } }, undefined, complete);
    expect(run.status).toBe("done");
    expect(run.summary).toContain("2 drafted, 1 sent to review");
    expect(seen[0]!.user).toContain("<context>");
    const { results } = await env.DB.prepare("SELECT stage, hook, account_id, score, run_id FROM posts ORDER BY hook").all<{ stage: string; hook: string; account_id: string; score: number; run_id: string }>();
    expect(results).toEqual([
      { stage: "review", hook: "Hook one", account_id: ACCOUNT, score: 85, run_id: run.id },
      { stage: "scored", hook: "Hook two", account_id: ACCOUNT, score: 49, run_id: run.id },
    ]);
    const body = (await (await call(`/api/runs/${run.id}`)).json()) as { posts: { hook: string; score: number }[] };
    expect(body.posts.map((p) => [p.hook, p.score]).sort()).toEqual([["Hook one", 85], ["Hook two", 49]]);
  });

  it("never writes more posts than asked for", async () => {
    const post = { accountId: ACCOUNT, format: "text", hook: "H", body: "B", thread: [], altText: "", angle: "", notes: "", score: score(1) };
    const { complete } = fakeComplete({ rewrites: [], posts: [post, post, post], summary: "" });
    await startRun(env, { workspaceId: WS, projectId: NWT, kind: "create", requestedBy: "me", payload: { count: 2 } }, undefined, complete);
    expect((await env.DB.prepare("SELECT COUNT(*) AS n FROM posts").first<{ n: number }>())!.n).toBe(2);
  });

  it("marks the run failed when Claude fails, and says why", async () => {
    const complete = (async () => {
      throw new Error("boom");
    }) as unknown as Complete;
    await expect(startRun(env, { workspaceId: WS, projectId: NWT, kind: "create", requestedBy: "me", payload: {} }, undefined, complete)).rejects.toThrow("boom");
    const row = await env.DB.prepare("SELECT status, error FROM runs").first<{ status: string; error: string }>();
    expect(row).toEqual({ status: "failed", error: "boom" });
  });

  it("asks for a key when none is saved", async () => {
    const res = await call("/api/runs", { method: "POST", body: JSON.stringify({ kind: "create", projectId: NWT }) });
    expect(res.status).toBe(503);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe("ai_not_configured");
  });

  it("refuses weekly learnings without routines", async () => {
    await expect(startRun(env, { workspaceId: WS, projectId: NWT, kind: "weekly", requestedBy: "me", payload: {} })).rejects.toMatchObject({ status: 400 });
    expect((await env.DB.prepare("SELECT COUNT(*) AS n FROM runs").first<{ n: number }>())!.n).toBe(0);
  });
});

describe("runs for Claude Code on the owner's computer", () => {
  beforeEach(async () => {
    await env.DB.batch([env.DB.prepare("DELETE FROM post_events"), env.DB.prepare("DELETE FROM posts"), env.DB.prepare("DELETE FROM runs"), env.DB.prepare("DELETE FROM settings")]);
    await putSetting(env.DB, WS, "ai.engine", "local");
  });

  it("queues the run without firing anything, then the runner claims it once", async () => {
    const res = await call("/api/runs", { method: "POST", body: JSON.stringify({ kind: "create", projectId: NWT, count: 3 }) });
    expect(res.status).toBe(201);
    const { run } = (await res.json()) as { run: { id: string; status: string; session_url: string | null } };
    expect(run).toMatchObject({ status: "requested", session_url: null });

    const claim = await call("/agent/runs/claim", { method: "POST", actor: "routine" });
    const body = (await claim.json()) as { run: { id: string; kind: string; projectId: string; payload: Record<string, unknown> } };
    expect(body.run).toMatchObject({ id: run.id, kind: "create", projectId: NWT, payload: { count: 3, runId: run.id, engine: "local" } });
    expect(await env.DB.prepare("SELECT status FROM runs WHERE id = ?").bind(run.id).first("status")).toBe("running");

    const again = (await (await call("/agent/runs/claim", { method: "POST", actor: "routine" })).json()) as { run: unknown };
    expect(again.run).toBeNull();
    const cfg = (await (await call("/api/settings")).json()) as { ai: { localSeen: string | null } };
    expect(cfg.ai.localSeen).toBeTruthy();
  });

  it("stores what the runner found on the computer, for the tool picker", async () => {
    const inventory = {
      at: new Date().toISOString(),
      connectors: [{ name: "claude.ai Notion", ok: true }, { name: "exa", ok: false }],
      skills: [{ name: "marketing:draft-content", desc: "Drafts <b>posts</b>" }],
    };
    const json = { "Content-Type": "application/json" };
    const put = await call("/agent/runner/inventory", { method: "PUT", actor: "routine", headers: json, body: JSON.stringify(inventory) });
    expect(put.status).toBe(200);
    const cfg = (await (await call("/api/settings")).json()) as { ai: { inventory: typeof inventory } };
    expect(cfg.ai.inventory.connectors.map((c) => c.name)).toEqual(["claude.ai Notion", "exa"]);
    expect(cfg.ai.inventory.skills[0]!.desc).toBe("Drafts posts");
    // Names that could carry markup or prompt text are refused, and the browser can't write it.
    const bad = { ...inventory, connectors: [{ name: "<img src=x>", ok: true }] };
    expect((await call("/agent/runner/inventory", { method: "PUT", actor: "routine", headers: json, body: JSON.stringify(bad) })).status).toBe(400);
    expect((await call("/agent/runner/inventory", { method: "PUT", headers: json, body: JSON.stringify(inventory) })).status).toBe(403);
  });

  it("never hands a routine-fired run to the runner, and is closed to the browser", async () => {
    await env.DB.prepare("INSERT INTO runs (id, workspace_id, project_id, kind, status, requested_by, input_json, started_at) VALUES ('r1', 'default', ?, 'create', 'requested', 'me', '{}', ?)")
      .bind(NWT, new Date().toISOString())
      .run();
    const body = (await (await call("/agent/runs/claim", { method: "POST", actor: "routine" })).json()) as { run: unknown };
    expect(body.run).toBeNull();
    expect((await call("/agent/runs/claim", { method: "POST" })).status).toBe(403);
  });
});
