// A quick, free check for the phrasing that makes a post read as AI-written.
// It runs anywhere (Worker, browser, tests) with no model call, and the same
// list goes into the "Slop check" step's prompt, so Claude and the app flag the
// same things. It only flags; the owner decides.

export interface SlopFlag {
  /** The words found in the post, as written. */
  match: string;
  /** Why it reads as generic, in one short line. */
  why: string;
}

const STOCK = "stock AI phrase";
const HYPE = "empty hype word";

/** Phrases, matched as whole words, case-insensitive. */
export const SLOP_PHRASES: { phrase: string; why: string }[] = [
  { phrase: "in today's fast-paced world", why: STOCK },
  { phrase: "in today's digital age", why: STOCK },
  { phrase: "in the ever-evolving", why: STOCK },
  { phrase: "ever-changing landscape", why: STOCK },
  { phrase: "let's dive in", why: STOCK },
  { phrase: "dive deep", why: STOCK },
  { phrase: "deep dive", why: STOCK },
  { phrase: "delve", why: STOCK },
  { phrase: "here's the thing", why: STOCK },
  { phrase: "let that sink in", why: STOCK },
  { phrase: "buckle up", why: STOCK },
  { phrase: "a testament to", why: STOCK },
  { phrase: "navigate the complexities", why: STOCK },
  { phrase: "harness the power", why: STOCK },
  { phrase: "unlock the power", why: STOCK },
  { phrase: "unlock your", why: STOCK },
  { phrase: "the secret sauce", why: STOCK },
  { phrase: "it's important to note", why: STOCK },
  { phrase: "in conclusion", why: STOCK },
  { phrase: "game-changer", why: HYPE },
  { phrase: "game changer", why: HYPE },
  { phrase: "revolutionize", why: HYPE },
  { phrase: "revolutionary", why: HYPE },
  { phrase: "cutting-edge", why: HYPE },
  { phrase: "seamless", why: HYPE },
  { phrase: "seamlessly", why: HYPE },
  { phrase: "supercharge", why: HYPE },
  { phrase: "elevate your", why: HYPE },
  { phrase: "leverage", why: HYPE },
  { phrase: "next level", why: HYPE },
  { phrase: "mind-blowing", why: HYPE },
];

const PATTERNS: { re: RegExp; why: string }[] = [
  { re: /(?<!it's )\bnot (?:just|only) [^.,;!?\n]{1,40}[,;]? (?:it's|it is|but)\b/i, why: "\"not just X, it's Y\" setup" },
  { re: /\bit's not (?:about )?[^.!?\n]{1,40}[.,]\s*it's\b/i, why: "\"it's not X, it's Y\" setup" },
  { re: /(?:^|\n)\s*(?:thoughts|agree|who else)\?\s*$/i, why: "engagement bait at the end" },
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PHRASE_RES = SLOP_PHRASES.map((p) => ({ re: new RegExp(`(?<![\\w-])${escape(p.phrase).replace(/'/g, "['’]")}(?![\\w-])`, "i"), why: p.why }));

/** Generic-sounding bits in a post. Empty means none found. Each kind of flag shows once. */
export function slopCheck(text: string): SlopFlag[] {
  const out: SlopFlag[] = [];
  const seen = new Set<string>();
  const add = (match: string, why: string) => {
    const key = match.toLowerCase();
    if (seen.has(key) || out.length >= 8) return;
    seen.add(key);
    out.push({ match, why });
  };
  for (const { re, why } of PHRASE_RES) {
    const m = text.match(re);
    if (m) add(m[0], why);
  }
  for (const { re, why } of PATTERNS) {
    const m = text.match(re);
    if (m) add(m[0].trim(), why);
  }
  const dashes = text.match(/—/g)?.length ?? 0;
  if (dashes >= 2) add(`${dashes} em dashes`, "people rarely type them");
  const tags = text.match(/(?:^|\s)#\w+/g)?.length ?? 0;
  if (tags > 3) add(`${tags} hashtags`, "hashtag stuffing");
  const rockets = text.match(/[🚀🔥💡✨👇]/gu)?.length ?? 0;
  if (rockets >= 2) add(`${rockets} hype emojis`, "readers skim past them");
  return out;
}

/** The same rules as a prompt line, for the Slop check step. */
export function slopBrief(): string {
  const words = SLOP_PHRASES.map((p) => `"${p.phrase}"`).join(", ");
  return `Read every draft for AI tells and rewrite them in plain words: stock phrases and hype words (${words}), "not just X, it's Y" and "it's not X, it's Y" setups, more than one em dash, lists of three adjectives, engagement bait like "Thoughts?" at the end, more than 3 hashtags and hype emojis. Swap vague claims for one concrete detail from the owner's notes or the research. If a draft has no real detail to give it, say so in its research notes with one question for the owner.`;
}
