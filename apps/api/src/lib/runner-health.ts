// Is the runner on the owner's computer (the "local" AI engine) around to pick
// up runs? It checks in every ~20 seconds while it's open (K.localSeen).

/** A run waiting this long for a runner that hasn't checked in is stuck. */
export const RUNNER_WAIT_MS = 10 * 60 * 1000;
/** A runner gone this long won't pick up a scheduled run in time: the cron skips it instead. */
export const RUNNER_GONE_MS = 24 * 60 * 60 * 1000;

/** True when the runner hasn't checked in within `ms` (or never has). */
export function runnerAway(lastSeen: string | null | undefined, now: number, ms: number): boolean {
  const seen = lastSeen ? Date.parse(lastSeen) : NaN;
  return !Number.isFinite(seen) || now - seen > ms;
}

export type RunnerProblem = "waiting" | "scheduled" | null;

/**
 * Why runs can't start, for Today. "waiting": a run is queued and the runner
 * hasn't been seen for 10 minutes. "scheduled": a schedule or top-up is on and
 * the runner has been gone for a day (unless routines take over when it's offline).
 */
export function runnerProblem(input: {
  engine: string | null;
  lastSeen: string | null;
  now: number;
  waitingRuns: number;
  scheduled: boolean;
  fallbackReady: boolean;
}): RunnerProblem {
  if (input.engine !== "local") return null;
  if (input.waitingRuns > 0 && runnerAway(input.lastSeen, input.now, RUNNER_WAIT_MS)) return "waiting";
  if (input.scheduled && !input.fallbackReady && runnerAway(input.lastSeen, input.now, RUNNER_GONE_MS)) return "scheduled";
  return null;
}
