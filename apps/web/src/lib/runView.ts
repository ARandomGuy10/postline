// Turns a run's raw log (what the runner saw Claude do) into the live run view:
// which pipeline stage it is in, what each stage has done so far, and a readable feed.
// The runner only knows tool calls, so stages are inferred from them: web searches and
// page reads are Research, POST /agent/posts is Write, /score is Score, the end is Review.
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
}
export interface StageView {
  state: "done" | "now" | "todo";
  status: string;
  secs: number | null;
}
export interface RunView {
  stage: number;
  frac: number;
  going: boolean;
  failed: boolean;
  elapsed: number;
  stages: StageView[];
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
  const frac = [run.status === "requested" ? 0.1 : 0.5, Math.min(1, (searches + pages) / 8), drafts / Math.max(1, target), scored / Math.max(1, drafts), 1][stage]!;

  return {
    stage,
    frac: Math.min(1, frac),
    going,
    failed,
    elapsed: secsBetween(run.started_at, end),
    stages,
    counts: { searches, pages, drafts, scored, passed, target },
    items,
    sources: items.filter((i) => i.kind === "search").map((i) => i.text),
    drafts: written.map((p) => ({ hook: p.hook, score: p.score, pass: p.score == null ? null : p.score >= o.threshold })),
  };
}

/** "0:42", "12:05", "1:02:10" */
export function fmtClock(secs: number): string {
  const s = Math.floor(secs), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`;
}
