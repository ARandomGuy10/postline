import { describe, expect, it } from "vitest";
import { dominantHue } from "./wallpaper";

const fill = (n: number, rgb: [number, number, number]) => Array.from({ length: n }, () => [...rgb, 255]).flat();

describe("dominantHue", () => {
  it("finds the colour of the most colourful part", () => {
    const hue = dominantHue([...fill(80, [20, 20, 22]), ...fill(20, [255, 90, 40])]);
    expect(hue).toBeGreaterThanOrEqual(10);
    expect(hue).toBeLessThanOrEqual(20);
  });
  it("says null for a grey picture", () => {
    expect(dominantHue(fill(50, [120, 120, 120]))).toBeNull();
  });
});
