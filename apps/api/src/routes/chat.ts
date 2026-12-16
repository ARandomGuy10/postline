import { Hono } from "hono";
import { z } from "zod";
import { checkTransition, type Stage } from "@postline/shared";
import type { AppEnv } from "../env";
import { ownerOnly, requireActor } from "../auth/access";
import {
  claimChatJob, clearChat, createChatJob, expireChatJobs, finishChatJob, getChatAction, getChatJob, listChat, markChatActionUndone,
  setChatActivity, setChatToken, type ChatActionRow, type ChatJobRow,
} from "../db/chat";
import { createChatToken, newAgentSecret } from "../db/agent-tokens";
import { projectBy } from "../db/projects";
import { getSetting, putSetting } from "../db/settings";
import { K } from "../lib/config";
import { undoChatAction } from "../lib/chat-actions";
import { ApiError, notFound } from "../lib/errors";
import { parse, plainText } from "../lib/text";

// The Claude chat. The owner asks in the app (/api/chat); the runner on the
// owner's computer claims the request (/agent/chat/claim) and does it with Claude
// Code on the owner's own plan, through Postline's MCP tools and a token made for
// that one request. That token is an agent token, so the chat can never approve,
// schedule, send or touch keys, and it ends with the request.

/** Seen within this long: the runner is there for chat (it asks every few seconds). */
export const CHAT_ONLINE_MS = 45_000;
/** The longest one request may take; its token dies with it. */
export const CHAT_TOKEN_MINUTES = 15;
const CHAT_SEEN = "local.chatSeen";

export type ChatRunner = "online" | "update" | "offline";

/** online: a runner that does chat is polling. update: a runner is there, but an older one without chat. */
export function chatRunnerState(chatSeen: string | null, localSeen: string | null, now: number): ChatRunner {
  const fresh = (s: string | null, ms: number) => !!s && now - Date.parse(s) < ms;
  if (fresh(chatSeen, CHAT_ONLINE_MS)) return "online";
  if (fresh(localSeen, 90_000)) return "update";
  return "offline";
}

const canUndo = (a: ChatActionRow): boolean => {
  if (a.undone_at || a.kind === "run") return false;
  if (a.kind !== "move") return true;
  const before = JSON.parse(a.before_json ?? "{}") as { stage?: Stage };
  const after = JSON.parse(a.after_json ?? "{}") as { stage?: Stage };
  return !!before.stage && !!after.stage && checkTransition(after.stage, before.stage, "me", "undo").ok;
};

const jobOut = (j: ChatJobRow & { actions: ChatActionRow[] }) => ({
  id: j.id, projectId: j.project_id, screen: j.screen, postId: j.post_id, text: j.text, status: j.status, activity: j.activity, reply: j.reply,
  next: j.next_json ? (JSON.parse(j.next_json) as string[]) : [], error: j.error, createdAt: j.created_at, startedAt: j.started_at, finishedAt: j.finished_at,
  actions: j.actions.map((a) => ({
    id: a.id, kind: a.kind, refId: a.ref_id, projectId: a.project_id, before: a.before_json ? JSON.parse(a.before_json) : null,
    after: a.after_json ? JSON.parse(a.after_json) : null, undone: !!a.undone_at, canUndo: canUndo(a), at: a.created_at,
  })),
});

async function runnerOf(db: D1Database, ws: string): Promise<{ state: ChatRunner; lastSeen: string | null }> {
  const [chatSeen, localSeen] = await Promise.all([getSetting(db, ws, CHAT_SEEN), getSetting(db, ws, K.localSeen)]);
  return { state: chatRunnerState(chatSeen, localSeen, Date.now()), lastSeen: chatSeen ?? localSeen };
}

// The owner's side, in the app. An agent token gets 403: the chat can't start chats.
export const chatApi = new Hono<AppEnv>();
chatApi.use("/chat/*", requireActor("me", "agent"), ownerOnly);
chatApi.use("/chat", requireActor("me", "agent"), ownerOnly);

chatApi.get("/chat", async (c) => {
  const ws = c.get("workspaceId");
  await expireChatJobs(c.env.DB, ws);
  const [jobs, runner] = await Promise.all([listChat(c.env.DB, ws), runnerOf(c.env.DB, ws)]);
  return c.json({ jobs: jobs.map(jobOut), runner });
});

