import { Hono } from "hono";
import { z } from "zod";
import { MEDIA_STOP_AT, PLATFORMS, isTimeZone, partsPatchSchema, readParts, PROJECT_ACCENTS, defaultProjectRules, projectRulesSchema, readPipeline, readPipelines, ulid, type ProjectRules } from "@postline/shared";
import type { AppEnv } from "../env";
import { ownerOnly, requireActor } from "../auth/access";
import { noteChat, ruleChanges } from "../lib/chat-actions";
import { createAgentToken, listAgentTokens, newAgentSecret, revokeAgentToken } from "../db/agent-tokens";
import { completeSetup, getWorkspace, renameWorkspace, setupCounts } from "../db/workspaces";
import {
  accountExists,
  archiveProject,
  createAccount,
  createProject,
  getAccount,
  listAccounts,
  projectBy,
  removeAccount,
  updateAccount,
  updateProject,
  type ProjectRow,
} from "../db/projects";
import { AI_ENGINES, K, QUEUE_LIMIT_MAX, ROUTINE_KINDS, SCHEDULERS, aiReady, deleteSetting, getSetting, publicConfig, putSecret, putSetting, schedulerReady, workspaceTimeZone } from "../lib/config";
import { ApiError } from "../lib/errors";
import { mediaUsage } from "../lib/media";
import { matchByHandle, schedulerFor } from "../scheduler";
import { parse, plainText } from "../lib/text";

// First-run setup and everything it creates: the workspace name, projects,
// social accounts, and the scheduler and AI settings. Same routes back the
// Settings screen later. The owner, and the owner's agents except where a
// route says ownerOnly: keys, the scheduler and turning on sending stay in the app.
export const setup = new Hono<AppEnv>();
setup.use("*", requireActor("me", "agent"));

const json = async (c: { req: { json: () => Promise<unknown> } }) => c.req.json().catch(() => ({}));

setup.get("/setup", async (c) => {
  const ws = c.get("workspaceId");
  const [workspace, counts, config, timeZone, parts] = await Promise.all([getWorkspace(c.env.DB, ws), setupCounts(c.env.DB, ws), publicConfig(c.env, ws), workspaceTimeZone(c.env, ws), getSetting(c.env.DB, ws, K.parts)]);
  const steps = {
    project: counts.projects > 0,
    accounts: counts.accounts > 0,
    scheduler: schedulerReady(config),
    ai: aiReady(config),
  };
  return c.json({
    workspace: { name: workspace.name, timeZone, parts: readParts(parts), createdAt: workspace.created_at },
    completed: workspace.setup_completed_at !== null,
    steps,
    counts,
  });
});

// Name, time zone and parts. The time zone drives pipeline schedules, Home and the calendar;
// parts say which tabs show (Ideas, Library, Plan, Learn; Make is always on).
setup.patch("/workspace", async (c) => {
  const body = parse(
    z.object({
      name: plainText(80).pipe(z.string().min(1)).optional(),
      timeZone: z.string().trim().refine(isTimeZone, "Use a time zone name like Europe/London").optional(),
      parts: partsPatchSchema.optional(),
    }).refine((b) => b.name !== undefined || b.timeZone !== undefined || b.parts !== undefined, "Send a name, a timeZone or parts"),
    await json(c),
  );
  const ws = c.get("workspaceId");
  if (body.name !== undefined) await renameWorkspace(c.env.DB, ws, body.name);
  if (body.timeZone !== undefined) await putSetting(c.env.DB, ws, K.timeZone, body.timeZone);
  if (body.parts !== undefined) {
    const parts = { ...readParts(await getSetting(c.env.DB, ws, K.parts)), ...body.parts };
    await putSetting(c.env.DB, ws, K.parts, JSON.stringify(parts));
  }
  const [workspace, timeZone, parts] = await Promise.all([getWorkspace(c.env.DB, ws), workspaceTimeZone(c.env, ws), getSetting(c.env.DB, ws, K.parts)]);
  return c.json({ workspace: { name: workspace.name, timeZone, parts: readParts(parts) } });
});

// Setup can finish without a scheduler or AI (they show as to-dos on Today),
// but not without a project: there is nothing to show without one.
setup.post("/setup/complete", async (c) => {
  const ws = c.get("workspaceId");
  if ((await setupCounts(c.env.DB, ws)).projects === 0) throw new ApiError(409, "no_project", "Create a project first");
  await completeSetup(c.env.DB, ws);
  return c.json({ completed: true });
});

