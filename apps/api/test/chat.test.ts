import { describe, expect, it } from "vitest";
import { env, exports } from "cloudflare:workers";
import { call, seedPost } from "./helpers";
import { chatRunnerState } from "../src/routes/chat";
import { ruleChanges } from "../src/lib/chat-actions";

const json = (b: unknown) => JSON.stringify(b);
const asRunner = (path: string, init: RequestInit = {}) => call(path, { ...init, actor: "routine" });
const asToken = (token: string, path: string, init: RequestInit = {}) => {
  const headers = new Headers(init.headers);
  headers.set("authorization", `Bearer ${token}`);
  if (init.body) headers.set("content-type", "application/json");
  return exports.default.fetch(new Request(`https://postline.test${path}`, { ...init, headers }));
};
let rpcId = 1;
async function tool(token: string, name: string, args: Record<string, unknown>) {
  const res = await asToken(token, "/mcp", { method: "POST", body: json({ jsonrpc: "2.0", id: rpcId++, method: "tools/call", params: { name, arguments: args } }) });
  return { status: res.status, body: (await res.json().catch(() => null)) as { result?: { isError: boolean; content: { text: string }[] } } };
}

interface Job { id: string; text: string; status: string; reply: string | null; next: string[]; activity: string | null; error: string | null; actions: { id: string; kind: string; canUndo: boolean; undone: boolean; before: Record<string, unknown>; after: Record<string, unknown> }[] }
const chat = async () => (await (await call("/api/chat")).json()) as { jobs: Job[]; runner: { state: string } };

async function ask(text: string) {
  const res = await call("/api/chat", { method: "POST", body: json({ text, project: "nwt", screen: "home" }) });
  expect(res.status).toBe(201);
  return ((await res.json()) as { job: Job }).job;
}
async function claim() {
  return (await (await asRunner("/agent/chat/claim", { method: "POST" })).json()) as { job: { id: string; text: string; project: { slug: string } | null; history: unknown[] } | null; token?: string };
}

