import type { Platform, ProjectRules } from "./rules";
import { slopCheck, type SlopFlag } from "./slop";

// Free checks Postline runs itself on a post's text, with no model call: the
// project's guardrails that can be checked by rule (length, hashtags, links,
// never-say phrases written out) and the slop check. A post written by hand gets
// these instead of the Guardrail check step Claude runs in a pipeline.

export interface RuleCheckResult { passed: boolean; failures: string[] }
export interface PostChecks { rules: RuleCheckResult; slop: SlopFlag[] }

const PLATFORM_NAME: Record<Platform, string> = { x: "X", instagram: "Instagram", tiktok: "TikTok", linkedin: "LinkedIn", threads: "Threads" };

/** The project's rules a machine can check. Claude's Guardrail check step still reads the ones it can't (persona, claims). */
export function guardrailCheck(text: string, rules: Pick<ProjectRules, "banned" | "links" | "hashtags" | "platforms">, platform?: Platform | null): RuleCheckResult {
  const failures: string[] = [];
  const max = platform ? rules.platforms[platform]?.maxChars : undefined;
  if (platform && max && text.length > max) failures.push(`${text.length} characters, over ${PLATFORM_NAME[platform]}'s limit of ${max}`);
  const tags = text.match(/(?:^|\s)#[\p{L}\p{N}_]+/gu)?.length ?? 0;
  if (tags > rules.hashtags.max) failures.push(`${tags} hashtags, this project allows ${rules.hashtags.max}`);
  if (rules.links.linkPlacement !== "body" && /\bhttps?:\/\/\S+/i.test(text)) {
    failures.push(rules.links.linkPlacement === "none" ? "Has a link, and this project posts no links" : "Has a link in the post, and this project puts links in the first reply");
  }
  const lower = text.toLowerCase();
  for (const b of rules.banned) if (b.length >= 3 && lower.includes(b.toLowerCase())) failures.push(`Says "${b}", which is on the never-say list`);
  return { passed: failures.length === 0, failures };
}

export function postChecks(text: string, rules: Pick<ProjectRules, "banned" | "links" | "hashtags" | "platforms">, platform?: Platform | null): PostChecks {
  return { rules: guardrailCheck(text, rules, platform), slop: slopCheck(text) };
}

/** Formats the scheduler only sends with an image or video attached. */
export const MEDIA_FORMATS = ["image", "video", "carousel"] as const;

/** True when a post can't be sent because its format needs media and it has none. */
export const needsMedia = (format: string, mediaCount: number): boolean => (MEDIA_FORMATS as readonly string[]).includes(format) && mediaCount === 0;
