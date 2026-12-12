import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { DEFAULT_PIPELINE, step, TEMPLATES } from "@postline/shared";
import { getRun, startRun } from "../src/db/runs";
import { putSetting } from "../src/db/settings";
import type { Complete } from "../src/lib/ai-engine";
import { runPayload } from "../src/lib/pipeline-run";
import { projectBy } from "../src/db/projects";
import { RoutineClient } from "../src/lib/routine-client";
import { NWT, WS, call } from "./helpers";

// "Make and judge": one run, several legs. A fake engine plays Claude in each leg.

const ACCOUNT = "01KBNWTX000000000000000000";
const judge = { ...DEFAULT_PIPELINE, id: "judge", name: "Make and judge", template: "judge", steps: TEMPLATES.find((t) => t.id === "judge")!.steps };
const score = (points: number) => ({
  breakdown: ["hook", "themeFit", "formatFit", "novelty", "pastWinners", "clarity"].map((key) => ({ key, points, reason: "r" })),
  ruleCheck: { passed: true, failures: [] },
});

type Json = Record<string, unknown>;
const json = async <T = Json>(res: Response) => (await res.json()) as T;
const agent = (path: string, method: string, body?: unknown) => call(path, { method, body: body ? JSON.stringify(body) : undefined, actor: "routine" });

async function savePipeline(p: typeof judge) {
  const res = await call(`/api/projects/${NWT}/pipeline`, { method: "PUT", body: JSON.stringify({ pipeline: p }) });
  expect(res.status).toBe(200);
}

async function writeDraft(runId: string, body: string) {
  const res = await agent("/agent/posts", "POST", { projectId: NWT, runId, accountId: ACCOUNT, stage: "draft", format: "text", hook: body.split(".")[0], body });
  return json<{ post: { id: string } }>(res).then((r) => r.post.id);
}

