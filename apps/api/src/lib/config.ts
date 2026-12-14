import { isTimeZone, runnerInventorySchema, type RunnerInventory } from "@postline/shared";
import type { Env } from "../env";
import { getSetting, putSetting, deleteSetting, settingsFor } from "../db/settings";
import { decryptSetting, encryptSetting } from "./secrets";

// Per-workspace configuration: which scheduler and AI engine the workspace uses
// and their keys. Lives in the settings table so buyers set it up in the app;
// Worker secrets/vars are only a fallback for installs set up the old way.

export const SCHEDULERS = ["buffer", "postiz", "none"] as const;
export type SchedulerProvider = (typeof SCHEDULERS)[number];
export const AI_ENGINES = ["anthropic", "routines", "local"] as const;
export type AiEngine = (typeof AI_ENGINES)[number];
export const ROUTINE_KINDS = ["create", "rescore", "weekly"] as const;
export type RoutineKind = (typeof ROUTINE_KINDS)[number];

export const K = {
  schedulerProvider: "scheduler.provider",
  schedulerUrl: "scheduler.url",
  schedulerKey: "scheduler.apiKey",
  /** "on" lets the hourly cron send approved posts to the scheduler. Off until the owner turns it on. */
  autoSend: "scheduler.autoSend",
  /** Most posts the outbox keeps scheduled per channel: a number, or "none". Unset means the provider's default. */
  queueLimit: "scheduler.queueLimit",
  aiEngine: "ai.engine",
  aiModel: "ai.model",
  aiKey: "ai.apiKey",
  routineId: (k: RoutineKind) => `routines.${k}.id`,
  routineToken: (k: RoutineKind) => `routines.${k}.token`,
  /** When the runner on the owner's computer last asked for work (ISO). */
  localSeen: "local.lastSeen",
  /** The connectors and skills the runner found on the owner's computer (JSON, RunnerInventory). */
  localInventory: "local.inventory",
  /** "routines" makes the cron fire the create routine when the runner on the owner's computer is offline. Off when absent. */
  localFallback: "local.offlineFallback",
  /** When routines were fired in the last hour (JSON array of ISO times), to stay under their hourly limit. */
  routineFires: "routines.fires",
  /** Percent of R2's free tier media may use before uploads are refused (50, 75 or 90). */
  mediaStopAt: "media.stopAt",
  /** The workspace's time zone (IANA name): pipeline schedules, Today and the calendar use it. */
  timeZone: "workspace.timeZone",
  /** Which parts of the journey have a tab (JSON, Parts). All on when absent. */
  parts: "workspace.parts",
} as const;

/** Buffer's free plan holds 10 scheduled posts per channel (support.buffer.com, "How many posts can I schedule in advance?"). */
export const DEFAULT_QUEUE_LIMIT: Record<SchedulerProvider, number | null> = { buffer: 10, postiz: null, none: null };
export const QUEUE_LIMIT_MAX = 1000;

/** The per-channel cap the outbox respects, or null for no cap. */
export function queueLimitFor(stored: string | undefined | null, provider: SchedulerProvider | null): number | null {
  if (stored === "none") return null;
  const n = Number(stored);
  if (stored && Number.isInteger(n) && n >= 1) return Math.min(n, QUEUE_LIMIT_MAX);
  return provider ? DEFAULT_QUEUE_LIMIT[provider] : null;
}

/** The workspace's time zone: its own setting, else the DISPLAY_TZ var of older installs, else UTC. */
export async function workspaceTimeZone(env: Env, ws: string): Promise<string> {
  const own = await getSetting(env.DB, ws, K.timeZone);
  if (own && isTimeZone(own)) return own;
  return env.DISPLAY_TZ && isTimeZone(env.DISPLAY_TZ) ? env.DISPLAY_TZ : "UTC";
}

function readInventory(json: string | undefined): RunnerInventory | null {
  if (!json) return null;
  try {
    const r = runnerInventorySchema.safeParse(JSON.parse(json));
    return r.success ? r.data : null;
  } catch {
    return null;
  }
}

/** The workspace's AI engine, or null before setup. Pipeline warnings depend on it (an API key can't search the web). */
export async function aiEngineOf(db: D1Database, ws: string): Promise<AiEngine | null> {
  return (await getSetting(db, ws, K.aiEngine)) as AiEngine | null;
}

