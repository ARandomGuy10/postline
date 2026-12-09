import { z } from "zod";
import type { StepType } from "./pipeline";

// Skills: written know-how a pipeline step follows, like "how to write a hook"
// or "how to grade a post". A step lists skill ids in cfg.skillIds; the run
// plan names them per step and carries each one's text once, so they work on
// every AI engine (API key, routines, the runner), not only in Claude Code.
//
// Two kinds: Postline's own (BUILTIN_SKILLS, below, shipped with the app) and
// the owner's, added by pasting a SKILL.md or giving a link and stored in D1.
// A skill is only instructions. It never adds tools or rights: Postline's rules
// (no approving, scheduling or posting) always win over a skill's text.
//
// The built-in skills were written fresh for Postline. The ideas behind them
// draw on three public skill collections; see docs/CREDITS.md.

export const SKILL_NAME_MAX = 60;
export const SKILL_DESC_MAX = 200;
/** One skill's text. Long enough for a real SKILL.md, short enough to keep runs cheap. */
export const SKILL_BODY_MAX = 12_000;
/** Skills one step may use. */
export const STEP_SKILLS_MAX = 5;
/** All skill text one run carries; past this, later skills are named but not included. */
export const RUN_SKILLS_CHARS_MAX = 40_000;

/** A built-in id ("hooks") or an owner skill's ULID. */
export const skillIdSchema = z.string().regex(/^[A-Za-z0-9_-]{1,40}$/, "Not a skill id");

export interface Skill {
  id: string;
  name: string;
  /** When to use it, in one line. */
  description: string;
  body: string;
  builtIn: boolean;
  /** Where an owner skill was imported from, if from a link. */
  sourceUrl?: string | null;
}

// Strips HTML tags and control characters: a SKILL.md from a link is untrusted text.
const clean = (s: string) =>
  s
    .replace(/<[^>]*>/g, "")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();

export const skillInputSchema = z.object({
  name: z.string().max(SKILL_NAME_MAX * 4).transform(clean).pipe(z.string().min(1, "Give the skill a name").max(SKILL_NAME_MAX)),
  description: z.string().max(SKILL_DESC_MAX * 4).transform(clean).pipe(z.string().max(SKILL_DESC_MAX)).default(""),
  body: z.string().max(SKILL_BODY_MAX * 2).transform(clean).pipe(z.string().min(1, "The skill has no instructions").max(SKILL_BODY_MAX, `Keep a skill under ${SKILL_BODY_MAX.toLocaleString("en")} characters`)),
});
export type SkillInput = z.infer<typeof skillInputSchema>;

/** "linkedin-voice" -> "Linkedin voice". */
const humanName = (s: string) => {
  const t = s.replace(/[-_]+/g, " ").trim();
  return t ? t[0]!.toUpperCase() + t.slice(1) : "";
};

/**
 * Reads a SKILL.md: YAML front matter (name, description) and the body.
 * Without front matter, the first "# heading" names it. Lenient on purpose:
 * people paste skills in many shapes. Folded YAML (">" or "|") descriptions are joined.
 */
export function parseSkillMd(text: string): { name: string; description: string; body: string } {
  const src = text.replace(/\r\n?/g, "\n").replace(/^\uFEFF/, "");
  let name = "";
  let description = "";
  let body = src;
  const fm = /^---\n([\s\S]*?)\n---\n?/.exec(src);
  if (fm) {
    body = src.slice(fm[0].length);
    const lines = fm[1]!.split("\n");
    for (let i = 0; i < lines.length; i++) {
      const m = /^(name|description):\s*(.*)$/.exec(lines[i]!);
      if (!m) continue;
      let v = m[2]!.trim();
      if (v === ">" || v === "|" || v === ">-" || v === "|-" || v === "") {
        const more: string[] = [];
        while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1]!)) more.push(lines[++i]!.trim());
        v = more.join(" ");
      } else if (/^["']/.test(v) && !/["']$/.test(v.slice(1))) {
        // A quoted value continued on indented lines.
        const more: string[] = [v];
        while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1]!)) more.push(lines[++i]!.trim());
        v = more.join(" ");
      }
      v = v.replace(/^["']|["']$/g, "").trim();
      if (m[1] === "name") name = v;
      else description = v;
    }
  }
  body = body.trim();
  if (!name) {
    const h = /^#\s+(.+)$/m.exec(body);
    name = h ? h[1]!.trim() : "";
  } else if (/^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(name)) {
    name = humanName(name);
  }
  return { name: name.slice(0, SKILL_NAME_MAX), description: description.slice(0, SKILL_DESC_MAX), body };
}

/** A GitHub page link to a file becomes its raw link; other https links stay as given. */
export function rawSkillUrl(url: string): string {
  const u = new URL(url);
  if (u.hostname === "github.com") {
    const m = /^\/([^/]+)\/([^/]+)\/(?:blob|raw)\/(.+)$/.exec(u.pathname);
    if (m) return `https://raw.githubusercontent.com/${m[1]}/${m[2]}/${m[3]}`;
    // A skill folder: github.com/o/r/tree/<ref>/<dir> -> <dir>/SKILL.md
    const t = /^\/([^/]+)\/([^/]+)\/tree\/(.+?)\/?$/.exec(u.pathname);
    if (t) return `https://raw.githubusercontent.com/${t[1]}/${t[2]}/${t[3]}/SKILL.md`;
  }
  return u.toString();
}

