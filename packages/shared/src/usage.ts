import { z } from "zod";

const count = z.number().int().min(0).max(1e10);

/**
 * What a run used, when its engine reports it: Claude Code on the owner's
 * computer (the runner reads its final `result` message) or the API-key engine
 * (summed over its calls). Cloud routines don't report usage; their runs show
 * minutes only. `costUsd` is Claude Code's own estimate at API prices: on a
 * Claude plan nothing is billed per run, it only shows how heavy a run was.
 */
export const runUsageSchema = z.object({
  source: z.enum(["claude-code", "api"]),
  inputTokens: count,
  outputTokens: count,
  cacheReadTokens: count.default(0),
  cacheWriteTokens: count.default(0),
  costUsd: z.number().min(0).max(10_000).optional(),
  durationMs: z.number().int().min(0).max(7 * 86_400_000).optional(),
  turns: z.number().int().min(0).max(100_000).optional(),
  model: z.string().trim().max(80).regex(/^[\w.:@/[\]-]*$/).optional(),
});
export type RunUsage = z.infer<typeof runUsageSchema>;

/** Every token the run touched: input, output and cache reads and writes. */
export const totalTokens = (u: Pick<RunUsage, "inputTokens" | "outputTokens" | "cacheReadTokens" | "cacheWriteTokens">): number =>
  u.inputTokens + u.outputTokens + u.cacheReadTokens + u.cacheWriteTokens;

/** Reads a run's usage_json; null when missing or not readable. */
export function readRunUsage(json: string | null | undefined): RunUsage | null {
  if (!json) return null;
  try {
    const r = runUsageSchema.safeParse(JSON.parse(json));
    return r.success ? r.data : null;
  } catch {
    return null;
  }
}

/** "1.2k", "182k", "3.4M": compact token counts for the run log. */
export function fmtTokens(n: number): string {
  if (n < 1000) return String(n);
  if (n < 10_000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  if (n < 1_000_000) return `${Math.round(n / 1000)}k`;
  return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
}

/** Whole minutes between start and end, at least 1 once a run has ended. */
export function runMinutes(startedAt: string, finishedAt: string | null): number | null {
  if (!finishedAt) return null;
  return Math.max(1, Math.round((Date.parse(finishedAt) - Date.parse(startedAt)) / 60_000));
}

/** One line for a run: "14 min, 182k tokens, about $1.20 at API prices". */
export function runCostLine(run: { started_at: string; finished_at: string | null; usage_json?: string | null }): string | null {
  const parts: string[] = [];
  const u = readRunUsage(run.usage_json);
  // Claude Code's own time is better than the row's: a local run waits in the queue before it starts.
  const min = u?.durationMs ? Math.max(1, Math.round(u.durationMs / 60_000)) : runMinutes(run.started_at, run.finished_at);
  if (min !== null) parts.push(`${min} min`);
  if (u) parts.push(`${fmtTokens(totalTokens(u))} tokens`);
  if (u?.costUsd !== undefined) parts.push(u.costUsd < 0.01 ? "under $0.01 at API prices" : `about $${u.costUsd.toFixed(2)} at API prices`);
  return parts.length ? parts.join(", ") : null;
}
