import { postText } from "@postline/shared";
import type { Env } from "../env";
import { getPost, postsInScheduler, scheduledPerChannel, sendablePosts, setSendError, transition, type Sendable } from "../db/posts";
import { getSetting, workspacesWith } from "../db/settings";
import { insertMetrics, postsDueForMetrics } from "../db/metrics";
import { schedulerFor, type Scheduler } from "../scheduler";
import { K, queueLimitFor } from "./config";
import { ApiError, notFound } from "./errors";

// The outbox: approved posts go to the scheduler's queue (its next free slot),
// and posts the scheduler has sent are marked posted. Only the hourly cron runs
// it, only for workspaces that switched "Send approved posts" on, and only
// through transition() as the system actor. Nothing here can approve a post.
// Last, it reads how sent posts did (+24h, +72h, +7d): read-only calls, at most
// METRICS_PER_HOUR a workspace, so the cron stays inside the free plan's
// 50 outside calls per run.

export interface OutboxResult { sent: number; failed: number; posted: number; waiting: number; metrics: number }

export const METRICS_PER_HOUR = 10;

/** Most sends per hour, so one cron stays well inside the Worker's CPU limit. */
export const SENDS_PER_RUN = 20;

/**
 * Which approved posts fit in the scheduler's queue this hour: oldest approved
 * first, at most `limit` scheduled per channel (null means no cap), and at most
 * SENDS_PER_RUN in all. The rest simply wait for a free slot; that's not an error.
 */
export function pickForQueue(posts: Sendable[], inQueue: Map<string, number>, limit: number | null): { send: Sendable[]; waiting: number } {
  const used = new Map(inQueue);
  const send: Sendable[] = [];
  let waiting = 0;
  for (const p of posts) {
    const n = used.get(p.channel_id) ?? 0;
    if ((limit !== null && n >= limit) || send.length >= SENDS_PER_RUN) { waiting++; continue; }
    used.set(p.channel_id, n + 1);
    send.push(p);
  }
  return { send, waiting };
}

export async function runOutbox(env: Env, ws: string, scheduler: Scheduler, now = new Date()): Promise<OutboxResult> {
  const out: OutboxResult = { sent: 0, failed: 0, posted: 0, waiting: 0, metrics: 0 };
  // Check what went out first, so posts that left the queue free their slot this hour.
  for (const p of await postsInScheduler(env.DB, ws)) {
    try {
      const s = await scheduler.status(p.scheduler_post_id);
      if (s.state === "sent") {
        await transition(env.DB, { workspaceId: ws, postId: p.id, to: "posted", actor: "system", version: p.version, set: { posted_at: s.sentAt, platform_url: s.url } });
        out.posted++;
      }
    } catch (err) {
      console.log(JSON.stringify({ event: "outbox_status_failed", post: p.id, reason: err instanceof Error ? err.message : String(err) }));
    }
  }
  const limit = queueLimitFor(await getSetting(env.DB, ws, K.queueLimit), scheduler.name);
  const { send, waiting } = pickForQueue(await sendablePosts(env.DB, ws), await scheduledPerChannel(env.DB, ws), limit);
  out.waiting = waiting;
  for (const p of send) {
    try {
      const r = await scheduler.schedule({ channelId: p.channel_id, text: postText(p), mediaUrls: p.media ? p.media.split(" ") : [] });
      await transition(env.DB, {
        workspaceId: ws, postId: p.id, to: "scheduled", actor: "system", version: p.version,
        note: `Sent to ${scheduler.name}`, set: { scheduler_post_id: r.id, scheduled_at: r.dueAt, send_error: null },
      });
      out.sent++;
    } catch (err) {
      // The post stays approved and is tried again next hour.
      out.failed++;
      const reason = err instanceof Error ? err.message : String(err);
      await setSendError(env.DB, ws, p.id, reason);
      console.log(JSON.stringify({ event: "outbox_send_failed", post: p.id, reason }));
    }
  }
  out.metrics = await readMetrics(env, ws, scheduler, now);
  return out;
}

/** Reads the numbers of posts whose next checkpoint has passed. A post without numbers yet is tried next hour. */
export async function readMetrics(env: Env, ws: string, scheduler: Scheduler, now = new Date()): Promise<number> {
  let read = 0;
  for (const p of await postsDueForMetrics(env.DB, ws, now, METRICS_PER_HOUR)) {
    try {
      const m = await scheduler.metrics(p.scheduler_post_id);
      if (!m) continue;
      await insertMetrics(env.DB, ws, p.id, m, now.toISOString());
      read++;
    } catch (err) {
      console.log(JSON.stringify({ event: "outbox_metrics_failed", post: p.id, reason: err instanceof Error ? err.message : String(err) }));
    }
  }
  return read;
}

/** Every workspace with sending switched on. */
export async function runOutboxes(env: Env, fetcher: typeof fetch = fetch): Promise<void> {
  for (const ws of await workspacesWith(env.DB, K.autoSend, "on")) {
    const scheduler = await schedulerFor(env, ws, fetcher);
    if (!scheduler) continue;
    const r = await runOutbox(env, ws, scheduler);
    if (r.sent || r.failed || r.posted || r.metrics) console.log(JSON.stringify({ event: "outbox", workspace: ws, ...r }));
  }
}

/**
 * Unschedule: delete the post from the scheduler, then put it back in review,
 * so the outbox doesn't send it again until it is approved again.
 */
export async function unschedule(env: Env, ws: string, postId: string, version: number, scheduler: Scheduler | null) {
  const post = await getPost(env.DB, ws, postId);
  if (!post) throw notFound("Post");
  if (post.scheduler_post_id) {
    if (!scheduler) throw new ApiError(409, "scheduler_missing", "Connect your scheduler to unschedule this post");
    await scheduler.unschedule(post.scheduler_post_id);
  }
  const approved = await transition(env.DB, {
    workspaceId: ws, postId, to: "approved", actor: "me", version, note: "Unscheduled",
    set: { scheduler_post_id: null, scheduled_at: null },
  });
  return transition(env.DB, { workspaceId: ws, postId, to: "review", actor: "me", version: approved.version });
}
