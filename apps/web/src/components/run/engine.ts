// What the three run visuals share: the stage geometry (an ellipse the pipeline orbits on),
// the per-frame input, and the small interface RunStage drives each visual through.
import type { LiveItem, RunView } from "../../lib/runView";
import type { Pal } from "./palette";

export interface Geo {
  W: number;
  H: number;
  dpr: number;
  cx: number;
  cy: number;
  /** The orbit ellipse's radii. Wide stages leave room for labels outside it. */
  rx: number;
  ry: number;
  wide: boolean;
}

export function stageGeo(W: number, H: number, dpr: number): Geo {
  const wide = W >= 720;
  return { W, H, dpr, cx: W / 2, cy: H / 2, rx: Math.max(60, wide ? W / 2 - 175 : W / 2 - 34), ry: Math.max(60, H / 2 - 50), wide };
}

/** The five stage nodes sit on the ellipse, Connect at the top, going clockwise. */
export const nodeAng = (i: number) => ((-90 + i * 72) * Math.PI) / 180;
export const ellPt = (g: Geo, a: number): [number, number] => [g.cx + Math.cos(a) * g.rx, g.cy + Math.sin(a) * g.ry];

export interface Pointer {
  x: number;
  y: number;
  /** False when the pointer is outside the stage (or on a touch screen, after lifting). */
  in: boolean;
}

export interface Frame {
  geo: Geo;
  view: RunView;
  pal: Pal;
  /** Seconds since the visual started. */
  clock: number;
  /** Seconds since the last frame (0 when motion is reduced). */
  dt: number;
  pointer: Pointer;
  reduced: boolean;
}

export interface Engine {
  frame(f: Frame): void;
  /** A new feed item arrived while the view was open (never replayed for old ones). */
  event(item: LiveItem, f: Frame): void;
  tap?(x: number, y: number, f: Frame): void;
  drag?(dx: number, dy: number, f: Frame): void;
  resize(geo: Geo): void;
  destroy(): void;
}

export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
