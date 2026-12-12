import { draftFormats, isDue, localSlot, readPipelines } from "@postline/shared";
import { runPayload } from "./lib/pipeline-run";
import { runOutboxes } from "./lib/outbox";
import type { Env } from "./env";
import { daysCovered, projectBy, scheduledProjects } from "./db/projects";
import { createRunSince, logSkippedRun, logSkippedWeekly, startRun, timeOutStaleRuns } from "./db/runs";
import { projectsReadyToLearn, weeklyRunSince } from "./db/learnings";
import { fallbackReady, publicConfig, workspaceTimeZone, type PublicConfig } from "./lib/config";
import { RUNNER_GONE_MS, runnerAway } from "./lib/runner-health";
import { pruneOAuth } from "./db/oauth";
import { pruneMedia } from "./lib/media";

// Hourly (minute 7). Times out runs nobody picked up, then starts the research
// runs whose pipeline schedule is due this hour (each of a project's pipelines on its own), or whose calendar has fewer
// days covered than the pipeline asks to keep. Then the outbox sends approved
// posts to the scheduler and marks sent ones posted (where switched on).
export async function cron(env: Env, now = new Date()): Promise<void> {
  const count = await timeOutStaleRuns(env.DB, now.getTime());
  if (count) console.log(JSON.stringify({ event: "runs_timed_out", count }));
  await startScheduledRuns(env, now);
  await startWeeklyReviews(env, now).catch((err) => console.log(JSON.stringify({ event: "weekly_failed", reason: err instanceof Error ? err.message : String(err) })));
  await runOutboxes(env).catch((err) => console.log(JSON.stringify({ event: "outbox_failed", reason: err instanceof Error ? err.message : String(err) })));
  await pruneOAuth(env.DB, now).catch(() => undefined);
  const pruned = await pruneMedia(env, now).catch(() => 0);
  if (pruned) console.log(JSON.stringify({ event: "media_pruned", count: pruned }));
}

/**
 * Where a scheduled run of this workspace goes. With the local engine and a
 * runner not seen for a day, a queued run would only time out 2 hours later:
 * hand it to routines when the owner allowed that, otherwise skip it.
 */
type Route = { engine?: "routines" } | { skip: string };
function routeFor(config: PublicConfig, now: Date, tz: string): Route {
  if (config.ai.engine !== "local" || !runnerAway(config.ai.localSeen, now.getTime(), RUNNER_GONE_MS)) return {};
  if (fallbackReady(config)) return { engine: "routines" };
  const seen = config.ai.localSeen ? `since ${seenDay(config.ai.localSeen, tz)}` : "yet";
  return { skip: `Skipped: the runner on your computer hasn't checked in ${seen}. Start the runner, or switch engine in Settings` };
}

/** "7 Dec" in the display timezone. */
export const seenDay = (iso: string, tz: string) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, day: "numeric", month: "short" }).format(Date.parse(iso));

export async function startScheduledRuns(env: Env, now = new Date()): Promise<number> {
  let started = 0;
  const routes = new Map<string, Route>();
  // Each workspace schedules in its own time zone; read it once per workspace.
  const zones = new Map<string, Promise<string>>();
  const zoneOf = (ws: string) => zones.get(ws) ?? zones.set(ws, workspaceTimeZone(env, ws)).get(ws)!;
  for (const p of await scheduledProjects(env.DB)) {
    const tz = await zoneOf(p.workspace_id);
    for (const pipeline of readPipelines(p.pipeline_json)) {
      const due = pipeline.schedule.enabled && isDue(pipeline, now, tz);
      const low = pipeline.keepDays > 0 && (await daysCovered(env.DB, p.workspace_id, p.id, { id: pipeline.id, formats: draftFormats(pipeline) }, now)) < pipeline.keepDays;
      if (!due && !low) continue;
      // A top-up runs at most twice a day, so an empty calendar doesn't start a run every hour.
      if (!due && (await createRunSince(env.DB, p.id, pipeline.id, new Date(now.getTime() - 12 * 60 * 60 * 1000)))) continue;
      if (!routes.has(p.workspace_id)) routes.set(p.workspace_id, routeFor(await publicConfig(env, p.workspace_id), now, tz));
      const route = routes.get(p.workspace_id)!;
      if ("skip" in route) {
        // Logged once per due hour, even if the cron runs twice.
        if (await createRunSince(env.DB, p.id, pipeline.id, new Date(now.getTime() - 60 * 60 * 1000))) continue;
        await logSkippedRun(env.DB, p.workspace_id, p.id, pipeline.id, route.skip, now);
        console.log(JSON.stringify({ event: "scheduled_run_skipped", project: p.id, pipeline: pipeline.id, pipelineName: pipeline.name, reason: "runner_offline" }));
        continue;
      }
      try {
        // startRun refuses (409) while a run of this pipeline is still going, so a retry of the cron can't double up.
        await startRun(env, {
          workspaceId: p.workspace_id,
          projectId: p.id,
          kind: "create",
          requestedBy: "schedule",
          ...route,
          payload: await runPayload(env.DB, p.workspace_id, await projectBy(env.DB, p.workspace_id, p.id), { pipelineId: pipeline.id }),
        });
        started++;
      } catch (err) {
        console.log(JSON.stringify({ event: "scheduled_run_skipped", project: p.id, pipeline: pipeline.id, reason: err instanceof Error ? err.message : String(err) }));
      }
    }
  }
  return started;
}

