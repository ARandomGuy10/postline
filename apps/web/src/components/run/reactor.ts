// Reactor: a progress ring around an arc-reactor core. The coils spin at each stage's pace and
// faster when the pointer comes near; the core leans toward the pointer; every event (and a tap)
// sends a shockwave out from the core.
import { RUN_STAGES, fmtClock } from "../../lib/runView";
import { clamp, type Engine, type Frame, type Geo } from "./engine";
import { WHITE, hex, mix } from "./palette";

const SPIN = [0.6, 1.5, 1.0, 1.9, 0.35];

export function createReactor(canvas: HTMLCanvasElement): Engine | null {
  const x = canvas.getContext("2d");
  if (!x) return null;
  let geo: Geo | null = null;
  let spin = 0, boostUntil = 0, near = 0, tiltX = 0, tiltY = 0;
  const waves: number[] = [];

  const ring = (cx: number, cy: number, r: number) => { x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); };

  return {
    resize(g) { geo = g; },
    event(_it, f) { waves.push(f.clock); boostUntil = f.clock + 0.6; },
    tap(_x, _y, f) { waves.push(f.clock); boostUntil = f.clock + 0.6; },
    frame(f: Frame) {
      if (!geo) return;
      const { W, H, dpr } = geo, v = f.view, clock = f.clock, pal = f.pal;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.clearRect(0, 0, W, H);
      const si = v.stage, done = !v.going && !v.failed, hueRgb = v.failed ? pal.bad : done ? pal.ok : pal.acc;
      const hue = hex(hueRgb), acc2 = hex(mix(hueRgb, WHITE, 0.55)), ink = hex(pal.ink);
      const R = Math.min(geo.rx, geo.ry) * 0.72;
      // the pointer: how close it is to the core (0..1) and where it is, for a slight lean
      const px = f.pointer.in ? f.pointer.x - geo.cx : 0, py = f.pointer.in ? f.pointer.y - geo.cy : 0;
      const k = Math.min(1, f.dt * 5);
      near += ((f.pointer.in ? clamp(1 - Math.hypot(px, py) / (R * 1.6), 0, 1) : 0) - near) * k;
      tiltX += (clamp(px / W, -0.5, 0.5) - tiltX) * k;
      tiltY += (clamp(py / H, -0.5, 0.5) - tiltY) * k;
      const cx = geo.cx + tiltX * 10, cy = geo.cy + tiltY * 10, ccx = geo.cx + tiltX * 22, ccy = geo.cy + tiltY * 22;
      spin += f.dt * (SPIN[si]! * (v.going ? 1 : 0.4) + near * 2.6);
      const prog = (si + (si === 4 ? 0 : v.frac)) / 4;

      const bg = x.createRadialGradient(ccx, ccy, 0, ccx, ccy, R * 1.5);
      bg.addColorStop(0, hue);
      bg.addColorStop(1, "transparent");
      x.globalAlpha = 0.14 + near * 0.08;
      x.fillStyle = bg;
      x.fillRect(0, 0, W, H);
      x.globalAlpha = 1;

      // outer tick ring, turning slowly
      x.strokeStyle = ink; x.lineWidth = 1.5;
      for (let t = 0; t < 96; t++) {
        const a = (t / 96) * Math.PI * 2 + clock * 0.06, r1 = R + 20, r2 = r1 + (t % 8 === 0 ? 9 : 4);
        x.globalAlpha = t % 8 === 0 ? 0.32 : 0.12;
        x.beginPath(); x.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); x.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); x.stroke();
      }
      x.globalAlpha = 1;
      // track and progress arc with a bright head
      x.lineWidth = 12; x.lineCap = "round"; x.strokeStyle = ink; x.globalAlpha = 0.07;
      ring(cx, cy, R); x.stroke();
      x.globalAlpha = 1;
      const a1 = -Math.PI / 2 + Math.max(0.001, prog) * Math.PI * 2;
      const grad = x.createConicGradient(-Math.PI / 2, cx, cy);
      grad.addColorStop(0, hue); grad.addColorStop(Math.max(0.01, prog), acc2); grad.addColorStop(1, acc2);
      x.strokeStyle = grad; x.shadowColor = hue; x.shadowBlur = 18;
      x.beginPath(); x.arc(cx, cy, R, -Math.PI / 2, a1); x.stroke(); x.shadowBlur = 0;
      if (!f.reduced) for (let s = 0; s < 4; s++) {
        const fr = (clock * 0.35 + s / 4) % 1, a = -Math.PI / 2 + fr * prog * Math.PI * 2;
        x.globalAlpha = 0.7 * Math.sin(fr * Math.PI); x.fillStyle = acc2;
        ring(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 2); x.fill();
      }
      x.globalAlpha = 1;
      x.fillStyle = acc2; x.shadowColor = hue; x.shadowBlur = 20;
      ring(cx + Math.cos(a1) * R, cy + Math.sin(a1) * R, 6 + Math.sin(clock * 5) * 1.5); x.fill(); x.shadowBlur = 0;
      for (let i = 0; i < 4; i++) {
        const a = -Math.PI / 2 + (i / 4) * Math.PI * 2;
        x.fillStyle = i < si ? hex(pal.ok) : i === si ? acc2 : hex(pal.faint);
        ring(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 4); x.fill();
      }
      // reverse dashed ring
      x.setLineDash([60, 22, 6, 22]); x.strokeStyle = hue; x.globalAlpha = 0.35; x.lineWidth = 1.5; x.lineCap = "butt";
      x.beginPath(); x.arc(cx, cy, R - 30, -clock * 0.35, -clock * 0.35 + Math.PI * 2); x.stroke();
      x.setLineDash([]); x.globalAlpha = 1;

      // shockwaves
      const Rc = R * 0.4;
      for (let i = waves.length - 1; i >= 0; i--) {
        const fr = (clock - waves[i]!) / 1.1;
        if (fr > 1) { waves.splice(i, 1); continue; }
        x.strokeStyle = hue; x.globalAlpha = 0.6 * (1 - fr); x.lineWidth = 3 * (1 - fr) + 0.5;
        ring(ccx, ccy, Rc + fr * (R - Rc)); x.stroke();
      }
      x.globalAlpha = 1;

      // core: housing, ten coils, bright centre
      x.strokeStyle = ink; x.globalAlpha = 0.22; x.lineWidth = 2; ring(ccx, ccy, Rc); x.stroke();
      x.globalAlpha = 0.08; x.lineWidth = 8; ring(ccx, ccy, Rc + 9); x.stroke();
      const boost = clock < boostUntil ? 1 : 0;
      x.fillStyle = hue; x.shadowColor = hue; x.shadowBlur = 12;
      for (let c = 0; c < 10; c++) {
        const a = spin + (c / 10) * Math.PI * 2, w = ((Math.PI * 2) / 10) * 0.62, r1 = Rc * 0.6, r2 = Rc * 0.9;
        const fl = 0.45 + 0.35 * Math.sin(clock * 7 + c * 1.7) * Math.sin(clock * 3.1 + c) + boost * 0.3 + near * 0.25;
        x.globalAlpha = clamp(fl, 0.15, 1);
        x.beginPath(); x.arc(ccx, ccy, r2, a, a + w); x.arc(ccx, ccy, r1, a + w * 0.92, a + w * 0.08, true); x.closePath(); x.fill();
      }
      x.shadowBlur = 0; x.globalAlpha = 0.9;
      x.strokeStyle = acc2; x.lineWidth = 2; ring(ccx, ccy, Rc * 0.52); x.stroke();
      x.globalAlpha = 1;
      const pr = Rc * (0.46 + 0.04 * Math.sin(clock * (v.going ? 4 : 1.5)) + boost * 0.05 + near * 0.06);
      const cg = x.createRadialGradient(ccx, ccy, 0, ccx, ccy, pr);
      cg.addColorStop(0, hex(mix(hueRgb, WHITE, 0.92))); cg.addColorStop(0.35, acc2); cg.addColorStop(1, "transparent");
      x.fillStyle = cg; ring(ccx, ccy, pr); x.fill();
      for (let o = 0; o < 3; o++) {
        const a = clock * (0.9 + o * 0.5) * (SPIN[si]! + near * 2) + o * 2.1, r = Rc * (1.12 + o * 0.1);
        x.fillStyle = acc2; x.shadowColor = hue; x.shadowBlur = 8; ring(ccx + Math.cos(a) * r, ccy + Math.sin(a) * r, 2.2); x.fill(); x.shadowBlur = 0;
      }

      // readout under the core
      x.textAlign = "center"; x.textBaseline = "alphabetic"; x.fillStyle = ink;
      x.font = `600 ${Math.round(Math.min(38, R * 0.17))}px ${pal.font}`;
      x.fillText(`${Math.round(prog * 100)}%`, cx, cy + Rc + 34);
      x.font = `500 13px ${pal.font}`; x.fillStyle = hue;
      x.fillText(v.failed ? "Stopped" : done ? "Ready for you" : `${RUN_STAGES[si]!.verb}  ${fmtClock(v.elapsed)}`, cx, cy + Rc + 60);
    },
    destroy() { waves.length = 0; },
  };
}