const askBody = z.object({
  text: plainText(2000).pipe(z.string().min(1, "Say what you need first")),
  project: z.string().max(80).optional(),
  screen: z.string().regex(/^[a-z-]{1,30}$/).optional(),
  postId: z.string().max(40).optional(),
});

chatApi.post("/chat", async (c) => {
  const b = parse(askBody, await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const project = b.project && b.project !== "all" ? await projectBy(c.env.DB, ws, b.project) : null;
  const job = await createChatJob(c.env.DB, ws, { projectId: project?.id ?? null, screen: b.screen ?? null, postId: b.postId ?? null, text: b.text });
  return c.json({ job: jobOut({ ...job, actions: [] }), runner: await runnerOf(c.env.DB, ws) }, 201);
});

chatApi.post("/chat/:id/stop", async (c) => {
  const ws = c.get("workspaceId");
  const job = await getChatJob(c.env.DB, ws, c.req.param("id"));
  if (!job) throw notFound("Request");
  await finishChatJob(c.env.DB, ws, job.id, { status: "stopped" });
  return c.body(null, 204);
});

chatApi.delete("/chat", async (c) => {
  await clearChat(c.env.DB, c.get("workspaceId"));
  return c.body(null, 204);
});

chatApi.post("/chat/actions/:id/undo", async (c) => {
  const ws = c.get("workspaceId");
  const action = await getChatAction(c.env.DB, ws, c.req.param("id"));
  if (!action) throw notFound("Change");
  if (!canUndo(action)) throw new ApiError(409, "cant_undo", action.undone_at ? "Already undone" : "This can't be undone here");
  await undoChatAction(c.env.DB, ws, action);
  await markChatActionUndone(c.env.DB, ws, action.id);
  return c.body(null, 204);
});

/** The runner's side (Access service token). Mounted on /agent, which already checks the routine actor. */
export function chatAgentRoutes(agent: Hono<AppEnv>) {
  agent.post("/chat/claim", async (c) => {
    const ws = c.get("workspaceId");
    const now = new Date();
    // Asked every few seconds: only write "seen" every half minute.
    const seen = await getSetting(c.env.DB, ws, CHAT_SEEN);
    if (!seen || now.getTime() - Date.parse(seen) > 30_000) {
      await putSetting(c.env.DB, ws, CHAT_SEEN, now.toISOString());
      await putSetting(c.env.DB, ws, K.localSeen, now.toISOString());
    }
    await expireChatJobs(c.env.DB, ws);
    const job = await claimChatJob(c.env.DB, ws);
    if (!job) return c.json({ job: null });
    const secret = newAgentSecret();
    const tokenId = await createChatToken(c.env.DB, ws, job.id, secret, CHAT_TOKEN_MINUTES);
    await setChatToken(c.env.DB, ws, job.id, tokenId);
    const project = job.project_id ? await projectBy(c.env.DB, ws, job.project_id).catch(() => null) : null;
    // The last few exchanges, so "do the same for Sunday" makes sense.
    const history = (await listChat(c.env.DB, ws))
      .filter((j) => j.id !== job.id && j.status === "done" && Date.parse(j.created_at) > now.getTime() - 3 * 3600_000)
      .slice(-6)
      .map((j) => ({ you: j.text, claude: j.reply ?? "" }));
    return c.json({
      job: {
        id: job.id, text: job.text, screen: job.screen, postId: job.post_id,
        project: project ? { id: project.id, slug: project.slug, name: project.name } : null, history,
      },
      token: secret,
      minutes: CHAT_TOKEN_MINUTES,
    });
  });

  const report = z.union([
    z.object({ activity: plainText(120).pipe(z.string().min(1)) }),
    z.object({
      status: z.enum(["done", "failed"]),
      reply: plainText(1500).optional(),
      next: z.array(plainText(60).pipe(z.string().min(1))).max(3).optional(),
      error: plainText(1500).optional(),
    }),
  ]);

  agent.patch("/chat/:id", async (c) => {
    const ws = c.get("workspaceId");
    const body = parse(report, await c.req.json().catch(() => ({})));
    const id = c.req.param("id");
    if ("activity" in body) await setChatActivity(c.env.DB, ws, id, body.activity);
    else await finishChatJob(c.env.DB, ws, id, { status: body.status, reply: body.reply ?? null, next: body.next, error: body.error ?? null });
    const job = await getChatJob(c.env.DB, ws, id);
    if (!job) throw notFound("Request");
    // The runner stops Claude when the owner pressed Stop.
    return c.json({ status: job.status });
  });
}