describe("Claude chat", () => {
  it("says the runner is offline until one that does chat asks", async () => {
    expect(chatRunnerState(null, null, Date.now())).toBe("offline");
    expect(chatRunnerState(null, new Date().toISOString(), Date.now())).toBe("update");
    expect(chatRunnerState(new Date().toISOString(), null, Date.now())).toBe("online");
    expect((await chat()).runner.state).toBe("offline");
  });

  it("runs a request on the runner with its own token, records changes, and undoes them", async () => {
    const postId = await seedPost("review", { hook: "Old hook", body: "Old body with emoji 💸" });
    await env.DB.prepare("INSERT INTO settings (workspace_id, key, value, secret, updated_at) VALUES ('default', 'ai.engine', 'local', 0, ?)").bind(new Date().toISOString()).run();
    const job = await ask("Make the review post shorter, and never use emoji");
    expect(job.status).toBe("queued");

    const claimed = await claim();
    expect(claimed.job).toMatchObject({ id: job.id, text: job.text, project: { slug: "nwt" } });
    expect(claimed.token).toMatch(/^plk_/);
    expect((await chat()).runner.state).toBe("online");
    // Only one request at a time.
    await ask("Another thing");
    expect((await claim()).job).toBeNull();

    const token = claimed.token!;
    // The chat token is hidden from Settings > Agents and can't start chats.
    const { tokens } = (await (await call("/api/agent-tokens")).json()) as { tokens: { name: string }[] };
    expect(tokens.some((t) => t.name === "Claude chat")).toBe(false);
    expect((await asToken(token, "/api/chat")).status).toBe(403);

    // What Claude does through MCP lands as actions.
    const post = (await (await asToken(token, `/api/posts/${postId}`)).json()) as { post: { version: number } };
    const edit = await tool(token, "edit_post", { postId, version: post.post.version, body: "Shorter body" });
    expect(edit.body.result!.isError).toBe(false);
    const rule = await tool(token, "update_project", { project: "nwt", rules: { banned: ["emoji"] } });
    expect(rule.body.result!.isError).toBe(false);
    const run = await tool(token, "start_run", { kind: "create", project: "nwt", count: 1 });
    expect(run.body.result!.isError).toBe(false);
    // An approve is still refused.
    const now = (await (await asToken(token, `/api/posts/${postId}`)).json()) as { post: { version: number } };
    const approve = await asToken(token, `/api/posts/${postId}/transition`, { method: "POST", body: json({ to: "approved", version: now.post.version }) });
    expect(approve.status).toBe(403);

    expect((await asRunner(`/agent/chat/${job.id}`, { method: "PATCH", body: json({ activity: "Editing a post" }) })).status).toBe(200);
    const done = await asRunner(`/agent/chat/${job.id}`, { method: "PATCH", body: json({ status: "done", reply: "Done <b>two</b> things.", next: ["Fill Sunday too"] }) });
    expect(((await done.json()) as { status: string }).status).toBe("done");

    const listed = (await chat()).jobs.find((j) => j.id === job.id)!;
    expect(listed).toMatchObject({ status: "done", reply: "Done two things.", next: ["Fill Sunday too"], activity: null });
    expect(listed.actions.map((a) => a.kind)).toEqual(["edit", "rule", "run"]);
    const [editA, ruleA, runA] = listed.actions;
    expect(editA!.before.body).toBe("Old body with emoji 💸");
    expect(ruleA!.after.changes).toEqual([{ key: "banned", text: "emoji" }]);
    expect(runA!.canUndo).toBe(false);

    // The token died with the request.
    expect((await tool(token, "get_today", {})).status).toBe(401);

    // Undo puts things back.
    expect((await call(`/api/chat/actions/${editA!.id}/undo`, { method: "POST" })).status).toBe(204);
    const back = await env.DB.prepare("SELECT body FROM posts WHERE id = ?").bind(postId).first<{ body: string }>();
    expect(back!.body).toBe("Old body with emoji 💸");
    expect((await call(`/api/chat/actions/${ruleA!.id}/undo`, { method: "POST" })).status).toBe(204);
    const rules = await env.DB.prepare("SELECT rules_json FROM projects WHERE slug = 'nwt'").first<{ rules_json: string }>();
    expect(JSON.parse(rules!.rules_json).banned).toEqual([]);
    expect((await call(`/api/chat/actions/${editA!.id}/undo`, { method: "POST" })).status).toBe(409);
    expect((await chat()).jobs.find((j) => j.id === job.id)!.actions[0]!.undone).toBe(true);
  });

  it("refuses an undo when the thing changed since", async () => {
    const postId = await seedPost("review", { hook: "H", body: "One" });
    await call("/api/chat", { method: "DELETE" });
    // Finish anything still waiting from earlier tests.
    for (const j of (await chat()).jobs) await call(`/api/chat/${j.id}/stop`, { method: "POST" });
    const job = await ask("Edit it");
    const c = await claim();
    expect(c.job!.id).toBe(job.id);
    await tool(c.token!, "edit_post", { postId, version: 1, body: "Two" });
    await call(`/api/posts/${postId}`, { method: "PATCH", body: json({ version: 2, body: "Three" }) });
    await asRunner(`/agent/chat/${job.id}`, { method: "PATCH", body: json({ status: "done", reply: "Edited" }) });
    const a = (await chat()).jobs.find((j) => j.id === job.id)!.actions[0]!;
    expect((await call(`/api/chat/actions/${a.id}/undo`, { method: "POST" })).status).toBe(409);
  });

  it("stops a request, and the runner hears it", async () => {
    const job = await ask("Long thing");
    const c = await claim();
    expect(c.job!.id).toBe(job.id);
    expect((await call(`/api/chat/${job.id}/stop`, { method: "POST" })).status).toBe(204);
    const res = await asRunner(`/agent/chat/${job.id}`, { method: "PATCH", body: json({ activity: "Still going" }) });
    expect(((await res.json()) as { status: string }).status).toBe("stopped");
    expect((await tool(c.token!, "get_today", {})).status).toBe(401);
  });

  it("fails a request nobody picked up within an hour", async () => {
    await env.DB.prepare("INSERT INTO chat_jobs (id, workspace_id, text, status, created_at) VALUES ('OLDCHAT', 'default', 'old', 'queued', ?)").bind(new Date(Date.now() - 2 * 3600_000).toISOString()).run();
    await chat();
    const row = await env.DB.prepare("SELECT status, error FROM chat_jobs WHERE id = 'OLDCHAT'").first();
    expect(row).toEqual({ status: "failed", error: "offline" });
  });

  it("describes rule changes in words", () => {
    expect(ruleChanges({ tone: "a", banned: ["x"] }, { tone: "b", banned: ["x", "emoji"] })).toEqual([
      { key: "tone", text: "b" },
      { key: "banned", text: "emoji" },
    ]);
  });
});