// Projects

const projectCreate = z.object({
  name: plainText(60).pipe(z.string().min(1)),
  accent: z.enum(PROJECT_ACCENTS).optional(),
  scoreThreshold: z.number().int().min(0).max(100).default(70),
  // Partial rules are merged over the defaults, so setup can ask only a few questions.
  rules: z.record(z.string(), z.unknown()).optional(),
});

const projectPatch = z.object({
  name: plainText(60).pipe(z.string().min(1)).optional(),
  accent: z.enum(PROJECT_ACCENTS).optional(),
  scoreThreshold: z.number().int().min(0).max(100).optional(),
  rules: projectRulesSchema.optional(),
});

const projectOut = ({ rules_json, pipeline_json, ...p }: ProjectRow) => ({ ...p, rules: JSON.parse(rules_json) as ProjectRules, pipeline: readPipeline(pipeline_json), pipelines: readPipelines(pipeline_json) });

setup.post("/projects", async (c) => {
  const body = parse(projectCreate, await json(c));
  const rules = parse(projectRulesSchema, { ...defaultProjectRules(body.name), ...(body.rules ?? {}) });
  const project = await createProject(c.env.DB, c.get("workspaceId"), {
    id: ulid(),
    name: body.name,
    accent: body.accent,
    rulesJson: JSON.stringify(rules),
    scoreThreshold: body.scoreThreshold,
  });
  return c.json({ project: projectOut(project) }, 201);
});

setup.get("/projects/:id", async (c) => {
  const ws = c.get("workspaceId");
  const project = await projectBy(c.env.DB, ws, c.req.param("id"));
  return c.json({ project: projectOut(project), accounts: await listAccounts(c.env.DB, ws, project.id) });
});

setup.patch("/projects/:id", async (c) => {
  const body = parse(projectPatch, await json(c));
  const ws = c.get("workspaceId");
  const old = await projectBy(c.env.DB, ws, c.req.param("id"));
  const project = await updateProject(c.env.DB, ws, old.id, {
    name: body.name,
    accent: body.accent,
    scoreThreshold: body.scoreThreshold,
    rulesJson: body.rules ? JSON.stringify(body.rules) : undefined,
  });
  if (body.rules) {
    const before = JSON.parse(old.rules_json) as Record<string, unknown>;
    const after = JSON.parse(project.rules_json) as Record<string, unknown>;
    // Compare like with like: the stored rules may predate defaults the schema now fills in.
    const normal = projectRulesSchema.safeParse(before);
    const changes = ruleChanges(normal.success ? (normal.data as Record<string, unknown>) : before, after);
    if (changes.length) await noteChat(c, { kind: "rule", refId: project.id, projectId: project.id, before: { rules: before }, after: { rules: after, changes } });
  }
  return c.json({ project: projectOut(project) });
});

setup.delete("/projects/:id", async (c) => {
  const ws = c.get("workspaceId");
  await archiveProject(c.env.DB, ws, (await projectBy(c.env.DB, ws, c.req.param("id"))).id);
  return c.body(null, 204);
});

// Social accounts

const handle = plainText(100)
  .pipe(z.string().min(1).regex(/^@?[\w.-]+$/, "Use the handle only, like @yourbrand"))
  .transform((h) => (h.startsWith("@") ? h : `@${h}`));
const channelId = z.string().trim().min(1).max(200).nullable();

setup.get("/accounts", async (c) => {
  const ws = c.get("workspaceId");
  const project = c.req.query("project");
  const projectId = project ? (await projectBy(c.env.DB, ws, project)).id : undefined;
  return c.json({ accounts: await listAccounts(c.env.DB, ws, projectId) });
});

setup.post("/projects/:id/accounts", async (c) => {
  const body = parse(z.object({ platform: z.enum(PLATFORMS), handle, schedulerChannelId: channelId.default(null) }), await json(c));
  const ws = c.get("workspaceId");
  const project = await projectBy(c.env.DB, ws, c.req.param("id"));
  if (await accountExists(c.env.DB, ws, project.id, body.platform, body.handle)) {
    throw new ApiError(409, "duplicate", `${body.handle} is already added to ${project.name}`);
  }
  const account = await createAccount(c.env.DB, ws, { id: ulid(), projectId: project.id, ...body });
  return c.json({ account }, 201);
});

