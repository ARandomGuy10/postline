import { z } from "zod";

// Score = sum of weighted parts (0-100) plus a pass/fail rule check.
// The routine sends the parts; the Worker recomputes the total itself and
// never trusts a total sent on its own.

export const SCORE_WEIGHTS = {
  hook: { max: 25, label: "Hook strength" },
  themeFit: { max: 20, label: "Fit with project themes" },
  formatFit: { max: 15, label: "Format fit for the platform" },
  novelty: { max: 15, label: "Novelty vs the last 30 posts" },
  pastWinners: { max: 15, label: "Similarity to past top performers" },
  clarity: { max: 10, label: "Clarity" },
} as const;

export type ScoreKey = keyof typeof SCORE_WEIGHTS;
export const SCORE_KEYS = Object.keys(SCORE_WEIGHTS) as ScoreKey[];

/** A failed rule check caps the score here, which is always below any sensible threshold. */
export const RULE_FAIL_CAP = 49;

export const scorePartSchema = z.object({
  key: z.enum(SCORE_KEYS as [ScoreKey, ...ScoreKey[]]),
  points: z.number().min(0),
  max: z.number().positive().optional(),
  reason: z.string().trim().max(300),
});

export const ruleCheckSchema = z.object({
  passed: z.boolean(),
  failures: z.array(z.string().trim().max(300)).max(20).default([]),
});

export const scoreInputSchema = z.object({
  breakdown: z.array(scorePartSchema).length(SCORE_KEYS.length),
  ruleCheck: ruleCheckSchema,
});
export type ScoreInput = z.infer<typeof scoreInputSchema>;

export interface ScoreResult {
  total: number;
  breakdown: { key: ScoreKey; label: string; points: number; max: number; reason: string }[];
  ruleCheck: { passed: boolean; failures: string[] };
}

export function computeScore(input: ScoreInput): ScoreResult {
  // Schema enforces exactly one part per key (length check + every key found below).
  const breakdown = SCORE_KEYS.map((key) => {
    const part = input.breakdown.find((p) => p.key === key);
    if (!part) throw new Error(`Missing score part: ${key}`);
    const { max, label } = SCORE_WEIGHTS[key];
    // Server-side weights win over whatever max the routine sent.
    const points = Math.round(Math.min(Math.max(part.points, 0), max));
    return { key, label, points, max, reason: part.reason };
  });
  const sum = breakdown.reduce((acc, p) => acc + p.points, 0);
  const total = input.ruleCheck.passed ? sum : Math.min(sum, RULE_FAIL_CAP);
  return { total, breakdown, ruleCheck: { passed: input.ruleCheck.passed, failures: input.ruleCheck.failures } };
}

export function passesThreshold(result: ScoreResult, threshold: number): boolean {
  return result.ruleCheck.passed && result.total >= threshold;
}
