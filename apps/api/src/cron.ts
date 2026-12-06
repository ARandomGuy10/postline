import type { Env } from "./env";
import { timeOutStaleRuns } from "./db/runs";

// Hourly. Scheduler sync and top-up (steps 1 and 2) arrive with the scheduler adapters.
export async function cron(env: Env): Promise<void> {
  const count = await timeOutStaleRuns(env.DB);
  if (count) console.log(JSON.stringify({ event: "runs_timed_out", count }));
}
