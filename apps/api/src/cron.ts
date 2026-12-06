import type { Env } from "./env";

// Hourly. Scheduler sync and top-up (steps 1 and 2) arrive with the scheduler adapters.
export async function cron(env: Env): Promise<void> {
  // Step 3: a run still "requested" after 2 hours never started properly.
  const cutoff = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString();
  const res = await env.DB.prepare(
    "UPDATE runs SET status = 'failed', error = 'No response from the routine within 2 hours', finished_at = ? WHERE status = 'requested' AND started_at < ?",
  )
    .bind(new Date().toISOString(), cutoff)
    .run();
  if (res.meta.changes) console.log(JSON.stringify({ event: "runs_timed_out", count: res.meta.changes }));
}
