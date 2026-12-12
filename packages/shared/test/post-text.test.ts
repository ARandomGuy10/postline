import { describe, expect, it } from "vitest";
import { postText } from "../src/post-text";

describe("postText", () => {
  it("is the body when the body already starts with the hook", () => {
    expect(postText({ hook: "Big news", body: "Big news\n\nMore here" })).toBe("Big news\n\nMore here");
    expect(postText({ hook: " Big news ", body: "  Big news. More" })).toBe("  Big news. More");
  });
  it("puts a hook that isn't in the body in front of it", () => {
    expect(postText({ hook: "Big news", body: "More here" })).toBe("Big news\n\nMore here");
  });
  it("copes with no hook or no body", () => {
    expect(postText({ hook: null, body: "Only body" })).toBe("Only body");
    expect(postText({ hook: "", body: "Only body" })).toBe("Only body");
    expect(postText({ hook: "Only hook", body: "" })).toBe("Only hook");
  });
});
