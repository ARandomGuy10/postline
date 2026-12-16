import { describe, expect, it } from "vitest";
import { angleVars, appearanceAttrs, DEFAULT_APPEARANCE, normAngle, styleChange, wallpaperOf } from "./theme";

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

describe("wallpaper looks", () => {
  it("new installs get Full wallpaper over Darkroom with the Auto accent", () => {
    const { data, vars } = appearanceAttrs(DEFAULT_APPEARANCE, true);
    expect(data).toMatchObject({ theme: "glass-dark", look: "full", wp: "darkroom", accent: "auto", solid: "false" });
    expect(vars["--wp-img"]).toBe('url("/wallpapers/darkroom.webp")');
  });
  it("Window, Desk and Duotone use solid panels; Glass and Lightbox draw no wallpaper", () => {
    expect(appearanceAttrs({ ...DEFAULT_APPEARANCE, style: "desk" }, true).data.solid).toBe("true");
    expect(appearanceAttrs({ ...DEFAULT_APPEARANCE, style: "glass" }, true).data.wp).toBe("");
    expect(appearanceAttrs({ ...DEFAULT_APPEARANCE, style: "lightbox", mode: "auto" }, false).data.theme).toBe("lightbox-light");
  });
  it("Drawn is see-through glass and starts on the Dusk drawing; other styles keep the wallpaper", () => {
    expect(appearanceAttrs({ ...DEFAULT_APPEARANCE, style: "drawn", wallpaper: "fjord" }, true).data).toMatchObject({ look: "drawn", wp: "fjord", solid: "false" });
    expect(styleChange(DEFAULT_APPEARANCE, "drawn")).toEqual({ style: "drawn", wallpaper: "dusk-hills", dim: 15 });
    expect(styleChange({ ...DEFAULT_APPEARANCE, wallpaper: "shore" }, "drawn")).toEqual({ style: "drawn" });
    expect(styleChange(DEFAULT_APPEARANCE, "desk")).toEqual({ style: "desk" });
  });
  it("an uploaded wallpaper needs its version, and None draws nothing", () => {
    expect(wallpaperOf({ ...DEFAULT_APPEARANCE, wallpaper: "upload", upload: null })).toBeNull();
    expect(wallpaperOf({ ...DEFAULT_APPEARANCE, wallpaper: "upload", upload: { v: "2026-12-16T01:00:00.000Z", hue: 30 } })).toBe("upload");
    expect(wallpaperOf({ ...DEFAULT_APPEARANCE, wallpaper: "none" })).toBeNull();
  });
});