describe("runs in legs", () => {
  beforeEach(async () => {
    await env.DB.batch([env.DB.prepare("DELETE FROM run_events"), env.DB.prepare("DELETE FROM post_events"), env.DB.prepare("DELETE FROM posts"), env.DB.prepare("DELETE FROM runs"), env.DB.prepare("DELETE FROM settings")]);
    await putSetting(env.DB, WS, "ai.engine", "local");
    await savePipeline(judge);
  });

  it("goes Make, Checks in Postline, Judge on the owner's computer, with fresh eyes for the judge", async () => {
    const started = await json<{ run: { id: string; leg: number } }>(await call("/api/runs", { method: "POST", body: JSON.stringify({ kind: "create", projectId: NWT, pipelineId: "judge", count: 2 }) }));
    const id = started.run.id;
    expect(started.run.leg).toBe(1);

    // The runner gets leg 1 without the other legs' plans.
    const claim1 = await json<{ run: { payload: Json } }>(await agent("/agent/runs/claim", "POST"));
    expect(claim1.run.payload).toMatchObject({ runId: id, leg: 1, legCount: 3, legName: "Make" });
    expect(claim1.run.payload.legs).toBeUndefined();
    expect(String(claim1.run.payload.plan)).toContain("Don't score drafts in this session");

    const clean = await writeDraft(id, "Net worth up 4% this month. Here is what moved it.");
    const sloppy = await writeDraft(id, "Let's delve into net worth. It moved 4%.");
    const done1 = await json<{ run: { leg: number; status: string; input_json: string } }>(await agent(`/agent/runs/${id}`, "PATCH", { status: "done", summary: "2 drafted", leg: 1 }));
    // Postline ran its checks and queued the judge leg.
    expect(done1.run).toMatchObject({ leg: 3, status: "requested" });
    const input = JSON.parse(done1.run.input_json) as Json & { legs: { status?: string; summary?: string }[] };
    expect(input.postIds).toEqual([clean, sloppy]);
    expect(Object.keys(input.postChecks as Json)).toEqual([sloppy]);
    expect(input.legs.map((l) => l.status)).toEqual(["done", "done", "running"]);
    expect(input.legs[1]!.summary).toBe("1 of 2 drafts passed Postline's checks");
    const checks = await env.DB.prepare("SELECT checks_json FROM posts WHERE id = ?").bind(sloppy).first<{ checks_json: string }>();
    expect(JSON.parse(checks!.checks_json).slop[0].match.toLowerCase()).toBe("delve");

    // The runner that ran leg 1 checking up late can't fail the judge leg.
    expect((await agent(`/agent/runs/${id}`, "PATCH", { status: "failed", error: "no report" })).status).toBe(409);

    const claim3 = await json<{ run: { payload: Json } }>(await agent("/agent/runs/claim", "POST"));
    expect(claim3.run.payload).toMatchObject({ leg: 3, legName: "Judge", judge: true, postIds: [clean, sloppy] });
    expect(String(claim3.run.payload.plan)).toContain("fresh session");
    // The judge can't add posts, and reads posts without the research notes.
    expect((await agent("/agent/posts", "POST", { projectId: NWT, runId: id, stage: "draft", format: "text", body: "x" })).status).toBe(403);
    await env.DB.prepare("UPDATE posts SET research_json = ? WHERE id = ?").bind(JSON.stringify({ notes: "secret reasoning", sources: [{ title: "s", url: "https://e.com" }] }), clean).run();
    const seen = await json<{ post: { research_json: string } }>(await agent(`/agent/posts/${clean}?view=judge`, "GET"));
    expect(JSON.parse(seen.post.research_json)).toEqual({ sources: [{ title: "s", url: "https://e.com" }] });

    const done = await json<{ run: { status: string; summary: string } }>(await agent(`/agent/runs/${id}`, "PATCH", { status: "done", summary: "Fixed 1, scored 2", leg: 3 }));
    expect(done.run.status).toBe("done");
    expect(done.run.summary).toBe("Make: 2 drafted. Checks in Postline: 1 of 2 drafts passed Postline's checks. Judge: Fixed 1, scored 2.");
  });

  it("adds up what each leg's session used", async () => {
    const { run } = await json<{ run: { id: string } }>(await call("/api/runs", { method: "POST", body: JSON.stringify({ kind: "create", projectId: NWT, pipelineId: "judge" }) }));
    const u = { source: "claude-code", inputTokens: 100, outputTokens: 10, costUsd: 0.5, durationMs: 1000, turns: 3 };
    await agent(`/agent/runs/${run.id}/usage`, "PUT", u);
    await agent(`/agent/runs/${run.id}/usage`, "PUT", u);
    const row = await env.DB.prepare("SELECT usage_json FROM runs WHERE id = ?").bind(run.id).first<{ usage_json: string }>();
    expect(JSON.parse(row!.usage_json)).toMatchObject({ inputTokens: 200, outputTokens: 20, costUsd: 1, durationMs: 2000, turns: 6 });
  });

  it("fails on the leg that failed, and retries just that leg in the same run", async () => {
    const { run } = await json<{ run: { id: string } }>(await call("/api/runs", { method: "POST", body: JSON.stringify({ kind: "create", projectId: NWT, pipelineId: "judge" }) }));
    await agent("/agent/runs/claim", "POST");
    await writeDraft(run.id, "Let's delve into it.");
    await agent(`/agent/runs/${run.id}`, "PATCH", { status: "done", summary: "1 drafted", leg: 1 });
    const failed = await json<{ run: { status: string; error: string } }>(await agent(`/agent/runs/${run.id}`, "PATCH", { status: "failed", error: "search blocked", leg: 3 }));
    expect(failed.run).toMatchObject({ status: "failed", error: "Judge: search blocked" });

    const res = await call(`/api/runs/${run.id}/retry`, { method: "POST", body: JSON.stringify({ leg: 3 }) });
    expect(res.status).toBe(201);
    const again = await json<{ run: { id: string; leg: number; status: string; input_json: string } }>(res);
    expect(again.run).toMatchObject({ id: run.id, leg: 3, status: "requested" });
    // The checks before the judge ran again, so the judge still gets their findings.
    expect(Object.values(JSON.parse(again.run.input_json).postChecks as Json)).toHaveLength(1);
    expect((await call(`/api/runs/${run.id}/retry`, { method: "POST", body: JSON.stringify({ leg: 9 }) })).status).toBe(409);
  });

  it("sends posts that fail the last checks back to draft when no session follows", async () => {
    const steps = [step("draft", "draft"), step("score", "score"), step("rules", "rules", { cfg: { mode: "code" } }), step("slop", "slop", { cfg: { mode: "code" } }), step("review", "review"), step("schedule", "schedule")];
    await savePipeline({ ...judge, steps });
    const { run } = await json<{ run: { id: string } }>(await call("/api/runs", { method: "POST", body: JSON.stringify({ kind: "create", projectId: NWT, pipelineId: "judge" }) }));
    await agent("/agent/runs/claim", "POST");
    const bad = await writeDraft(run.id, "A game-changer for your money.");
    const good = await writeDraft(run.id, "Saved 300 this month.");
    for (const id of [bad, good]) await agent(`/agent/posts/${id}/score`, "POST", score(20));
    const done = await json<{ run: { status: string; summary: string } }>(await agent(`/agent/runs/${run.id}`, "PATCH", { status: "done", summary: "2 drafted", leg: 1 }));
    expect(done.run.status).toBe("done");
    expect(done.run.summary).toContain("1 sent back to draft");
    const rows = (await env.DB.prepare("SELECT id, stage, review_note FROM posts ORDER BY created_at").all<{ id: string; stage: string; review_note: string | null }>()).results;
    expect(rows.find((r) => r.id === bad)).toMatchObject({ stage: "draft", review_note: expect.stringContaining("Failed Postline's checks") });
    expect(rows.find((r) => r.id === good)!.stage).toBe("review");
  });

  it("runs every leg inside the request on the API-key engine", async () => {
    await putSetting(env.DB, WS, "ai.engine", "anthropic");
    const seen: string[] = [];
    let call_ = 0;
    const complete = (async (req: { user: string }) => {
      seen.push(req.user);
      call_++;
      if (call_ === 1)
        return {
          rewrites: [],
          posts: [
            { accountId: ACCOUNT, format: "text", hook: "Let's delve", body: "Let's delve into savings.", thread: [], altText: "", angle: "a", notes: "secret reasoning", noteIds: [], score: score(20) },
            { accountId: ACCOUNT, format: "text", hook: "Saved 300", body: "Saved 300 this month.", thread: [], altText: "", angle: "b", notes: "", noteIds: [], score: score(20) },
          ],
          summary: "Two",
        };
      const ids = (JSON.parse(req.user.slice(req.user.indexOf("<context>") + 9, req.user.indexOf("</context>"))) as { posts: { postId: string; body: string }[] }).posts;
      return { posts: ids.map((p) => ({ postId: p.postId, edited: p.body.includes("delve"), hook: "Savings up", body: p.body.includes("delve") ? "Savings are up 4%." : p.body, altText: "", score: score(20) })), summary: "Judged" };
    }) as unknown as Complete;
    const project = await projectBy(env.DB, WS, NWT);
    const payload = await runPayload(env.DB, WS, project, { pipelineId: "judge", count: 2 });
    const run = await startRun(env, { workspaceId: WS, projectId: NWT, kind: "create", requestedBy: "me", payload }, undefined, complete);
    expect(run.status).toBe("done");
    expect(run.summary).toContain("Judge: 2 judged, 1 edited, 2 sent to review");
    // The judge saw only the posts and what the checks found, not the maker's notes.
    expect(seen[1]).toContain("Reads as AI-written");
    expect(seen[1]).not.toContain("secret reasoning");
    const bodies = (await env.DB.prepare("SELECT body, stage FROM posts ORDER BY body").all<{ body: string; stage: string }>()).results;
    expect(bodies).toEqual([
      { body: "Saved 300 this month.", stage: "review" },
      { body: "Savings are up 4%.", stage: "review" },
    ]);
  });

  it("fires the routine again for the judge, and says so when routines' hourly limit is used", async () => {
    await putSetting(env.DB, WS, "ai.engine", "routines");
    const cfg = { ...env, ROUTINE_CREATE_ID: "trig_1", ROUTINE_CREATE_TOKEN: "sk-ant-oat01-x" };
    const fires: Json[] = [];
    const f = (async (_url: string, init: RequestInit) => {
      fires.push(JSON.parse(JSON.parse(init.body as string).text));
      return new Response(JSON.stringify({ claude_code_session_id: "s", claude_code_session_url: `https://claude.ai/code/s${fires.length}` }), { status: 200 });
    }) as unknown as typeof fetch;
    const client = new RoutineClient(cfg, f);
    const project = await projectBy(env.DB, WS, NWT);
    const payload = await runPayload(env.DB, WS, project, { pipelineId: "judge" });
    const run = await startRun(cfg, { workspaceId: WS, projectId: NWT, kind: "create", requestedBy: "me", payload }, client);
    expect(fires[0]).toMatchObject({ leg: 1, engine: "routines" });
    expect(fires[0]!.legs).toBeUndefined();

    // The hour's other 29 fires were used elsewhere: the judge leg can't start, and the run says why.
    const now = Date.now();
    await putSetting(env.DB, WS, "routines.fires", JSON.stringify(Array.from({ length: 30 }, (_, i) => new Date(now - i * 1000).toISOString())));
    const { reportLeg } = await import("../src/lib/run-legs");
    const after = await reportLeg(cfg, WS, (await getRun(env.DB, WS, run.id))!, { status: "done", summary: "drafted", leg: 1 }, { client });
    expect(after.status).toBe("failed");
    expect(after.error).toContain("Judge: Routines allow 30 starts an hour");
    expect(fires).toHaveLength(1);
  });
});