const b = (lines: string[]) => lines.join("\n");

/** Postline's own skills. Ids are stable: pipelines store them. */
export const BUILTIN_SKILLS: Skill[] = [
  {
    id: "principles",
    name: "Attention principles",
    description: "How a reader decides to keep reading. Shapes any draft, hook or edit; apply it quietly, never as a template",
    builtIn: true,
    body: b([
      "Use these as reasons, not a format. Never name them in a post or turn them into a checklist the reader can see.",
      "",
      "1. Write to one person. Picture one reader from rules.audience and send the post to them, not to \"everyone\". Cut warm-up lines, hype and anything they already know.",
      "2. Worth it, and quick. A reader weighs what they'll get against the time it costs. Make the gain obvious in the first line and the cost feel small. A specific count (\"4 fixes\") caps the cost.",
      "3. Every line earns the next. People read a post one line at a time and can stop at any line. Ask of each line: does it make the next one necessary? If not, cut or move it.",
      "4. Open a question, then pay it. The first line leaves something the reader wants settled. Answer it, and if the post is long, open a new question before the old one closes. Never set up something you don't pay off.",
      "5. Specific beats general. Swap every vague phrase for a number, a name, a date or a thing you can see: \"45 days\" over \"a while\", \"$2,800\" over \"a lot\". Be specific about the thing, not about who the reader is.",
      "6. Simple sentences, new idea. A good idea fits in about ten words. Explain any term in the same line. If a smart 12-year-old would ask \"meaning what?\", rewrite the line.",
      "7. Pay early. Deliver the first useful or surprising fact in the first two or three lines, not just a promise of one.",
      "8. One centre. Each post has one point. A line that is interesting but doesn't serve it goes, even a good one. Short sentences (under about 10 words on average) read faster.",
      "9. Answer the doubt where it starts. Know the one objection this post raises (\"this is an ad\", \"needs a big budget\", \"I've seen this\") and settle it in a few words right where it would come up.",
      "",
      "These describe what tends to hold attention. A post that breaks one and is clearly better for it wins.",
    ]),
  },
  {
    id: "hooks",
    name: "Hook writer",
    description: "Writes three first lines from different angles, tests them and keeps the strongest",
    builtIn: true,
    body: b([
      "The first line decides whether anyone reads the rest. Write it first and spend real effort on it.",
      "",
      "1. Find the angle in the material: a result or number, a strong opinion, a common mistake, a lesson borrowed from someone named, a change over time, a confession, or an open question. No angle means the idea is weak: say so in the notes rather than dress it up.",
      "2. Write three candidates using different openings, for example:",
      "   - Proof: what was done and what came of it (\"I rewrote 30 onboarding emails. 4 lines did all the work.\")",
      "   - Disagreement: the common belief, then that it's wrong (\"Most teams track churn monthly. That's why they miss it.\")",
      "   - Mistake: a cost the reader wants to avoid (\"You're pricing by the hour. It's capping you.\")",
      "   - Borrowed lesson: something a named person or company does, tried for real",
      "   - Before and after: where it started, where it ended, in how long",
      "   - Question: one the reader answers in their head",
      "   - Confession: a real admission in plain words",
      "3. Test each: do the first three or four words pull on their own? (\"I tested 47\" pulls; \"Here's what I\" doesn't.) Is there a number, name or concrete thing in it? Would it stand alone as a short post? Does the post deliver what it promises? A hook that oversells burns trust.",
      "4. Put the strongest word first. Cut throat-clearing (\"In today's world\", \"Let me tell you\", \"Here's the thing\").",
      "5. Keep the best one. Put the other two in the draft's research notes as alternates.",
      "",
      "Vary the opening across a batch: a feed where every post opens the same way reads as a formula. Fit the hook to the platform: about 140 characters before LinkedIn's \"see more\", the first 125 on Instagram, under 100 is best on X.",
    ]),
  },
  {
    id: "grader",
    name: "Post grader",
    description: "A strict weighted grade of each draft with the three fixes that would raise it most",
    builtIn: true,
    body: b([
      "Grade like an editor who wants the post to work, not like a fan. An honest 5 is more useful than a kind 8.",
      "",
      "Score each part 1 to 10:",
      "- First line (counts for half): would the first few words stop a scroll? Specific, surprising or arguable, with no warm-up.",
      "- Specific and curious (10%): real numbers, names and moments; a question the reader wants answered.",
      "- Feeling (10%): does it provoke something (surprise, recognition, relief, disagreement)? Nothing felt, nothing shared.",
      "- Worth passing on (10%): a clear reason someone would save, send or quote it. \"Informative\" isn't one.",
      "- Sounds like the owner (10%): matches rules.persona and rules.tone and could not have come from any AI for any brand.",
      "- Takes a position (5%): something a reader can agree with hard or push back on.",
      "- Fits the platform (5%): length, line breaks, hashtag count and the habit that platform rewards (comments on LinkedIn, saves on Instagram, replies on X).",
      "",
      "Take off half a point (at most 3) for each: words where digits work (\"five\" for 5), no contractions, passive voice, filler words (really, very, just, basically, literally, actually), stock openers, more hashtags than the platform suits.",
      "",
      "Then name the three changes that would raise the grade most. For each: quote the exact line, say what it costs the post, and give the rewrite itself, not \"make it punchier\".",
      "",
      "Write the grade and the fixes in the draft's research notes. If a step asks you to rewrite, apply the fixes once and grade again. This grade is advice; the Score step's rubric still decides what reaches the owner.",
    ]),
  },
  {
    id: "repurpose",
    name: "Platform rewrite",
    description: "Turns one idea or long piece into versions written natively for each platform, not copies",
    builtIn: true,
    body: b([
      "Each platform gets a rewrite for how people read there, never the same text in a new box.",
      "",
      "1. Pull out the material first: the one main point, the 3 to 7 supporting points that could stand alone, and every concrete asset (numbers, names, quotes, stories, results). Cut spoken filler from transcripts.",
      "2. Give each version its own angle and its own first line. If the source is too thin for distinct versions, make fewer strong ones and say why in the notes.",
      "3. Platform habits:",
      "   - LinkedIn: first line within about 140 characters, short paragraphs, one idea, 800 to 1,500 characters, end on a question people can answer from experience, no link in the body.",
      "   - X: the first post carries the hook (under 100 characters is best). A thread is 4 to 7 posts, one point each, each readable alone. No hashtags. Link only at the end.",
      "   - Threads and Bluesky: conversational, shorter than LinkedIn, one point, no hashtags.",
      "   - Instagram: the caption's first 125 characters carry it; the image or carousel does the teaching; 3 to 5 specific hashtags at most.",
      "   - Short video: see the Short video script skill if picked; otherwise a 3-second hook, beats under 45 seconds, one ask at the end.",
      "4. Keep the owner's voice (rules.persona, rules.tone) in every version, and follow rules.links and rules.hashtags over these habits when they differ.",
    ]),
  },
  {
    id: "short-video",
    name: "Short video script",
    description: "A spoken script, on-screen text and shot list for reels, shorts and TikTok, under 45 seconds",
    builtIn: true,
    body: b([
      "Short video is judged in the first two seconds, then second by second.",
      "",
      "1. Hook in three layers that agree: what's on screen in the first frame, the first spoken line, and 3 to 7 words of on-screen text. It must work with the sound off.",
      "2. Get to the point fast: the first real payoff lands by about 5 to 10 seconds. The set-up is not the content.",
      "3. Write in beats: one idea per beat, a new shot or angle per beat, so the edit has places to cut. A talking head with no cutaways is the weakest choice.",
      "4. Keep a question open: before the first promise is fully paid, open the next one (around two thirds of the way in), so there's no natural place to leave.",
      "5. Spoken lines are short and plain, under about 10 words each. Read them out loud in your head; cut anything you'd stumble on.",
      "6. End with one ask that fits the goal: follow, save, or comment a keyword. Not three asks.",
      "",
      "Format, in the draft's research notes: HOOK (visual / spoken / on-screen text), then numbered BEATS (spoken line, on-screen text, shot), then CTA, then total length. Keep it under 45 seconds unless the step says otherwise.",
    ]),
  },
  {
    id: "cta",
    name: "Calls to action",
    description: "Ends each post with one ask that fits the platform and the goal, and a caption that earns it",
    builtIn: true,
    body: b([
      "1. One ask per post. Pick it from the goal: comments (an opinion question), saves (\"keep this for your next X\"), shares (\"send this to the person who...\"), clicks (only where rules.links allows a link), or follows (a reason to come back).",
      "2. Ask something people can answer from their own experience in a few words. \"What would you add?\" beats \"Thoughts?\", which beats nothing only barely.",
      "3. Earn the ask: it should follow from the post's point, not be bolted on.",
      "4. Fit the platform: LinkedIn rewards comments, Instagram saves, X replies and quotes, Facebook shares. Links go where rules.links says, often the first reply.",
      "5. Never beg (\"please like\"), never bait (\"comment YES\") unless the owner's rules ask for keyword replies, and never promise what the post or link doesn't deliver.",
    ]),
  },
];

const BUILTIN = new Map(BUILTIN_SKILLS.map((s) => [s.id, s]));
export const builtinSkill = (id: string): Skill | undefined => BUILTIN.get(id);
export const isBuiltinSkillId = (id: string): boolean => BUILTIN.has(id);

/** Built-in skills that fit a step type, shown first in the picker. */
export const SUGGESTED_SKILLS: Partial<Record<StepType, string[]>> = {
  notes: ["principles"],
  angles: ["principles", "hooks"],
  draft: ["hooks", "principles", "cta"],
  repurpose: ["repurpose", "hooks"],
  video: ["short-video", "hooks"],
  critic: ["grader", "hooks"],
  score: ["grader"],
  custom: ["principles"],
};