setup.patch("/accounts/:id", async (c) => {
  const body = parse(z.object({ handle: handle.optional(), schedulerChannelId: channelId.optional() }), await json(c));
  const ws = c.get("workspaceId");
  const current = await getAccount(c.env.DB, ws, c.req.param("id"));
  if (body.handle && body.handle.toLowerCase() !== current.handle.toLowerCase() && (await accountExists(c.env.DB, ws, current.project_id, current.platform, body.handle))) {
    throw new ApiError(409, "duplicate", `${body.handle} is already added to this project`);
  }
  return c.json({ account: await updateAccount(c.env.DB, ws, current.id, body) });
});

setup.delete("/accounts/:id", async (c) => {
  await removeAccount(c.env.DB, c.get("workspaceId"), c.req.param("id"));
  return c.body(null, 204);
});

// Scheduler channels: what the connected scheduler can post to, and linking
// accounts to them. Read live from the scheduler each time; nothing is cached.

async function requireScheduler(c: { env: AppEnv["Bindings"]; get: (k: "workspaceId") => string }) {
  const scheduler = await schedulerFor(c.env, c.get("workspaceId"));
  if (!scheduler) throw new ApiError(409, "scheduler_not_configured", "Connect a scheduler first in Settings > Scheduler");
  return scheduler;
}

setup.get("/scheduler/channels", async (c) => {
  const scheduler = await requireScheduler(c);
  return c.json({ provider: scheduler.name, channels: await scheduler.channels() });
});

/** Links every unlinked account whose handle matches a channel name on the same platform. */
setup.post("/scheduler/match", async (c) => {
  const ws = c.get("workspaceId");
  const scheduler = await requireScheduler(c);
  const [channels, accounts] = await Promise.all([scheduler.channels(), listAccounts(c.env.DB, ws)]);
  const pairs = matchByHandle(accounts, channels);
  for (const p of pairs) await updateAccount(c.env.DB, ws, p.accountId, { schedulerChannelId: p.channelId });
  return c.json({ provider: scheduler.name, channels, matched: pairs.length, accounts: await listAccounts(c.env.DB, ws) });
});

// Scheduler and AI settings. Keys are write-only: GET says whether one is set.

const secret = z.string().trim().min(8).max(500);

setup.get("/settings", async (c) => c.json(await publicConfig(c.env, c.get("workspaceId"))));

// Sending approved posts to the scheduler is off until the owner switches it on.
setup.put("/settings/auto-send", ownerOnly, async (c) => {
  const body = parse(z.object({ on: z.boolean() }), await json(c));
  const ws = c.get("workspaceId");
  await putSetting(c.env.DB, ws, K.autoSend, body.on ? "on" : "off");
  return c.json(await publicConfig(c.env, ws));
});

// Most posts the outbox keeps in the scheduler per channel. null means no limit;
// "default" goes back to the provider's default (10 on Buffer's free plan).
setup.put("/settings/queue-limit", ownerOnly, async (c) => {
  const body = parse(z.object({ limit: z.union([z.number().int().min(1).max(QUEUE_LIMIT_MAX), z.null(), z.literal("default")]) }), await json(c));
  const ws = c.get("workspaceId");
  if (body.limit === "default") await deleteSetting(c.env.DB, ws, K.queueLimit);
  else await putSetting(c.env.DB, ws, K.queueLimit, body.limit === null ? "none" : String(body.limit));
  return c.json(await publicConfig(c.env, ws));
});

// How much of R2's free tier media may use. Only the owner: it decides what may cost money.
setup.put("/settings/media", ownerOnly, async (c) => {
  const body = parse(z.object({ stopAt: z.union(MEDIA_STOP_AT.map((n) => z.literal(n)) as [z.ZodLiteral<50>, z.ZodLiteral<75>, z.ZodLiteral<90>]) }), await json(c));
  const ws = c.get("workspaceId");
  await putSetting(c.env.DB, ws, K.mediaStopAt, String(body.stopAt));
  return c.json(await mediaUsage(c.env, ws));
});

