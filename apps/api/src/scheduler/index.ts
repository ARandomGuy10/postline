import type { Env } from "../env";
import { K, getSecret } from "../lib/config";
import { getSetting } from "../db/settings";
import { BufferScheduler } from "./buffer";
import { PostizScheduler } from "./postiz";
import type { Scheduler } from "./types";

export type { Scheduler, SchedulerChannel } from "./types";

/** The workspace's scheduler, or null when none is set up (or it chose "none"). */
export async function schedulerFor(env: Env, ws: string, fetcher: typeof fetch = fetch): Promise<Scheduler | null> {
  const provider = (await getSetting(env.DB, ws, K.schedulerProvider)) ?? (env.SCHEDULER_API_KEY ? env.SCHEDULER ?? null : null);
  const key = (await getSecret(env, ws, K.schedulerKey)) ?? env.SCHEDULER_API_KEY ?? null;
  if (!key) return null;
  if (provider === "buffer") return new BufferScheduler(key, fetcher);
  if (provider === "postiz") return new PostizScheduler((await getSetting(env.DB, ws, K.schedulerUrl)) ?? env.SCHEDULER_URL ?? "", key, fetcher);
  return null;
}

const bare = (s: string) => s.trim().replace(/^@/, "").toLowerCase();

/** Pairs each unlinked account with the channel on the same platform whose name equals its handle. */
export function matchByHandle<A extends { id: string; platform: string; handle: string; scheduler_channel_id: string | null }>(
  accounts: A[],
  channels: { id: string; platform: string; name: string }[],
): { accountId: string; channelId: string }[] {
  const taken = new Set(accounts.map((a) => a.scheduler_channel_id).filter(Boolean));
  const out: { accountId: string; channelId: string }[] = [];
  for (const a of accounts) {
    if (a.scheduler_channel_id) continue;
    const hit = channels.find((ch) => ch.platform === a.platform && bare(ch.name) === bare(a.handle) && !taken.has(ch.id));
    if (hit) {
      taken.add(hit.id);
      out.push({ accountId: a.id, channelId: hit.id });
    }
  }
  return out;
}
