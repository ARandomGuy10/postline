import { describe, expect, it } from "vitest";
import { compilePlan, DEFAULT_PIPELINE, slopCheck } from "../src";

describe("slopCheck", () => {
  it("flags stock phrases, hype words and setups, once each", () => {
    const flags = slopCheck("In today's fast-paced world, this is a game-changer. Not just a tool, it's a movement. Game-changer!\nThoughts?");
    expect(flags.map((f) => f.match.toLowerCase())).toEqual(["in today's fast-paced world", "game-changer", "not just a tool, it's", "thoughts?"]);
  });

  it("counts em dashes, hashtags and hype emojis", () => {
    const flags = slopCheck("One — two — three 🚀🚀 #a #b #c #d");
    expect(flags.map((f) => f.match)).toEqual(["2 em dashes", "4 hashtags", "2 hype emojis"]);
  });

  it("flags an it's-not setup once", () => {
    expect(slopCheck("It's not just a spreadsheet, it's a mindset").map((f) => f.why)).toEqual(["\"it's not X, it's Y\" setup"]);
  });

  it("leaves plain, specific writing alone", () => {
    expect(slopCheck("Rent in EUR, salary in USD, savings in INR. One number hides the risk.")).toEqual([]);
    expect(slopCheck("We leveraged nothing; a deep-diver swam by — once.")).toEqual([]);
  });

  it("is a step in the default pipeline, before the score", () => {
    const plan = compilePlan(DEFAULT_PIPELINE, 70);
    expect(plan).toMatch(/Slop check \(no tools[^\n]*game-changer[^\n]*\[step id: slop\]/);
    expect(plan.indexOf("Slop check")).toBeLessThan(plan.indexOf("Score"));
  });
});
