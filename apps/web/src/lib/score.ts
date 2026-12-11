import type { Post } from "./api";

export interface ScorePart { key: string; label: string; points: number; max: number; reason: string }
export interface ParsedScore { total: number; breakdown: ScorePart[]; ruleCheck: { passed: boolean; failures: string[] } }
export interface Research { angle?: string; notes?: string; sources: { title: string; url: string }[] }

export function parseScore(post: Pick<Post, "score_json">): ParsedScore | null {
  if (!post.score_json) return null;
  try { return JSON.parse(post.score_json) as ParsedScore; } catch { return null; }
}

/**
 * The rule check to show: Claude's from the score when the post was scored,
 * else Postline's own free check (a post written by hand has no score).
 */
export function ruleCheckOf(post: Pick<Post, "score_json" | "checks_json">): ParsedScore["ruleCheck"] | null {
  const scored = parseScore(post)?.ruleCheck;
  if (scored) return scored;
  if (!post.checks_json) return null;
  try { return (JSON.parse(post.checks_json) as { rules?: ParsedScore["ruleCheck"] }).rules ?? null; } catch { return null; }
}

export function parseResearch(post: Pick<Post, "research_json">): Research {
  if (!post.research_json) return { sources: [] };
  try {
    const r = JSON.parse(post.research_json) as Partial<Research>;
    return { ...r, sources: r.sources ?? [] };
  } catch { return { sources: [] }; }
}

/** One word for the score against the project's bar. */
export function verdict(score: number, bar: number): string {
  if (score >= bar + 15) return "Strong";
  if (score >= bar) return "Good";
  if (score >= bar - 10) return "Close";
  return "Weak";
}

/** The weakest part relative to its max: the one tip worth showing. */
export function weakestPart(s: ParsedScore): ScorePart | null {
  return [...s.breakdown].sort((a, b) => a.points / a.max - b.points / b.max)[0] ?? null;
}
