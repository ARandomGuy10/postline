// Turns a run's raw log (what the runner saw Claude do) into the live run view:
// which pipeline stage it is in, what each stage has done so far, and a readable feed.
// The runner only knows tool calls, so stages are inferred from them: web searches and
// page reads are Research, POST /agent/posts is Write, /score is Score, the end is Review.
import { STEP_INFO, type StepKind, type StepType } from "@postline/shared";
import type { Run, RunEvent, RunPost } from "./api";

export const RUN_STAGES = [
  { key: "connect", label: "Connect", verb: "Connecting" },
  { key: "research", label: "Research", verb: "Researching" },
  { key: "write", label: "Write", verb: "Writing" },
  { key: "score", label: "Score", verb: "Scoring" },
  { key: "review", label: "Review", verb: "Waiting for you" },
] as const;

export type ItemKind = "connect" | "search" | "page" | "draft" | "score" | "note" | "error" | "done";
export interface LiveItem {
  seq: number;
  at: string;
  kind: ItemKind;
  stage: number;
  text: string;
  sub?: string;
  score?: number;
  pass?: boolean;
  /** Which search, draft or score this is (0-based, per kind), so a visual can give each its own slot. */
  index?: number;
  /** The run step this belongs to, when Claude reported it; the feed groups by it. */
  head?: string;
}
export interface StageView {
  state: "done" | "now" | "todo";
  status: string;
  secs: number | null;
}
/** One row of the live rail when the run carries its pipeline: Connect, the run's own steps, then Review. */
export interface RailStep extends StageView {
  key: string;
  label: string;
  kind: StepKind | "connect";
}
export interface RunView {
  stage: number;
  frac: number;
  going: boolean;
  failed: boolean;
  elapsed: number;
  stages: StageView[];
  /** What the run is doing now, in a few words: the reported step's name, or the stage's verb. */
  nowLabel: string;
  /** The run's own pipeline steps, or null for runs started before pipelines (the rail then shows the five stages). */
  rail: RailStep[] | null;
  counts: { searches: number; pages: number; drafts: number; scored: number; passed: number; target: number };
  items: LiveItem[];
  sources: string[];
  drafts: { hook: string; score: number | null; pass: boolean | null }[];
}

