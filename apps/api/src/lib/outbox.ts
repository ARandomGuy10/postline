import type { Env } from "../env";
import { postsInScheduler, sendablePosts, transition } from "../db/posts";
import { workspacesWith } from "../db/settings";
import { schedulerFor, type Scheduler } from "../scheduler";
import { K } from "./config";

// The outbox: approved posts go to the scheduler's queue (its next free slot),
// and posts the scheduler has sent are marked posted. Only the hourly cron runs
// it, only for workspaces that switched "Send approved posts" on, and only
// through transition() as the system actor. Nothing here can approve a post.

export interface OutboxResult { sent: number; failed: number; posted: number }

export async function runOutbox(env: Env, ws: string, scheduler: Scheduler): Promise<OutboxResult> {
  const out: OutboxResult = { sent: 0, failed: 0, posted: 0 };
  for (const p of await sendablePosts(env.DB, ws)) {
    try {
      const r = await scheduler.schedule({ channelId: p.channel_id, text: p.body, mediaUrls: p.media ? p.media.split(" ") : [] });
      await transition(env.DB, {
        workspaceId: ws, postId: p.id, to: "scheduled", actor: "system", version: p.version,
        note: `Sent to ${scheduler.name}`, set: { scheduler_post_id: r.id, scheduled_at: r.dueAt },
      });
      out.sent++;
    } catch (err) {
      // The post stays approved and is tried again next hour.
      out.failed++;
      console.log(JSON.stringify({ event: "outbox_send_failed", post: p.id, reason: err instanceof Error ? err.message : String(err) }));
    }
  }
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
  return out;
}

/** Every workspace with sending switched on. */
export async function runOutboxes(env: Env, fetcher: typeof fetch = fetch): Promise<void> {
  for (const ws of await workspacesWith(env.DB, K.autoSend, "on")) {
    const scheduler = await schedulerFor(env, ws, fetcher);
    if (!scheduler) continue;
    const r = await runOutbox(env, ws, scheduler);
    if (r.sent || r.failed || r.posted) console.log(JSON.stringify({ event: "outbox", workspace: ws, ...r }));
  }
}
