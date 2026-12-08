// Turns a run's raw event log into the story the live run view tells: which
// phase Claude is in, what it is saying now, and running totals. Pure, so the
// dashboard and tests read the same thing; no engine-specific parsing elsewhere.

export type RunEventType = "note" | "search" | "fetch" | "api" | "tool" | "error" | "result";
export interface StoryEvent { seq: number; at: string; type: RunEventType; text: string }

export const RUN_PHASES = ["queue", "connect", "research", "write", "score", "done"] as const;
export type RunPhase = (typeof RUN_PHASES)[number] | "failed";

export interface RunStory {
  phase: RunPhase;
  /** What to show as the live caption: Claude's latest note, else its latest action. */
  caption: string;
  searches: number;
  pagesRead: number;
  apiCalls: number;
  draftsSaved: number;
  scored: number;
  errors: number;
  /** Hostnames Claude read, newest last, without repeats. */
  sources: string[];
  /** Hooks of the drafts Claude saved, when the call shows them. */
  drafts: string[];
}

const SCORE_CALL = /\/agent\/posts\/[^/\s"']+\/score/;
const CREATE_CALL = /\/agent\/posts(?![/\w])/;
const CONTEXT_CALL = /\/agent\/(context|projects)/;
const HOOK = /"hook"\s*:\s*"((?:[^"\\]|\\.){3,200})"/;

function host(url: string): string | null {
  try {
    return new URL(url.trim().split(/\s/)[0]!).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

function clean(text: string): string {
  const first = text.split("\n").map((l) => l.trim()).find(Boolean) ?? "";
  return first.length > 160 ? `${first.slice(0, 159)}…` : first;
}

/** One line a person can read for a step, instead of the raw command. */
export function describeEvent(e: StoryEvent): string {
  if (e.type === "api") {
    if (SCORE_CALL.test(e.text)) return "Scored a draft";
    if (CREATE_CALL.test(e.text) && /-X\s*POST|--data|-d\s/.test(e.text)) {
      const hook = HOOK.exec(e.text)?.[1];
      return hook ? `Saved a draft: ${clean(hook.replace(/\\"/g, '"'))}` : "Saved a draft";
    }
    if (CONTEXT_CALL.test(e.text)) return "Read your project rules";
    if (/\/agent\/runs/.test(e.text)) return "Reported progress";
  }
  if (e.type === "api" || e.type === "tool") {
    const label = e.text.split(": ")[0];
    return label && label !== e.text ? clean(label) : e.type === "api" ? "Called Postline" : "Ran a command";
  }
  return e.text;
}

function caption(e: StoryEvent): string {
  switch (e.type) {
    case "api":
      if (SCORE_CALL.test(e.text)) return "Scoring a draft";
      if (CREATE_CALL.test(e.text) && /-X\s*POST|--data|-d\s/.test(e.text)) return "Saving a draft";
      if (CONTEXT_CALL.test(e.text)) return "Reading your project rules";
      return clean(e.text.split(": ")[0] ?? "Talking to Postline");
    case "tool":
      return clean(e.text.split(": ")[0] ?? e.text);
    default:
      return clean(e.text);
  }
}

/**
 * @param status the run's status; "done" with nothing written is still "done" here,
 *               the caller decides whether that needs attention.
 */
export function runStory(events: StoryEvent[], status: "requested" | "running" | "done" | "failed"): RunStory {
  const s: RunStory = { phase: status === "requested" ? "queue" : "connect", caption: "", searches: 0, pagesRead: 0, apiCalls: 0, draftsSaved: 0, scored: 0, errors: 0, sources: [], drafts: [] };
  let note = "";
  let action = "";
  const bump = (p: RunPhase) => {
    if (RUN_PHASES.indexOf(p as (typeof RUN_PHASES)[number]) > RUN_PHASES.indexOf(s.phase as (typeof RUN_PHASES)[number])) s.phase = p;
  };
  for (const e of events) {
    switch (e.type) {
      case "search":
        s.searches++;
        bump("research");
        break;
      case "fetch": {
        s.pagesRead++;
        bump("research");
        const h = host(e.text.replace(/^Read:\s*/, ""));
        if (h) {
          s.sources = s.sources.filter((x) => x !== h);
          s.sources.push(h);
        }
        break;
      }
      case "api":
        s.apiCalls++;
        if (SCORE_CALL.test(e.text)) {
          s.scored++;
          bump("score");
        } else if (CREATE_CALL.test(e.text) && /-X\s*POST|--data|-d\s/.test(e.text)) {
          s.draftsSaved++;
          bump("write");
          const hook = HOOK.exec(e.text)?.[1];
          if (hook) s.drafts.push(clean(hook.replace(/\\"/g, '"')));
        } else bump("connect");
        break;
      case "error":
        s.errors++;
        break;
      case "result":
        bump("done");
        break;
    }
    if (e.type === "note") note = caption(e);
    else action = caption(e);
  }
  if (status === "done") s.phase = "done";
  if (status === "failed") s.phase = "failed";
  s.caption = events.at(-1)?.type === "note" ? note : action || note;
  return s;
}