/** What the browser may see: choices and whether each key is set, never the keys. */
export async function publicConfig(env: Env, ws: string) {
  const s = await settingsFor(env.DB, ws);
  const has = (k: string) => k in s;
  const provider = (s[K.schedulerProvider] ?? (env.SCHEDULER_API_KEY ? env.SCHEDULER : null)) as SchedulerProvider | null;
  const engine = (s[K.aiEngine] ?? null) as AiEngine | null;
  return {
    scheduler: {
      provider,
      url: s[K.schedulerUrl] ?? env.SCHEDULER_URL ?? "",
      hasKey: has(K.schedulerKey) || !!env.SCHEDULER_API_KEY,
      autoSend: s[K.autoSend] === "on",
      /** Most posts kept scheduled per channel; null means no limit. */
      queueLimit: queueLimitFor(s[K.queueLimit], provider),
      /** True while the owner hasn't set it, so the provider's default applies. */
      queueLimitDefault: !has(K.queueLimit),
    },
    ai: {
      engine,
      model: s[K.aiModel] ?? null,
      hasKey: has(K.aiKey),
      localSeen: s[K.localSeen] ?? null,
      offlineFallback: s[K.localFallback] === "routines",
      inventory: readInventory(s[K.localInventory]),
      routines: Object.fromEntries(
        ROUTINE_KINDS.map((k) => [
          k,
          { id: s[K.routineId(k)] ?? envRoutine(env, k).id ?? "", hasToken: has(K.routineToken(k)) || !!envRoutine(env, k).token },
        ]),
      ) as Record<RoutineKind, { id: string; hasToken: boolean }>,
    },
  };
}

export type PublicConfig = Awaited<ReturnType<typeof publicConfig>>;

export function schedulerReady(c: PublicConfig): boolean {
  if (!c.scheduler.provider) return false;
  if (c.scheduler.provider === "none") return true;
  if (c.scheduler.provider === "postiz" && !c.scheduler.url) return false;
  return c.scheduler.hasKey;
}

export function aiReady(c: PublicConfig): boolean {
  if (c.ai.engine === "anthropic") return c.ai.hasKey;
  if (c.ai.engine === "local") return true;
  if (c.ai.engine === "routines") return !!c.ai.routines.create.id && c.ai.routines.create.hasToken;
  return false;
}

/** The local engine may hand scheduled runs to routines while the computer is offline: switched on and the create routine is set up. */
export function fallbackReady(c: PublicConfig): boolean {
  return c.ai.engine === "local" && c.ai.offlineFallback && !!c.ai.routines.create.id && c.ai.routines.create.hasToken;
}

export async function putSecret(env: Env, ws: string, key: string, value: string): Promise<void> {
  await putSetting(env.DB, ws, key, await encryptSetting(env, ws, key, value), true);
}

export async function getSecret(env: Env, ws: string, key: string): Promise<string | null> {
  const stored = await getSetting(env.DB, ws, key);
  return stored === null ? null : decryptSetting(env, ws, key, stored);
}

export { getSetting, putSetting, deleteSetting };

function envRoutine(env: Env, kind: RoutineKind): { id?: string; token?: string } {
  const map = {
    create: { id: env.ROUTINE_CREATE_ID, token: env.ROUTINE_CREATE_TOKEN },
    rescore: { id: env.ROUTINE_RESCORE_ID, token: env.ROUTINE_RESCORE_TOKEN },
    weekly: { id: env.ROUTINE_WEEKLY_ID, token: env.ROUTINE_WEEKLY_TOKEN },
  };
  return map[kind];
}

/** Routine credentials: the workspace's own first, then the old Worker secrets. */
export async function routineCredentials(env: Env, ws: string, kind: RoutineKind): Promise<{ id?: string; token?: string }> {
  const id = (await getSetting(env.DB, ws, K.routineId(kind))) ?? undefined;
  const token = (await getSecret(env, ws, K.routineToken(kind))) ?? undefined;
  const fallback = envRoutine(env, kind);
  return { id: id ?? fallback.id, token: token ?? fallback.token };
}
