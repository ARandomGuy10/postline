import { guardrailCheck, PLATFORMS, projectRulesSchema, slopCheck, type Platform, type PostChecks } from "@postline/shared";

// Postline's free checks on a post's text (lib, no SQL): the guardrails a rule
// can check and the slop check, stored as posts.checks_json so a post written by
// hand shows the same warnings in Review as one a pipeline made.

/** What gets sent: the body, plus each part of a thread. Each part is checked against the limit on its own. */
export function checksFor(rulesJson: string, platform: string | null, body: string, thread: string[] = []): PostChecks | null {
  const rules = projectRulesSchema.safeParse(JSON.parse(rulesJson));
  if (!rules.success) return null;
  const p = (PLATFORMS as readonly string[]).includes(platform ?? "") ? (platform as Platform) : null;
  const failures = [...new Set([body, ...thread].flatMap((t) => guardrailCheck(t, rules.data, p).failures))];
  return { rules: { passed: failures.length === 0, failures }, slop: slopCheck([body, ...thread].join("\n")) };
}
