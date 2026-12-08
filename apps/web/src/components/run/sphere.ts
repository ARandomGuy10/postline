// Dot sphere: 720 dots on a globe; each stage owns a patch. The globe turns the active patch to
// face you, leans after the pointer, swells the dots under it, and ripples on every event.
// Sources and drafts are bright dots wired to their stage node on the orbit. Drag spins it, a tap ripples.
import { RUN_STAGES } from "../../lib/runView";
import { clamp, ellPt, nodeAng, type Engine, type Frame, type Geo } from "./engine";
import { WHITE, hex, mix, type RGB } from "./palette";

type V3 = [number, number, number];
const NDOT = 720;
const DOTS: V3[] = [];
for (let i = 0; i < NDOT; i++) {
  const y = 1 - (i / (NDOT - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * Math.PI * (3 - Math.sqrt(5));
  DOTS.push([Math.cos(th) * r, y, Math.sin(th) * r]);
}
const vec = (lon: number, lat: number): V3 => [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const REGION = RUN_STAGES.map((_, i) => ({ lon: (i / 5) * Math.PI * 2, c: vec((i / 5) * Math.PI * 2, i % 2 ? -0.32 : 0.28) }));
const OWNER = DOTS.map((p) => {
  let best = -1, bd = Math.cos(0.62);
  REGION.forEach((g, i) => { const d = dot3(p, g.c); if (d > bd) { bd = d; best = i; } });
  return best;
});
/** n dots spread around a patch centre, for the sources and drafts. */
const nearDots = (c: V3, n: number) => DOTS.map((p, i) => [dot3(p, c), i] as const).sort((a, b) => b[0] - a[0]).slice(2, 2 + n * 3).filter((_, k) => k % 3 === 0).map((v) => v[1]);
const SRC_DOT = nearDots(REGION[1]!.c, 3), DR_DOT = nearDots(REGION[2]!.c, 6);

export function createSphere(canvas: HTMLCanvasElement): Engine | null {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const x: CanvasRenderingContext2D = ctx;
  let geo: Geo | null = null;
  let yaw = 0, pitch = -0.28, lookX = 0, lookY = 0, lastDrag = -9, now = 0;
  let ripples: { c: V3; at: number }[] = [];
  const R = () => (geo ? Math.min(geo.rx, geo.ry) * 0.66 : 100);

  const project = (p: V3, r: number, cx: number, cy: number): [number, number, number] => {
    const yw = yaw + lookX, pt = pitch + lookY;
    const cyw = Math.cos(yw), syw = Math.sin(yw), cp = Math.cos(pt), sp = Math.sin(pt);
    const x1 = p[0] * cyw - p[2] * syw, z1 = p[0] * syw + p[2] * cyw;
    const y2 = p[1] * cp - z1 * sp, z2 = p[1] * sp + z1 * cp, k = 1 / (1 - z2 * 0.18);
    return [cx + x1 * r * k, cy - y2 * r * k, z2];
  };

  function wire(from: [number, number], to: [number, number], z: number, col: string, clock: number) {
    const [ax, ay] = from, [bx, by] = to, mx = (ax + bx) / 2;
    x.globalAlpha = z > 0 ? 0.75 : 0.18;
    x.strokeStyle = col; x.lineWidth = z > 0 ? 1.4 : 1; x.setLineDash([3, 6]); x.lineDashOffset = -clock * 24;
    x.beginPath(); x.moveTo(ax, ay); x.bezierCurveTo(mx, ay, mx, by, bx, by); x.stroke(); x.setLineDash([]);
    x.fillStyle = col; x.beginPath(); x.arc(ax, ay, 2.5, 0, Math.PI * 2); x.fill();
    x.globalAlpha = 1;
  }

  return {
    resize(g) { geo = g; },
    event(it, f) { ripples.push({ c: REGION[clamp(it.stage, 0, 4)]!.c, at: f.clock }); },
    drag(dx, dy) { lastDrag = now; yaw += dx * 0.008; pitch = clamp(pitch + dy * 0.006, -1.2, 1.2); },
    tap(mx, my, f) {
      if (!geo) return;
      let best: V3 | null = null, bd = 1e9;
      for (const p of DOTS) { const [px, py, z] = project(p, R(), geo.cx, geo.cy); const d = Math.hypot(px - mx, py - my); if (z > 0 && d < bd) { bd = d; best = p; } }
      if (best && bd < 40) ripples.push({ c: best, at: f.clock });
    },
    frame(f: Frame) {
      if (!geo) return;
      const { W, H, dpr, cx, cy } = geo, v = f.view, clock = f.clock, pal = f.pal, r = R(), si = v.stage, dt = f.dt;
      now = clock;
      const dragging = clock - lastDrag < 0.4;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.clearRect(0, 0, W, H);
      if (clock - lastDrag > 2.5 && !f.reduced) {
        let d = (REGION[si]!.lon + Math.sin(clock * 0.3) * 0.25 - yaw) % (Math.PI * 2);
        if (d > Math.PI) d -= Math.PI * 2;
        if (d < -Math.PI) d += Math.PI * 2;
        yaw += d * Math.min(1, dt * 1.2);
      }
      // lean after the pointer, a little, so the globe feels like it's looking at you
      const k = Math.min(1, dt * 3);
      lookX += ((f.pointer.in && !dragging ? clamp((f.pointer.x - cx) / W, -0.5, 0.5) * 0.9 : 0) - lookX) * k;
      lookY += ((f.pointer.in && !dragging ? clamp((f.pointer.y - cy) / H, -0.5, 0.5) * -0.6 : 0) - lookY) * k;
      ripples = ripples.filter((rp) => clock - rp.at < 2.2);

      const base = pal.dark ? WHITE : pal.ink, acc = pal.acc;
      const sh = x.createRadialGradient(cx, cy + r * 1.18, 0, cx, cy + r * 1.18, r * 0.8);
      sh.addColorStop(0, hex(acc)); sh.addColorStop(1, "transparent");
      x.save(); x.globalAlpha = 0.28; x.translate(cx, cy + r * 1.18); x.scale(1, 0.18); x.translate(-cx, -(cy + r * 1.18));
      x.fillStyle = sh; x.beginPath(); x.arc(cx, cy + r * 1.18, r * 0.8, 0, Math.PI * 2); x.fill(); x.restore();

      const special = new Map<number, [RGB, number]>();
      const srcN = Math.min(3, v.counts.searches), drafts = v.drafts.slice(-6);
      for (let s = 0; s < srcN; s++) special.set(SRC_DOT[s]!, [pal.search, 3.4]);
      drafts.forEach((d, s) => special.set(DR_DOT[s]!, [d.pass == null ? (pal.dark ? WHITE : pal.ink) : d.pass ? pal.ok : pal.bad, 4.2]));

      const drawn = DOTS.map((p, i) => {
        let lift = 0, glow = 0;
        for (const rp of ripples) {
          const ang = Math.acos(clamp(dot3(p, rp.c), -1, 1)), front = (clock - rp.at) * 1.8, fade = 1 - (clock - rp.at) / 2.2;
          const w = Math.exp(-((ang - front) ** 2) / 0.03) * fade;
          lift += w * 0.07; glow += w;
        }
        const q: V3 = [p[0] * (1 + lift), p[1] * (1 + lift), p[2] * (1 + lift)];
        return [...project(q, r, cx, cy), i, glow] as const;
      }).sort((a, b) => a[2] - b[2]);

      for (const [px, py, z, i, glow] of drawn) {
        const depth = (z + 1) / 2, o = OWNER[i]!;
        let col: RGB = base, size = 0.7 + depth * 1.9, a = 0.18 + depth * 0.82;
        if (o === si && v.going) { col = acc; size *= 1.25 + 0.15 * Math.sin(clock * 3 + i); }
        else if (o >= 0 && (o < si || (!v.going && !v.failed))) { col = pal.ok; a *= 0.7; }
        if (glow > 0.05) { size *= 1 + glow * 0.8; if (o === si) col = mix(acc, WHITE, 0.4); a = Math.min(1, a + glow * 0.5); }
        if (f.pointer.in && z > 0) {
          const d = Math.hypot(px - f.pointer.x, py - f.pointer.y);
          if (d < 80) { const n = 1 - d / 80; size *= 1 + n * 1.3; a = Math.min(1, a + n * 0.6); if (o !== si) col = mix(col, acc, n * 0.6); }
        }
        const sp = special.get(i);
        if (sp && z > -0.2) { col = sp[0]; size = sp[1] * (0.6 + depth * 0.6); a = 1; x.shadowColor = hex(col); x.shadowBlur = 10; }
        x.globalAlpha = a; x.fillStyle = hex(col); x.beginPath(); x.arc(px, py, size, 0, Math.PI * 2); x.fill(); x.shadowBlur = 0;
      }
      x.globalAlpha = 1;

      // wires from the orbit's stage nodes to the bright dots
      const node = (n: number): [number, number] => { const a = nodeAng(n), [nx, ny] = ellPt(geo!, a); return [nx - Math.cos(a) * 24, ny - Math.sin(a) * 24]; };
      for (let s = 0; s < srcN; s++) { const [px, py, z] = project(DOTS[SRC_DOT[s]!]!, r, cx, cy); wire(node(1), [px, py], z, hex(pal.search), clock); }
      drafts.forEach((d, s) => {
        const [px, py, z] = project(DOTS[DR_DOT[s]!]!, r, cx, cy);
        if (d.pass == null) wire(node(2), [px, py], z, hex(acc), clock);
        else wire(node(si === 4 && d.pass ? 4 : 3), [px, py], z, hex(d.pass ? pal.ok : pal.bad), clock);
      });

      // the active stage's name floats over its patch while it faces you
      const [lx, ly, lz] = project(REGION[si]!.c, r * 1.22, cx, cy);
      if (lz > 0.05) {
        x.font = `600 13px ${pal.font}`; x.textBaseline = "middle"; x.textAlign = "center";
        const label = v.stages[si]!.status, w = x.measureText(label).width + 22;
        x.globalAlpha = Math.min(1, lz * 3) * 0.94; x.fillStyle = hex(pal.surface);
        x.beginPath(); x.roundRect(lx - w / 2, ly - 13, w, 26, 13); x.fill();
        x.globalAlpha = Math.min(1, lz * 3); x.strokeStyle = hex(v.going ? acc : pal.ok); x.lineWidth = 1; x.stroke();
        x.fillStyle = hex(pal.ink); x.fillText(label, lx, ly);
        x.globalAlpha = 1;
      }
    },
    destroy() { ripples = []; },
  };
}
