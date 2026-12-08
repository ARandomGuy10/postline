import { describe, expect, it } from "vitest";
import type { Run, RunEvent, RunPost } from "./api";
import { deriveRun, fmtClock } from "./runView";

const run = (status: Run["status"], finished: string | null = null): Run => ({
  id: "r1", project_id: "p", kind: "create", status, session_url: null, started_at: "2026-12-08T08:00:00Z", finished_at: finished, summary: null, error: null,
});
let seq = 0;
const ev = (sec: number, type: RunEvent["type"], text: string): RunEvent => ({ seq: ++seq, at: new Date(Date.parse("2026-12-08T08:00:00Z") + sec * 1000).toISOString(), type, text });
const post = (hook: string, score: number | null, sec: number): RunPost => {
  const at = new Date(Date.parse("2026-12-08T08:00:00Z") + sec * 1000).toISOString();
  return { id: hook, hook, score, created_at: at, updated_at: at };
};
const events = [
  ev(2, "api", "Load context: curl -s https://x/agent/context?project=p"),
  ev(5, "search", "Searched: net worth by age"),
  ev(9, "fetch", "Read: https://www.reddit.com/r/fi"),
  ev(20, "api", "Save draft: curl -X POST https://x/agent/posts -d '{}'"),
  ev(30, "api", "Save draft: curl -X POST https://x/agent/posts -d '{}'"),
  ev(40, "api", "Score: curl -X POST https://x/agent/posts/01ABC/score -d '{}'"),
];
const opts = { threshold: 70, target: 2, now: Date.parse("2026-12-08T08:00:45Z") };

describe("deriveRun", () => {
  it("infers the stage from the tool calls and attaches hooks and scores", () => {
    const v = deriveRun(run("running"), events, [post("Hook A", 82, 20), post("Hook B", null, 30)], opts);
    expect(v.stage).toBe(3);
    expect(v.stages.map((s) => s.state)).toEqual(["done", "done", "done", "now", "todo"]);
    expect(v.counts).toMatchObject({ searches: 1, pages: 1, drafts: 2, scored: 1, passed: 1 });
    expect(v.items.find((i) => i.kind === "page")!.text).toBe("reddit.com");
    expect(v.items.filter((i) => i.kind === "draft").map((i) => i.sub)).toEqual(["Hook A", "Hook B"]);
    expect(v.items.find((i) => i.kind === "score")).toMatchObject({ score: 82, pass: true, text: "Draft clears your bar" });
    expect(v.stages[1]!.secs).toBe(15); // research ran from the first search (5s) to the first draft (20s)
    expect(v.frac).toBe(0.5);
  });

  it("ends in Review when the run is done, and stays put when it failed", () => {
    expect(deriveRun(run("done", "2026-12-08T08:01:00Z"), events, [], opts).stage).toBe(4);
    const f = deriveRun(run("failed", "2026-12-08T08:01:00Z"), events.slice(0, 2), [], opts);
    expect(f.stage).toBe(1);
    expect(f.failed).toBe(true);
  });

  it("waits at Connect before Claude picks the run up", () => {
    const v = deriveRun(run("requested"), [], [], opts);
    expect(v.stage).toBe(0);
    expect(v.stages[0]!.status).toBe("Waiting for Claude to pick it up");
  });

  it("formats elapsed time", () => {
    expect([fmtClock(42), fmtClock(725), fmtClock(3730)]).toEqual(["0:42", "12:05", "1:02:10"]);
  });

  it("shows the run's own steps, lit by the coarse stage until Claude reports them", () => {
    const steps = [
      { id: "web", type: "web", name: "Web research" },
      { id: "angles", type: "angles", name: "Pick angles" },
      { id: "draft", type: "draft", name: "Write drafts" },
      { id: "score", type: "score", name: "Score" },
    ];
    const r = { ...run("running"), input_json: JSON.stringify({ steps }) };
    const inferred = deriveRun(r, events.slice(0, 3), [], opts);
    expect(inferred.rail!.map((s) => [s.label, s.state])).toEqual([
      ["Connect", "done"], ["Web research", "now"], ["Pick angles", "now"], ["Write drafts", "todo"], ["Score", "todo"], ["Your review", "todo"],
    ]);
    const reported = deriveRun(r, [...events.slice(0, 3), { ...ev(12, "note", "Starting Pick angles"), step: "angles" }, ev(14, "note", "Three angles")], [], opts);
    expect(reported.rail!.map((s) => s.state)).toEqual(["done", "done", "now", "todo", "todo", "todo"]);
    expect(reported.items.at(-1)).toMatchObject({ text: "Three angles", head: "Pick angles" });
    expect(reported.items.some((i) => i.text.startsWith("Starting"))).toBe(false);
    expect(deriveRun(run("running"), events, [], opts).rail).toBeNull();
  });
});
