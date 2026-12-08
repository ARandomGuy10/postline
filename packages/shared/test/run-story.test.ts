import { describe, expect, it } from "vitest";
import { describeEvent, runStory, type StoryEvent } from "../src/run-story";

let seq = 0;
const ev = (type: StoryEvent["type"], text: string): StoryEvent => ({ seq: ++seq, at: "2026-12-07T22:00:00Z", type, text });

describe("runStory", () => {
  it("waits in the queue until something happens", () => {
    expect(runStory([], "requested").phase).toBe("queue");
    expect(runStory([], "running").phase).toBe("connect");
  });

  it("walks through the phases and counts what Claude did", () => {
    const events = [
      ev("api", 'Read project rules: curl -s "$POSTLINE_API/agent/context?project=p1"'),
      ev("search", "Searched: ECB rate decision"),
      ev("fetch", "Read: https://www.ecb.europa.eu/press/pr/2026"),
      ev("fetch", "Read: https://ft.com/a"),
      ev("fetch", "Read: https://ecb.europa.eu/other"),
      ev("note", "Picked 6 angles"),
      ev("api", `Save draft: curl -s -X POST "$POSTLINE_API/agent/posts" -d '{"hook":"Savings rate beats returns","body":"x"}'`),
      ev("api", `Score: curl -s -X POST "$POSTLINE_API/agent/posts/01ABC/score" -d '{}'`),
    ];
    const s = runStory(events, "running");
    expect(s.phase).toBe("score");
    expect(s).toMatchObject({ searches: 1, pagesRead: 3, apiCalls: 3, draftsSaved: 1, scored: 1, errors: 0 });
    expect(s.sources).toEqual(["ft.com", "ecb.europa.eu"]);
    expect(s.drafts).toEqual(["Savings rate beats returns"]);
    expect(s.caption).toBe("Scoring a draft");
  });

  it("never moves backwards when Claude researches again after writing", () => {
    const s = runStory([ev("api", `x: curl -X POST "$POSTLINE_API/agent/posts" -d '{}'`), ev("search", "Searched: more")], "running");
    expect(s.phase).toBe("write");
    expect(s.caption).toBe("Searched: more");
  });

  it("shows Claude's latest note when it is the newest event", () => {
    expect(runStory([ev("search", "Searched: a"), ev("note", "Now writing\nmore lines")], "running").caption).toBe("Now writing");
  });

  it("follows the run's final status", () => {
    expect(runStory([ev("search", "Searched: a")], "done").phase).toBe("done");
    const f = runStory([ev("error", "403 forbidden")], "failed");
    expect(f.phase).toBe("failed");
    expect(f.errors).toBe(1);
  });
});

describe("describeEvent", () => {
  it("turns Postline calls into plain words", () => {
    expect(describeEvent(ev("api", `Save: curl -X POST "$POSTLINE_API/agent/posts" -d '{"hook":"Hi there"}'`))).toBe("Saved a draft: Hi there");
    expect(describeEvent(ev("api", `curl "$POSTLINE_API/agent/context?project=p"`))).toBe("Read your project rules");
    expect(describeEvent(ev("api", `Mark run running: curl -X PATCH "$POSTLINE_API/agent/runs/1"`))).toBe("Reported progress");
    expect(describeEvent(ev("tool", "Count words: wc -w"))).toBe("Count words");
    expect(describeEvent(ev("search", "Searched: x"))).toBe("Searched: x");
  });
});
