import { compilePlan, runSteps, runToolset, draftsPerRun, pipelineProblems, projectRulesSchema, readPipeline, standingFocus, type Pipeline } from "@postline/shared";
import type { ProjectRow } from "../db/projects";
import { ApiError } from "./errors";

/** The pipeline with its writing step set to `n` drafts, the format mix scaled to match. */
export function withDraftCount(p: Pipeline, n: number): Pipeline {
  return {
    ...p,
    steps: p.steps.map((s) => {
      if (s.type !== "draft" || !s.on) return s;
      const mix = s.cfg.mix ?? { text: n, image: 0, video: 0 };
      const total = mix.text + mix.image + mix.video || 1;
      const image = Math.round((mix.image / total) * n);
      const video = Math.min(n - image, Math.round((mix.video / total) * n));
      return { ...s, cfg: { ...s.cfg, perRun: n, mix: { text: n - image - video, image, video } } };
    }),
  };
}

/**
 * What a research run starts with: the draft count, the focus and the plan
 * built from the project's steps. Refuses (409) while a step still needs
 * filling in, so a half-built pipeline never runs.
 */
export function runPayload(project: ProjectRow, opts: { count?: number; focus?: string | null } = {}) {
  let pipeline = readPipeline(project.pipeline_json);
  const rules = projectRulesSchema.parse(JSON.parse(project.rules_json));
  const problems = pipelineProblems(pipeline, rules);
  if (problems.length) throw new ApiError(409, "pipeline_not_ready", `${project.name}'s pipeline isn't ready: ${problems[0]!.message}`);
  if (opts.count) pipeline = withDraftCount(pipeline, opts.count);
  const focus = opts.focus?.trim() || standingFocus(pipeline) || null;
  return { count: draftsPerRun(pipeline), focus, plan: compilePlan(pipeline, project.score_threshold), steps: runSteps(pipeline), toolset: runToolset(pipeline) };
}
