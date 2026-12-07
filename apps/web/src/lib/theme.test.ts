import { describe, expect, it } from "vitest";
import { angleVars, normAngle } from "./theme";

describe("angleVars", () => {
  it("keeps the original mesh spots at the default 150 degrees", () => {
    const v = angleVars(150);
    expect([v["--wall-x1"], v["--wall-y1"], v["--wall-x2"], v["--wall-y2"], v["--wall-x3"], v["--wall-y3"]]).toEqual(["6.0%", "0.0%", "100.0%", "18.0%", "55.0%", "108.0%"]);
    expect(v["--wall-angle"]).toBe("150deg");
  });
  it("puts the radial light opposite the direction", () => {
    const v = angleVars(180); // pointing down: light at the top
    expect(v["--wall-rx"]).toBe("50.0%");
    expect(v["--wall-ry"]).toBe("-6.0%");
  });
});

describe("normAngle", () => {
  it("wraps and rounds, and rejects junk", () => {
    expect(normAngle(370)).toBe(10);
    expect(normAngle(-15)).toBe(345);
    expect(normAngle("x")).toBe(150);
  });
});
