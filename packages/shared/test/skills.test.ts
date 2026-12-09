import { describe, expect, it } from "vitest";
import { BUILTIN_SKILLS, compilePlan, DEFAULT_PIPELINE, parseSkillMd, rawSkillUrl, RUN_SKILLS_CHARS_MAX, SKILL_BODY_MAX, SUGGESTED_SKILLS, STEP_TYPES, type Pipeline } from "../src";

describe("skills", () => {
  it("reads SKILL.md front matter, including folded descriptions", () => {
    expect(parseSkillMd("---\nname: post-grader\ndescription: >\n  Grades a post\n  harshly\n---\n\n# Body\nText")).toEqual({ name: "Post grader", description: "Grades a post harshly", body: "# Body\nText" });
    expect(parseSkillMd('---\nname: "My Voice"\ndescription: "Mine"\n---\nx')).toMatchObject({ name: "My Voice", description: "Mine" });
    expect(parseSkillMd("# Hooks that work\nWrite three.")).toMatchObject({ name: "Hooks that work", description: "", body: "# Hooks that work\nWrite three." });
  });

  it("turns GitHub page links into raw links", () => {
    expect(rawSkillUrl("https://github.com/a/b/blob/main/x/SKILL.md")).toBe("https://raw.githubusercontent.com/a/b/main/x/SKILL.md");
    expect(rawSkillUrl("https://github.com/a/b/tree/main/skills/hooks")).toBe("https://raw.githubusercontent.com/a/b/main/skills/hooks/SKILL.md");
    expect(rawSkillUrl("https://example.com/s.md")).toBe("https://example.com/s.md");
  });

  it("built-in skills are short enough, unique, and suggestions point at them", () => {
    const ids = BUILTIN_SKILLS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const s of BUILTIN_SKILLS) expect(s.body.length).toBeLessThan(SKILL_BODY_MAX / 2);
    for (const t of STEP_TYPES) for (const id of SUGGESTED_SKILLS[t] ?? []) expect(ids).toContain(id);
  });

  it("the default pipeline's drafts follow hooks and principles", () => {
    const plan = compilePlan(DEFAULT_PIPELINE, 70);
    expect(plan).toContain("(follow skills: Hook writer, Attention principles)");
    expect(plan).toContain("=== Skill: Attention principles ===");
  });

  it("names but leaves out skills past the run's size budget", () => {
    const big = "x".repeat(RUN_SKILLS_CHARS_MAX - 10);
    const p: Pipeline = { ...DEFAULT_PIPELINE, steps: DEFAULT_PIPELINE.steps.map((s) => (s.type === "draft" ? { ...s, cfg: { ...s.cfg, skillIds: ["big", "hooks"] } } : s)) };
    const plan = compilePlan(p, 70, (id) => (id === "big" ? { id, name: "Big", body: big } : BUILTIN_SKILLS.find((s) => s.id === id)));
    expect(plan).toContain("=== Skill: Big ===");
    expect(plan).toContain("=== Skill: Hook writer === (left out");
  });
});
