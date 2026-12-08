import { beforeEach, describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { putSetting } from "../src/db/settings";
import { NWT, WS, call } from "./helpers";

async function failedRun(input: Record<string, unknown>, status = "failed", error: string | null = "403 on example.com") {
  const id = `01KRETRY${Math.random().toString(36).slice(2, 10).toUpperCase().padEnd(18, "0")}`.slice(0, 26);
  await env.DB.prepare(
    "INSERT INTO runs (id, workspace_id, project_id, kind, status, requested_by, input_json, started_at, error) VALUES (?, ?, ?, 'create', ?, 'me', ?, ?, ?)",
  ).bind(id, WS, NWT, status, JSON.stringify(input), new Date(Date.now() - 3600_000).toISOString(), error).run();
  return id;
}

describe("retry a run", () => {
  beforeEach(async () => {
    await env.DB.prepare("DELETE FROM runs").run();
    await putSetting(env.DB, WS, "ai.engine", "local");
  });

  it("starts the same run again with the note and the last error in the focus", async () => {
    const id = await failedRun({ count: 2, focus: "budgeting" });
    const res = await call(`/api/runs/${id}/retry`, { method: "POST", body: JSON.stringify({ note: "Skip example.com" }) });
    expect(res.status).toBe(201);
    const { run } = await res.json<{ run: { id: string; input_json: string } }>();
    const input = JSON.parse(run.input_json);
    expect(input).toMatchObject({ count: 2, retryOf: id, kind: "create", projectId: NWT });
    expect(input.focus).toBe("budgeting. Skip example.com. The last run failed with: 403 on example.com");
    expect(input.plan).toBeTruthy();
  });

  it("refuses a run that is still going", async () => {
    const id = await failedRun({}, "running", null);
    expect((await call(`/api/runs/${id}/retry`, { method: "POST", body: "{}" })).status).toBe(409);
  });

  it("only lets the owner retry", async () => {
    const id = await failedRun({});
    expect((await call(`/api/runs/${id}/retry`, { method: "POST", body: "{}", actor: "routine" })).status).toBe(403);
  });
});
