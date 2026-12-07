import { z } from "zod";

// A project's pipeline: the fixed sequence research > draft > score > owner
// review > scheduler, with what the owner can tune on it. The score bar lives
// on the project (score_threshold); formats and cadence live in the rules.

export const WEEKDAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type Weekday = (typeof WEEKDAYS)[number];

export const pipelineSchema = z.object({
  schedule: z.object({
    /** Start research runs on their own at the times below. */
    enabled: z.boolean(),
    days: z.array(z.enum(WEEKDAYS)).max(7),
    /** Hour of day in the workspace's display timezone, 0-23. */
    hour: z.number().int().min(0).max(23),
  }),
  draftsPerRun: z.number().int().min(1).max(12),
  /** A standing focus for scheduled runs; a run started by hand can override it. */
  focus: z.string().trim().max(300),
});
export type Pipeline = z.infer<typeof pipelineSchema>;

export const DEFAULT_PIPELINE: Pipeline = {
  schedule: { enabled: false, days: ["mon", "thu"], hour: 8 },
  draftsPerRun: 6,
  focus: "",
};

/** A stored pipeline, or the default when none is saved or it no longer parses. */
export function readPipeline(json: string | null | undefined): Pipeline {
  if (!json) return DEFAULT_PIPELINE;
  try {
    const r = pipelineSchema.safeParse(JSON.parse(json));
    return r.success ? r.data : DEFAULT_PIPELINE;
  } catch {
    return DEFAULT_PIPELINE;
  }
}

/** Weekday and hour of `now` in `timeZone`, for matching a schedule. */
export function localSlot(now: Date, timeZone: string): { day: Weekday; hour: number } {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone, weekday: "short", hour: "2-digit", hourCycle: "h23" }).formatToParts(now);
  const day = parts.find((p) => p.type === "weekday")!.value.slice(0, 3).toLowerCase() as Weekday;
  const hour = Number(parts.find((p) => p.type === "hour")!.value);
  return { day, hour };
}

/** True when a scheduled run is due in this hour. */
export function isDue(p: Pipeline, now: Date, timeZone: string): boolean {
  if (!p.schedule.enabled || !p.schedule.days.length) return false;
  const slot = localSlot(now, timeZone);
  return p.schedule.days.includes(slot.day) && slot.hour === p.schedule.hour;
}

/** Start of the next hour (after `now`) when a scheduled run is due, or null when none is set. */
export function nextRun(p: Pipeline, now: Date, timeZone: string): Date | null {
  const hour = 60 * 60 * 1000;
  const start = Math.floor(now.getTime() / hour) * hour;
  for (let i = 1; i <= 8 * 24; i++) {
    const t = new Date(start + i * hour);
    if (isDue(p, t, timeZone)) return t;
  }
  return null;
}
