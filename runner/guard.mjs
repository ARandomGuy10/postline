#!/usr/bin/env node
// Postline's guard for a run on the owner's computer. The runner installs it as
// a Claude Code PreToolUse hook in the run's folder, for MCP tools and skills.
// It refuses:
//   - any connector or skill the pipeline's steps didn't pick;
//   - any connector tool that posts, publishes, schedules, sends or messages,
//     and on social, scheduler and messaging connectors anything but reading.
// Nothing reaches the public without the owner's approval in Postline.
// Exit code 2 tells Claude Code to block the call and shows Claude the reason.
//
//   node runner/guard.mjs <path to guard.json>   (stdin: the hook's JSON)

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/** How Claude Code turns a server name into the middle of mcp__<server>__<tool>, compared loosely. */
export const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");

// Servers whose whole job is posting or messaging: only reads are allowed there.
const SOCIAL = /(^|_)(buffer|postiz|hootsuite|typefully|publer|metricool|sprout|later|twitter|x|linkedin|instagram|threads|bluesky|mastodon|facebook|meta|tiktok|youtube|reddit|pinterest|discord|slack|telegram|whatsapp|gmail|outlook|email|mail|sendgrid|mailchimp|resend|twilio)(_|$)/;
const READ_VERB = /^(get|list|search|read|fetch|find|query|describe|lookup|view|count|aggregate|download|export|whoami|check|preview)(_|$)/;
// On any server: verbs that put something in front of other people.
const PUBLISH = /(^|_)(post|posts|publish|schedule|send|tweet|retweet|repost|share|reply|comment|follow|unfollow|like|dm|message|broadcast|invite|notify|email)(_|$)/;
const READ_ANY = /^(get|list|search|read|fetch|find|query|describe|lookup|view|count)(_|$)/;

/**
 * Whether a tool call may run. `policy` is { connectors: string[], skills: string[] }
 * from the run's toolset. Returns null to allow, or the reason it is blocked.
 */
export function verdict(toolName, input, policy) {
  if (toolName === "Skill") {
    const skill = String(input?.skill ?? input?.command ?? "").replace(/^\//, "");
    const allowed = (policy.skills ?? []).map(norm);
    if (!allowed.includes(norm(skill))) return `Skill "${skill}" isn't picked for any step in this Postline pipeline. Pick it on a step in Studio to use it.`;
    return null;
  }
  const m = /^mcp__(.+?)__(.+)$/.exec(toolName);
  if (!m) return null;
  const server = norm(m[1]);
  const tool = norm(m[2]);
  const allowed = (policy.connectors ?? []).map(norm);
  if (!allowed.includes(server)) return `Connector "${m[1]}" isn't picked for any step in this Postline pipeline. Pick it on a step in Studio to use it.`;
  if (SOCIAL.test(server) && !READ_VERB.test(tool)) return `Postline runs can only read from "${m[1]}". Posting, scheduling and sending happen only after the owner approves, through Postline's scheduler.`;
  if (PUBLISH.test(tool) && !READ_ANY.test(tool)) return `"${m[2]}" looks like it posts, sends or schedules. Postline runs never do that; the owner approves first.`;
  return null;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let policy = { connectors: [], skills: [] };
  try {
    policy = JSON.parse(readFileSync(process.argv[2], "utf8"));
  } catch {
    // No policy file: allow no connectors or skills at all.
  }
  let raw = "";
  process.stdin.on("data", (d) => (raw += d));
  process.stdin.on("end", () => {
    let call = {};
    try {
      call = JSON.parse(raw);
    } catch {
      process.stderr.write("Postline guard couldn't read the tool call, so it was blocked.");
      process.exit(2);
    }
    const why = verdict(call.tool_name, call.tool_input, policy);
    if (why) {
      process.stderr.write(why);
      process.exit(2);
    }
    process.exit(0);
  });
}