setup.put("/settings/scheduler", ownerOnly, async (c) => {
  const body = parse(
    z.object({
      provider: z.enum(SCHEDULERS),
      url: z.union([z.url({ protocol: /^https$/ }), z.literal("")]).optional(),
      apiKey: secret.optional(),
    }),
    await json(c),
  );
  const ws = c.get("workspaceId");
  if (body.provider === "postiz" && body.url === "") throw new ApiError(400, "invalid_input", "Postiz needs the address of your Postiz install");
  await putSetting(c.env.DB, ws, K.schedulerProvider, body.provider);
  if (body.url !== undefined) await putSetting(c.env.DB, ws, K.schedulerUrl, body.url);
  if (body.apiKey) await putSecret(c.env, ws, K.schedulerKey, body.apiKey);
  if (body.provider === "none") await deleteSetting(c.env.DB, ws, K.schedulerKey);
  return c.json(await publicConfig(c.env, ws));
});

const routineInput = z.object({ id: z.string().trim().regex(/^[\w-]{1,100}$/, "Paste the routine id from claude.ai/code/routines"), token: secret.optional() });

setup.put("/settings/ai", async (c) => {
  const body = parse(
    z.object({
      engine: z.enum(AI_ENGINES),
      model: z.string().trim().regex(/^[\w.\-[\]]{1,80}$/).optional(),
      apiKey: secret.optional(),
      // Local engine only: fire the create routine for scheduled runs while the computer is offline.
      offlineFallback: z.boolean().optional(),
      routines: z.object(Object.fromEntries(ROUTINE_KINDS.map((k) => [k, routineInput.optional()])) as Record<(typeof ROUTINE_KINDS)[number], z.ZodOptional<typeof routineInput>>).optional(),
    }),
    await json(c),
  );
  const ws = c.get("workspaceId");
  if (c.get("actor") !== "me" && (body.apiKey || body.routines)) throw new ApiError(403, "owner_only", "Only you can set keys and routine tokens, in the app");
  await putSetting(c.env.DB, ws, K.aiEngine, body.engine);
  if (body.model) await putSetting(c.env.DB, ws, K.aiModel, body.model);
  if (body.apiKey) await putSecret(c.env, ws, K.aiKey, body.apiKey);
  if (body.offlineFallback !== undefined) await putSetting(c.env.DB, ws, K.localFallback, body.offlineFallback ? "routines" : "off");
  for (const kind of ROUTINE_KINDS) {
    const r = body.routines?.[kind];
    if (!r) continue;
    await putSetting(c.env.DB, ws, K.routineId(kind), r.id);
    if (r.token) await putSecret(c.env, ws, K.routineToken(kind), r.token);
  }
  return c.json(await publicConfig(c.env, ws));
});

setup.delete("/settings/keys/:name", ownerOnly, async (c) => {
  const keys: Record<string, string> = { scheduler: K.schedulerKey, ai: K.aiKey, ...Object.fromEntries(ROUTINE_KINDS.map((k) => [`routine-${k}`, K.routineToken(k)])) };
  const key = keys[c.req.param("name")];
  if (!key) throw new ApiError(404, "not_found", "No such key");
  await deleteSetting(c.env.DB, c.get("workspaceId"), key);
  return c.json(await publicConfig(c.env, c.get("workspaceId")));
});

// Agent tokens: let the owner's own agents (Claude Code, Claude Desktop...) drive
// the app over MCP (/mcp) or this REST API. Only the owner can mint or revoke
// them; an agent can't mint itself more. The token is shown once, here.

setup.get("/agent-tokens", ownerOnly, async (c) => c.json({ tokens: await listAgentTokens(c.env.DB, c.get("workspaceId")) }));

setup.post("/agent-tokens", ownerOnly, async (c) => {
  const body = parse(z.object({ name: plainText(40).pipe(z.string().min(1)) }), await json(c));
  const token = newAgentSecret();
  const row = await createAgentToken(c.env.DB, c.get("workspaceId"), body.name, token);
  return c.json({ token: row, secret: token }, 201);
});

setup.delete("/agent-tokens/:id", ownerOnly, async (c) => {
  if (!(await revokeAgentToken(c.env.DB, c.get("workspaceId"), c.req.param("id")))) throw new ApiError(404, "not_found", "No live token with that id");
  return c.body(null, 204);
});