/** The weekly review runs Saturdays at 09:00 in the workspace's time zone. */
export const WEEKLY_SLOT = { day: "sat", hour: 9 } as const;

/**
 * Where a weekly review of this workspace goes: the engine it uses, or why it
 * can't run (said on Today as a failed weekly run). Null: no engine chosen yet.
 */
type WeeklyRoute = { engine?: "routines" } | { skip: string } | null;
export function weeklyRouteFor(config: PublicConfig, now: Date, tz: string): WeeklyRoute {
  const weeklyRoutine = !!config.ai.routines.weekly.id && config.ai.routines.weekly.hasToken;
  switch (config.ai.engine) {
    case "anthropic":
      return config.ai.hasKey ? {} : { skip: "Weekly learnings skipped: add your Anthropic API key in Settings" };
    case "routines":
      return weeklyRoutine ? {} : { skip: "Weekly learnings skipped: set up the weekly routine (its id and token) in Settings, or switch engine" };
    case "local": {
      if (!runnerAway(config.ai.localSeen, now.getTime(), RUNNER_GONE_MS)) return {};
      if (config.ai.offlineFallback && weeklyRoutine) return { engine: "routines" };
      const seen = config.ai.localSeen ? `since ${seenDay(config.ai.localSeen, tz)}` : "yet";
      return { skip: `Weekly learnings skipped: the runner on your computer hasn't checked in ${seen}. Start it, or switch engine in Settings` };
    }
    default:
      return null;
  }
}

/** Saturday 09:00: a weekly review for each project with at least 5 posted posts with numbers. */
export async function startWeeklyReviews(env: Env, now = new Date()): Promise<number> {
  let started = 0;
  const routes = new Map<string, WeeklyRoute>();
  const zones = new Map<string, string>();
  for (const p of await projectsReadyToLearn(env.DB)) {
    if (!zones.has(p.workspace_id)) zones.set(p.workspace_id, await workspaceTimeZone(env, p.workspace_id));
    const tz = zones.get(p.workspace_id)!;
    const slot = localSlot(now, tz);
    if (slot.day !== WEEKLY_SLOT.day || slot.hour !== WEEKLY_SLOT.hour) continue;
    // Once a week, even if the cron runs twice in the hour.
    if (await weeklyRunSince(env.DB, p.workspace_id, p.id, new Date(now.getTime() - 6 * 86_400_000))) continue;
    if (!routes.has(p.workspace_id)) routes.set(p.workspace_id, weeklyRouteFor(await publicConfig(env, p.workspace_id), now, tz));
    const route = routes.get(p.workspace_id);
    if (!route) continue;
    if ("skip" in route) {
      await logSkippedWeekly(env.DB, p.workspace_id, p.id, route.skip, now);
      console.log(JSON.stringify({ event: "weekly_skipped", project: p.id, reason: route.skip }));
      continue;
    }
    try {
      await startRun(env, { workspaceId: p.workspace_id, projectId: p.id, kind: "weekly", requestedBy: "schedule", ...route, payload: {} });
      started++;
    } catch (err) {
      console.log(JSON.stringify({ event: "weekly_skipped", project: p.id, reason: err instanceof Error ? err.message : String(err) }));
    }
  }
  return started;
}