const host = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url.slice(0, 60);
  }
};
const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** One raw event as a feed item, or null for bookkeeping calls nobody needs to see. */
export function classify(e: RunEvent, current: number): LiveItem | null {
  const base = { seq: e.seq, at: e.at };
  switch (e.type) {
    case "search":
      return { ...base, kind: "search", stage: 1, text: clip(e.text.replace(/^Searched:\s*/, ""), 120) };
    case "fetch":
      return { ...base, kind: "page", stage: 1, text: host(e.text.replace(/^Read:\s*/, "").trim()) };
    case "api": {
      const t = e.text;
      if (/\/agent\/posts\/[^/\s"']+\/score/.test(t)) return { ...base, kind: "score", stage: 3, text: "Scored a draft" };
      if (/\/agent\/posts\/[^/\s"']+/.test(t) && /PATCH/.test(t)) return { ...base, kind: "draft", stage: 2, text: "Rewrote a sent-back draft" };
      if (/\/agent\/posts\b/.test(t) && /POST/.test(t)) return { ...base, kind: "draft", stage: 2, text: "Wrote a draft" };
      if (/\/agent\/context/.test(t)) return { ...base, kind: "connect", stage: 0, text: "Loaded your rules, past posts and learnings" };
      return null;
    }
    case "error":
      return { ...base, kind: "error", stage: current, text: clip(e.text, 200) };
    case "result":
      return { ...base, kind: "done", stage: 4, text: clip(e.text, 200) };
    case "note":
      return e.text.trim() ? { ...base, kind: "note", stage: current, text: clip(e.text.trim(), 180) } : null;
    default:
      return null;
  }
}

const secsBetween = (a: string, b: string | number) => Math.max(0, ((typeof b === "number" ? b : new Date(b).getTime()) - new Date(a).getTime()) / 1000);

export function deriveRun(run: Run, events: RunEvent[], posts: RunPost[], o: { threshold: number; target: number; now?: number }): RunView {
  const now = o.now ?? Date.now();
  const going = run.status === "requested" || run.status === "running";
  const failed = run.status === "failed";
  const items: LiveItem[] = [];
  const started: (string | null)[] = [run.started_at, null, null, null, null];
  let stage = 0;
  for (const e of events) {
    const it = classify(e, stage);
    if (!it) continue;
    if (it.kind === "done" && going) it.stage = stage; // a result line mid-run is a sub-task finishing
    if (it.stage > stage && it.kind !== "error") {
      for (let k = stage + 1; k <= it.stage; k++) started[k] ??= it.at;
      stage = it.stage;
    }
    items.push(it);
  }
  if (run.status === "done") {
    stage = 4;
    started[4] ??= run.finished_at ?? items.at(-1)?.at ?? run.started_at;
  }

  // Attach hooks and scores: the k-th draft event is the k-th post written, the k-th score the k-th post scored.
  const written = [...posts].sort((a, b) => a.created_at.localeCompare(b.created_at));
  const scoredPosts = written.filter((p) => p.score != null).sort((a, b) => a.updated_at.localeCompare(b.updated_at));
  let wi = 0, si = 0;
  const seen: Partial<Record<ItemKind, number>> = {};
  for (const it of items) {
    it.index = seen[it.kind] ?? 0;
    seen[it.kind] = it.index + 1;
    if (it.kind === "draft" && it.text === "Wrote a draft" && written[wi]) it.sub = clip(written[wi++]!.hook, 120);
    if (it.kind === "score" && scoredPosts[si]) {
      const p = scoredPosts[si++]!;
      it.score = p.score!;
      it.pass = p.score! >= o.threshold;
      it.text = it.pass ? "Draft clears your bar" : "Draft is under your bar";
      it.sub = clip(p.hook, 120);
    }
  }

  const searches = items.filter((i) => i.kind === "search").length;
  const pages = items.filter((i) => i.kind === "page").length;
  const drafts = Math.max(items.filter((i) => i.kind === "draft" && i.text === "Wrote a draft").length, written.length);
  const scored = Math.max(items.filter((i) => i.kind === "score").length, scoredPosts.length);
  const passed = written.filter((p) => p.score != null && p.score >= o.threshold).length;
  const target = Math.max(o.target, drafts);

  const status = [
    stage > 0 ? "Rules, past posts and learnings loaded" : run.status === "requested" ? "Waiting for Claude to pick it up" : "Loading your project",
    `${plural(searches, "search", "searches")}, ${plural(pages, "page")} read`,
    `${drafts} of ${target} drafts written`,
    `${scored} of ${drafts} scored against your bar of ${o.threshold}`,
    failed ? "Stopped before the end" : `${plural(passed, "draft")} waiting for you`,
  ];
  const NEXT = ["", "Search the web for your topics", `Write ${target} drafts in your voice`, "Score each draft", "You approve or edit"];
  const end = run.finished_at ? new Date(run.finished_at).getTime() : now;
  const stages: StageView[] = RUN_STAGES.map((_, i) => {
    const state = i < stage ? "done" : i === stage ? "now" : "todo";
    const from = started[i];
    const to = started[i + 1];
    const secs = !from ? null : state === "done" ? (to ? secsBetween(from, to) : null) : i === 4 ? null : secsBetween(from, end);
    return { state, status: state === "todo" ? NEXT[i]! : status[i]!, secs };
  });
  const rail = buildRail(run, events, items, { stage, going, failed, end, status, stages });

  const frac = [run.status === "requested" ? 0.1 : 0.5, Math.min(1, (searches + pages) / 8), drafts / Math.max(1, target), scored / Math.max(1, drafts), 1][stage]!;

  return {
    stage,
    frac: Math.min(1, frac),
    going,
    failed,
    elapsed: secsBetween(run.started_at, end),
    stages,
    rail,
    nowLabel: (rail?.some((r) => r.key !== "connect" && r.key !== "review" && r.state === "now" && r.secs != null && events.some((e) => e.step === r.key)) && rail.find((r) => r.state === "now")?.label) || RUN_STAGES[stage]!.verb,
    counts: { searches, pages, drafts, scored, passed, target },
    items,
    sources: items.filter((i) => i.kind === "search").map((i) => i.text),
    drafts: written.map((p) => ({ hook: p.hook, score: p.score, pass: p.score == null ? null : p.score >= o.threshold })),
  };
}

// Which coarse stage a step's work shows up in. Ideas happen before the first draft is posted, so they count as research.
const COARSE: Record<StepKind, number> = { research: 1, ideas: 1, create: 2, check: 3, you: 4, publish: 4 };

/** A step of the run; `who` and `leg` are set for runs in several sessions, where Postline runs some checks itself. */
interface RunStepRef { id: string; type: StepType; name: string; who?: "claude" | "postline"; leg?: number }

function runStepsOf(run: Run): RunStepRef[] | null {
  try {
    const steps = run.input_json ? (JSON.parse(run.input_json) as { steps?: unknown }).steps : null;
    return Array.isArray(steps) && steps.length ? (steps as RunStepRef[]).filter((x) => x.type in STEP_INFO) : null;
  } catch {
    return null;
  }
}

/**
 * The rail for a run that carries its pipeline. When Claude reports steps, the rail follows the
 * reports exactly; otherwise each step lights up with the coarse stage its kind belongs to.
 */
function buildRail(
  run: Run,
  events: RunEvent[],
  items: LiveItem[],
  c: { stage: number; going: boolean; failed: boolean; end: number; status: string[]; stages: StageView[] },
): RailStep[] | null {
  const steps = runStepsOf(run);
  if (!steps) return null;
  const firstAt = new Map<string, string>();
  for (const e of events) if (e.step && !firstAt.has(e.step) && steps.some((s) => s.id === e.step)) firstAt.set(e.step, e.at);
  const reported = firstAt.size > 0;
  const lastReported = reported ? steps.reduce((acc, s, i) => (firstAt.has(s.id) ? i : acc), -1) : -1;

  // Feed headings follow the reported step.
  if (reported) {
    const bySeq = new Map(events.map((e) => [e.seq, e.step]));
    let cur: string | undefined;
    for (const it of items) {
      const st = bySeq.get(it.seq);
      if (st) cur = steps.find((s) => s.id === st)?.name ?? cur;
      if (cur && it.stage > 0 && it.stage < 4) it.head = cur;
    }
    // The heading already says which step started, so the "Starting ..." report itself is dropped.
    for (let k = items.length - 1; k >= 0; k--) if (bySeq.get(items[k]!.seq) && /^Starting\b/.test(items[k]!.text)) items.splice(k, 1);
  }

  const finished = run.status === "done";
  // What each leg Postline ran found, from the run's legs: shown on its checks in place of counts.
  let legSummary = new Map<number, string>();
  try {
    const legs = (JSON.parse(run.input_json ?? "{}") as { legs?: { n: number; summary?: string }[] }).legs;
    legSummary = new Map((legs ?? []).filter((l) => l.summary).map((l) => [l.n, l.summary!]));
  } catch {
    // no legs
  }
  const body: RailStep[] = steps.map((s, i) => {
    const kind = STEP_INFO[s.type].kind;
    const coarse = COARSE[kind];
    let state: StageView["state"];
    if (finished) state = "done";
    else if (reported) state = i < lastReported ? "done" : i === lastReported ? "now" : "todo";
    else state = coarse < c.stage ? "done" : coarse === c.stage ? "now" : "todo";
    const from = firstAt.get(s.id);
    const next = steps.slice(i + 1).map((x) => firstAt.get(x.id)).find(Boolean);
    const secs = from ? ((next ? new Date(next).getTime() : state === "now" ? c.end : new Date(from).getTime()) - new Date(from).getTime()) / 1000 : (c.stages[coarse]?.secs ?? null);
    // Only research, writing and scoring have counts of their own; other steps say what they do.
    const counted = kind === "research" || kind === "create" || kind === "check";
    const status =
      s.who === "postline"
        ? state === "todo" ? "Runs in Postline" : (s.leg !== undefined && legSummary.get(s.leg)) || "Ran in Postline"
        : state === "todo" || !counted ? STEP_INFO[s.type].desc : c.status[coarse] ?? "";
    const time = state === "todo" ? null : reported ? (from ? Math.max(0, secs ?? 0) : null) : state === "now" ? secs : null;
    return { key: s.id, label: s.name, kind, state, status, secs: time };
  });
  const connect: RailStep = { key: "connect", label: "Connect", kind: "connect", ...c.stages[0]! };
  if (reported && connect.state === "now") connect.state = "done";
  const review: RailStep = { key: "review", label: "Your review", kind: "you", ...c.stages[4]! };
  return [connect, ...body, review];
}

/** "0:42", "12:05", "1:02:10" */
export function fmtClock(secs: number): string {
  const s = Math.floor(secs), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`;
}
