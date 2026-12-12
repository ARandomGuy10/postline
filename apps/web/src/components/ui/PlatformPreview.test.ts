import { describe, expect, it } from "vitest";
import { foldText, threadParts } from "./PlatformPreview";

describe("foldText", () => {
  it("leaves short text alone", () => {
    expect(foldText("Short post", 125, 2)).toBeNull();
  });
  it("cuts at a word break before the limit", () => {
    const cut = foldText("one two three four five", 12, 9);
    expect(cut).toBe("one two");
  });
  it("cuts at the line limit", () => {
    expect(foldText("a\nb\nc\nd", 999, 2)).toBe("a\nb");
  });
});

describe("threadParts", () => {
  it("adds later thread parts after hook + body", () => {
    expect(threadParts({ hook: "Hook", body: "Body", format: "thread", alt_text: null, thread_json: '["two","three"]' })).toEqual(["Hook\n\nBody", "two", "three"]);
  });
  it("ignores parts on a non-thread post", () => {
    expect(threadParts({ hook: "", body: "Body", format: "text", alt_text: null, thread_json: '["two"]' })).toEqual(["Body"]);
  });
});
