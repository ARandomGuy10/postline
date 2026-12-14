import { describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { getSetting } from "../src/db/settings";
import { getSecret } from "../src/lib/config";
import { call, WS } from "./helpers";

const post = (path: string, body: unknown, method = "POST") => call(path, { method, body: JSON.stringify(body) });
const setupState = async () => (await (await call("/api/setup")).json()) as { completed: boolean; steps: Record<string, boolean>; workspace: { name: string } };

describe("parts in use", () => {
  type Ws = { workspace: { parts: Record<string, boolean> } };
  it("start all on and switch one at a time, keeping the rest", async () => {
    expect(((await (await call("/api/setup")).json()) as Ws).workspace.parts).toEqual({ ideas: true, library: true, plan: true, learn: true });
    const res = await post("/api/workspace", { parts: { library: false } }, "PATCH");
    expect(((await res.json()) as Ws).workspace.parts).toEqual({ ideas: true, library: false, plan: true, learn: true });
    await post("/api/workspace", { parts: { learn: false } }, "PATCH");
    expect(((await (await call("/api/setup")).json()) as Ws).workspace.parts).toEqual({ ideas: true, library: false, plan: true, learn: false });
  });
  it("refuses unknown parts, and Make can't be switched off", async () => {
    expect((await post("/api/workspace", { parts: { make: false } }, "PATCH")).status).toBe(400);
  });
});

describe("first-run setup", () => {
  it("starts incomplete and walks through every step", async () => {
    let s = await setupState();
    expect(s.completed).toBe(false);
    // The test fixture already has a project and an account.
    expect(s.steps).toEqual({ project: true, accounts: true, scheduler: false, ai: false });

    expect((await post("/api/workspace", { name: "Acme <b>studio</b>" }, "PATCH")).status).toBe(200);
    expect((await setupState()).workspace.name).toBe("Acme studio");

    await post("/api/settings/scheduler", { provider: "buffer", apiKey: "buffer-key-123" }, "PUT");
    const ai = await post("/api/settings/ai", { engine: "anthropic", apiKey: "sk-ant-test-123" }, "PUT");
    const cfg = (await ai.json()) as Record<string, unknown>;
    expect(JSON.stringify(cfg)).not.toContain("sk-ant");
    expect(cfg).toMatchObject({ scheduler: { provider: "buffer", hasKey: true }, ai: { engine: "anthropic", hasKey: true } });

    s = await setupState();
    expect(s.steps).toEqual({ project: true, accounts: true, scheduler: true, ai: true });
    expect((await call("/api/setup/complete", { method: "POST" })).status).toBe(200);
    expect((await setupState()).completed).toBe(true);
  });

  it("stores keys encrypted and only readable by the Worker", async () => {
    await post("/api/settings/ai", { engine: "routines", routines: { create: { id: "trig_abc", token: "routine-token-xyz" } } }, "PUT");
    const raw = await getSetting(env.DB, WS, "routines.create.token");
    expect(raw).toMatch(/^v1:/);
    expect(raw).not.toContain("routine-token-xyz");
    expect(await getSecret(env, WS, "routines.create.token")).toBe("routine-token-xyz");
    expect((await setupState()).steps.ai).toBe(true);
    // A copied ciphertext does not decrypt under another setting name.
    await env.DB.prepare("INSERT OR REPLACE INTO settings (workspace_id, key, value, secret, updated_at) VALUES (?, 'routines.weekly.token', ?, 1, '')").bind(WS, raw).run();
    await expect(getSecret(env, WS, "routines.weekly.token")).rejects.toMatchObject({ code: "settings_corrupt" });
  });

  it("needs a project before setup can finish", async () => {
    await env.DB.prepare("UPDATE projects SET archived_at = '2026-12-06'").run();
    const res = await call("/api/setup/complete", { method: "POST" });
    expect(res.status).toBe(409);
    expect((await setupState()).steps.project).toBe(false);
  });
});

describe("projects and accounts", () => {
  it("creates a project from a name and a few rules, with defaults for the rest", async () => {
    const res = await post("/api/projects", { name: "Acme Coffee", rules: { tone: "Warm and short." } });
    expect(res.status).toBe(201);
    const { project } = (await res.json()) as { project: { id: string; slug: string; accent: string; rules: { tone: string; persona: { name: string }; cadence: { perDay: number } } } };
    expect(project.slug).toBe("acme-coffee");
    expect(project.rules.tone).toBe("Warm and short.");
    expect(project.rules.persona.name).toBe("Acme Coffee");
    expect(project.rules.cadence.perDay).toBe(1);

    const second = (await (await post("/api/projects", { name: "Acme coffee!" })).json()) as { project: { slug: string } };
    expect(second.project.slug).toBe("acme-coffee-2");

    const list = (await (await call("/api/projects")).json()) as { projects: { slug: string }[] };
    expect(list.projects.map((p) => p.slug)).toContain("acme-coffee");
  });

  it("rejects bad rules", async () => {
    expect((await post("/api/projects", { name: "X", rules: { cadence: { perDay: 99 } } })).status).toBe(400);
    expect((await post("/api/projects", { name: "" })).status).toBe(400);
  });

  it("edits and archives a project", async () => {
    const { project } = (await (await post("/api/projects", { name: "Temp" })).json()) as { project: { id: string } };
    const edited = (await (await post(`/api/projects/${project.id}`, { name: "Renamed", scoreThreshold: 80 }, "PATCH")).json()) as { project: { name: string; score_threshold: number } };
    expect(edited.project).toMatchObject({ name: "Renamed", score_threshold: 80 });
    expect((await call(`/api/projects/${project.id}`, { method: "DELETE" })).status).toBe(204);
    expect((await call(`/api/projects/${project.id}`)).status).toBe(404);
  });

  it("adds, edits and removes social accounts", async () => {
    const { project } = (await (await post("/api/projects", { name: "Social" })).json()) as { project: { id: string } };
    const res = await post(`/api/projects/${project.id}/accounts`, { platform: "instagram", handle: "acme.coffee" });
    expect(res.status).toBe(201);
    const { account } = (await res.json()) as { account: { id: string; handle: string } };
    expect(account.handle).toBe("@acme.coffee");
    expect((await post(`/api/projects/${project.id}/accounts`, { platform: "instagram", handle: "@ACME.coffee" })).status).toBe(409);
    expect((await post(`/api/projects/${project.id}/accounts`, { platform: "myspace", handle: "x" })).status).toBe(400);
    expect((await post(`/api/projects/${project.id}/accounts`, { platform: "x", handle: "<script>" })).status).toBe(400);

    const edited = (await (await post(`/api/accounts/${account.id}`, { schedulerChannelId: "chan_1" }, "PATCH")).json()) as { account: { scheduler_channel_id: string } };
    expect(edited.account.scheduler_channel_id).toBe("chan_1");

    expect((await call(`/api/accounts/${account.id}`, { method: "DELETE" })).status).toBe(204);
    const left = (await (await call(`/api/accounts?project=${project.id}`)).json()) as { accounts: unknown[] };
    expect(left.accounts).toHaveLength(0);
  });

  it("keeps routines out", async () => {
    expect((await post("/api/projects", { name: "Nope" }, "POST")).status).toBe(201);
    const res = await call("/api/projects", { method: "POST", body: JSON.stringify({ name: "Nope" }), actor: "routine" });
    expect(res.status).toBe(403);
    expect((await call("/api/settings", { actor: "routine" })).status).toBe(403);
  });
});
