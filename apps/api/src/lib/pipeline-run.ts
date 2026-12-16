import { compileLegs, compilePlan, hasLegs, runSteps, runToolset, draftsPerRun, pipelineProblems, projectRulesSchema, readPipeline, readPipelines, standingFocus, type Pipeline } from "@postline/shared";
import type { ProjectRow } from "../db/projects";
import { skillLookup } from "../db/skills";
import { ApiError } from "./errors";

/** The pipeline with its writing step set to `n` drafts, the format mix scaled to match. */
export function withDraftCount(p: Pipeline, n: number): Pipeline {
  return {
    ...p,
    steps: p.steps.map((s) => {
      if (!s.on) return s;
      if (s.type === "script") return { ...s, cfg: { ...s.cfg, perRun: n } };
      if (s.type !== "draft") return s;
      return { ...s, cfg: { ...s.cfg, perRun: n, mix: scaleMix(s.cfg.mix ?? { text: n, image: 0, video: 0 }, n) } };
    }),
  };
}

type Mix = { text: number; image: number; video: number };

/**
 * Scales a format mix to n drafts by largest remainder: each format gets its whole share, then the
 * drafts left over go to the biggest fractions, ties to text first (then image, video). So a
 * 3 text / 3 image mix tested with 1 draft writes 1 text post, never a format the project can't send.
 */
export function scaleMix(mix: Mix, n: number): Mix {
  const keys = ["text", "image", "video"] as const;
  const total = mix.text + mix.image + mix.video;
  if (!total) return { text: n, image: 0, video: 0 };
  const exact = keys.map((k) => (mix[k] / total) * n);
  const out = exact.map(Math.floor);
  let left = n - out.reduce((a, b) => a + b, 0);
  const frac = exact.map((x, i) => x - out[i]!);
  const order = [0, 1, 2].sort((a, b) => (Math.abs(frac[b]! - frac[a]!) < 1e-9 ? a - b : frac[b]! - frac[a]!));
  for (const i of order) if (left-- > 0) out[i]!++;
  return { text: out[0]!, image: out[1]!, video: out[2]! };
}

/**
 * What a research run starts with: the draft count, the focus and the plan
 * built from one of the project's pipelines (the first when none is named): its steps and the skills they follow. Refuses (409) while a step still needs
 * filling in, so a half-built pipeline never runs.
 */
export async function runPayload(db: D1Database, ws: string, project: ProjectRow, opts: { count?: number; focus?: string | null; pipelineId?: string | null } = {}) {
  const all = readPipelines(project.pipeline_json);
  if (!all.length) throw new ApiError(409, "no_pipeline", `${project.name} has no recipes yet. Make one in Recipes first`);
  if (opts.pipelineId && !all.some((p) => p.id === opts.pipelineId)) throw new ApiError(404, "not_found", "Pipeline not found");
  let pipeline = readPipeline(project.pipeline_json, opts.pipelineId);
  const rules = projectRulesSchema.parse(JSON.parse(project.rules_json));
  const skills = await skillLookup(db, ws);
  const problems = pipelineProblems(pipeline, rules, skills.has);
  if (problems.length) throw new ApiError(409, "pipeline_not_ready", `${project.name}: ${pipeline.name} isn't ready: ${problems[0]!.message}`);
  if (opts.count) pipeline = withDraftCount(pipeline, opts.count);
  const focus = opts.focus?.trim() || standingFocus(pipeline) || null;
  // makes: what the recipe ends in; posts it creates take it as their output (db/posts.ts createPost).
  const base = { pipelineId: pipeline.id, pipelineName: pipeline.name, makes: pipeline.makes, count: draftsPerRun(pipeline), focus };
  if (!hasLegs(pipeline)) return { ...base, plan: compilePlan(pipeline, project.score_threshold, skills), steps: runSteps(pipeline), toolset: runToolset(pipeline) };
  // Several sessions or checks in Postline: the run goes leg by leg (lib/run-legs.ts). It starts
  // with leg 1's plan and tools; `steps` lists every leg's steps for the live rail.
  const legs = compileLegs(pipeline, project.score_threshold, skills);
  const first = legs[0]!;
  return { ...base, plan: first.plan!, steps: legs.flatMap((l) => l.steps), toolset: first.toolset!, leg: 1, legCount: legs.length, legName: first.name, legs };
}
