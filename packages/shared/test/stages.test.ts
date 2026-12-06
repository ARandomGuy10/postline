import { describe, expect, it } from "vitest";
import { checkTransition, nextStages, STAGES, TRANSITIONS, type Actor, type Stage } from "../src/stages";

describe("stage machine", () => {
  it("lets only me approve", () => {
    expect(checkTransition("review", "approved", "me").ok).toBe(true);
    expect(checkTransition("review", "approved", "routine")).toMatchObject({ ok: false, code: "forbidden" });
    expect(checkTransition("review", "approved", "system")).toMatchObject({ ok: false, code: "forbidden" });
  });

  it("never lets a routine reach approved, scheduled or posted from any stage", () => {
    const from: (Stage | null)[] = [null, ...STAGES];
    for (const f of from) {
      for (const to of ["approved", "scheduled", "posted"] as Stage[]) {
        expect(checkTransition(f, to, "routine")).toMatchObject({ ok: false, code: "forbidden" });
      }
    }
  });

  it("has no table row that gives a routine a stage past scored", () => {
    for (const t of TRANSITIONS) {
      if (t.actors.includes("routine")) expect(["research", "draft", "scored"]).toContain(t.to);
    }
  });

  it("only reaches scheduled from approved, via system", () => {
    const into = TRANSITIONS.filter((t) => t.to === "scheduled");
    expect(into).toHaveLength(1);
    expect(into[0]).toMatchObject({ from: "approved", actors: ["system"] });
  });

  it("follows the happy path", () => {
    const path: [Stage | null, Stage, Actor][] = [
      [null, "research", "routine"],
      ["research", "draft", "routine"],
      ["draft", "scored", "routine"],
      ["scored", "review", "system"],
      ["review", "approved", "me"],
      ["approved", "scheduled", "system"],
      ["scheduled", "posted", "system"],
    ];
    for (const [f, t, a] of path) expect(checkTransition(f, t, a).ok).toBe(true);
  });

  it("requires a note to send back", () => {
    expect(checkTransition("review", "draft", "me")).toMatchObject({ ok: false, code: "note_required" });
    expect(checkTransition("review", "draft", "me", "  ")).toMatchObject({ ok: false, code: "note_required" });
    expect(checkTransition("review", "draft", "me", "Make the hook shorter").ok).toBe(true);
  });

  it("allows reject from any stage before the scheduler, but not after", () => {
    for (const f of ["research", "draft", "scored", "review", "approved"] as Stage[]) {
      expect(checkTransition(f, "archived", "me").ok).toBe(true);
    }
    expect(checkTransition("scheduled", "archived", "me").ok).toBe(false);
    expect(checkTransition("posted", "archived", "me").ok).toBe(false);
  });

  it("rejects skipping stages", () => {
    expect(checkTransition("draft", "review", "me")).toMatchObject({ ok: false, code: "invalid_transition" });
    expect(checkTransition("research", "approved", "me")).toMatchObject({ ok: false, code: "invalid_transition" });
    expect(checkTransition(null, "approved", "me")).toMatchObject({ ok: false, code: "invalid_transition" });
  });

  it("lists next stages per actor", () => {
    expect(nextStages("review", "me").sort()).toEqual(["approved", "archived", "draft"]);
    expect(nextStages("review", "routine")).toEqual([]);
    expect(nextStages("posted", "me")).toEqual([]);
  });
});
