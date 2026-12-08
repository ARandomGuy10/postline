import { isDue, readPipeline } from "@postline/shared";
import type { Env } from "./env";
import { scheduledProjects } from "./db/projects";
import { startRun, timeOutStaleRuns } from "./db/runs";

// Hourly (minute 7). Times out runs nobody picked up, then starts the research
// runs whose project schedule is due this hour. Scheduler sync and top-up
// arrive with the scheduler adapters.
export async function cron(env: Env, now = new Date()): Promise<void> {
  const count = await timeOutStaleRuns(env.DB, now.getTime());
  if (count) console.log(JSON.stringify({ event: "runs_timed_out", count }));
  await startScheduledRuns(env, now);
}

export async function startScheduledRuns(env: Env, now = new Date()): Promise<number> {
  let started = 0;
  for (const p of await scheduledProjects(env.DB)) {
    const pipeline = readPipeline(p.pipeline_json);
    if (!isDue(pipeline, now, env.DISPLAY_TZ || "UTC")) continue;
    try {
      // startRun refuses (409) while a run for this project is still going, so a retry of the cron can't double up.
      await startRun(env, {
        workspaceId: p.workspace_id,
        projectId: p.id,
        kind: "create",
        requestedBy: "schedule",
        payload: { count: pipeline.draftsPerRun, focus: pipeline.focus || null },
      });
      started++;
    } catch (err) {
      console.log(JSON.stringify({ event: "scheduled_run_skipped", project: p.id, reason: err instanceof Error ? err.message : String(err) }));
    }
  }
  return started;
}
