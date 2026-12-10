import { isDue, readPipeline } from "@postline/shared";
import { runPayload } from "./lib/pipeline-run";
import { runOutboxes } from "./lib/outbox";
import type { Env } from "./env";
import { daysCovered, projectBy, scheduledProjects } from "./db/projects";
import { createRunSince, startRun, timeOutStaleRuns } from "./db/runs";
import { pruneOAuth } from "./db/oauth";
import { pruneMedia } from "./lib/media";

// Hourly (minute 7). Times out runs nobody picked up, then starts the research
// runs whose project schedule is due this hour, or whose calendar has fewer
// days covered than the pipeline asks to keep. Then the outbox sends approved
// posts to the scheduler and marks sent ones posted (where switched on).
export async function cron(env: Env, now = new Date()): Promise<void> {
  const count = await timeOutStaleRuns(env.DB, now.getTime());
  if (count) console.log(JSON.stringify({ event: "runs_timed_out", count }));
  await startScheduledRuns(env, now);
  await runOutboxes(env).catch((err) => console.log(JSON.stringify({ event: "outbox_failed", reason: err instanceof Error ? err.message : String(err) })));
  await pruneOAuth(env.DB, now).catch(() => undefined);
  const pruned = await pruneMedia(env, now).catch(() => 0);
  if (pruned) console.log(JSON.stringify({ event: "media_pruned", count: pruned }));
}

export async function startScheduledRuns(env: Env, now = new Date()): Promise<number> {
  let started = 0;
  for (const p of await scheduledProjects(env.DB)) {
    const pipeline = readPipeline(p.pipeline_json);
    const due = pipeline.schedule.enabled && isDue(pipeline, now, env.DISPLAY_TZ || "UTC");
    const low = pipeline.keepDays > 0 && (await daysCovered(env.DB, p.workspace_id, p.id, now)) < pipeline.keepDays;
    if (!due && !low) continue;
    // A top-up runs at most twice a day, so an empty calendar doesn't start a run every hour.
    if (!due && (await createRunSince(env.DB, p.id, new Date(now.getTime() - 12 * 60 * 60 * 1000)))) continue;
    try {
      // startRun refuses (409) while a run for this project is still going, so a retry of the cron can't double up.
      await startRun(env, {
        workspaceId: p.workspace_id,
        projectId: p.id,
        kind: "create",
        requestedBy: "schedule",
        payload: await runPayload(env.DB, p.workspace_id, await projectBy(env.DB, p.workspace_id, p.id)),
      });
      started++;
    } catch (err) {
      console.log(JSON.stringify({ event: "scheduled_run_skipped", project: p.id, reason: err instanceof Error ? err.message : String(err) }));
    }
  }
  return started;
}

