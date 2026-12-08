// Symbiote: a glossy black pill (the Venom Button shader, ported to WebGL1) that grows strands.
// Strands grab each search result, drip into each draft, test each score and bristle at a low one;
// with nothing to do they wander, and they reach for the pointer when it comes close.
import { clamp, type Engine, type Frame, type Geo } from "./engine";
import type { RGB } from "./palette";

const MS = 7, NP = 12, MSPK = 8, MDROP = 6;

/** Where the three search chips and three draft cards sit around the pill (RunStage draws them). */
export function symLayout(g: Geo) {
  // narrow stages have room for one chip and one card, both in the middle
  const pw = Math.min(240, Math.max(160, g.rx * 0.8)), ph = 58, sp = g.wide ? g.rx * 0.6 : 0;
  return {
    pill: { x: g.cx - pw / 2, y: g.cy - ph / 2, w: pw, h: ph },
    cols: [g.cx - sp, g.cx, g.cx + sp],
    chipY: g.cy - g.ry * 0.56,
    cardY: g.cy + g.ry * 0.3,
    cardW: g.wide ? Math.min(170, sp * 0.92) : Math.min(220, g.W * 0.6),
  };
}

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FRAG = `precision highp float;
uniform vec2 uRes;uniform float uDpr;uniform vec4 uPill;uniform vec4 uPts[${MS * NP}];uniform float uCount;
uniform vec4 uSpk[${MSPK}];uniform vec4 uSpkR[${MSPK}];uniform vec4 uDrop[${MDROP}];uniform vec4 uMound;uniform vec2 uMoundR;uniform float uLean;uniform vec3 uAcc;uniform float uGlow;
vec2 smin(vec2 a, vec2 b, float k){float h=clamp(0.5+0.5*(b.x-a.x)/k,0.0,1.0);return vec2(mix(b.x,a.x,h)-k*h*(1.0-h),mix(b.y,a.y,h));}
float cone(vec2 p, vec2 a, vec2 b, float ra, float rb, out float r){
  vec2 pb=b-a;p-=a;float h=dot(pb,pb);float t=clamp(dot(p,pb)/(h+1e-4),0.0,1.0);r=mix(ra,rb,t);float bb=ra-rb;
  if(h<=bb*bb+1e-3){return ra>rb?length(p)-ra:length(p-pb)-rb;}
  vec2 q=vec2(dot(p,vec2(pb.y,-pb.x)),dot(p,pb))/h;q.x=abs(q.x);vec2 c=vec2(sqrt(h-bb*bb),bb);
  float k=c.x*q.y-c.y*q.x;float m=dot(c,q);float n=dot(q,q);
  if(k<0.0)return sqrt(h*n)-ra;if(k>c.x)return sqrt(h*(n+1.0-2.0*q.y))-rb;return m-ra;}
vec2 field(vec2 p){
  float rr=uPill.w*0.5;vec2 c=vec2(uPill.x+uPill.z*0.5,uPill.y+rr);float a=max(0.0,uPill.z*0.5-rr);vec2 q=p-c;
  vec2 body=vec2(length(q-vec2(clamp(q.x,-a,a),0.0))-rr,rr);float r;
  if(uMoundR.x>0.01){float dm=cone(p,uMound.xy,uMound.zw,uMoundR.x,uMoundR.y,r);body=smin(body,vec2(dm,rr),14.0);}
  vec2 st=vec2(1e5,2.0);
  for(int s=0;s<${MS};s++){if(float(s)>=uCount)break;vec2 one=vec2(1e5,2.0);
    for(int i=0;i<${NP - 1};i++){vec4 A=uPts[s*${NP}+i];vec4 B=uPts[s*${NP}+i+1];float d=cone(p,A.xy,B.xy,A.z,B.z,r);if(d<one.x)one=vec2(d,r+0.3);}
    st=smin(st,one,3.5);}
  for(int k=0;k<${MSPK};k++){if(uSpkR[k].y<0.5)continue;float d=cone(p,uSpk[k].xy,uSpk[k].zw,uSpkR[k].x,0.35,r);st=smin(st,vec2(d,r+1.0),3.0);}
  for(int k=0;k<${MDROP};k++){if(uDrop[k].w<0.5)continue;st=smin(st,vec2(length(p-uDrop[k].xy)-uDrop[k].z,uDrop[k].z),5.0);}
  vec2 res=smin(body,st,11.0);res.y=max(res.y,body.y*clamp(-body.x/6.0,0.0,1.0));return res;}
float dist(vec2 p){return field(p).x;}
float env(vec3 R){R.x+=uLean*0.18;float up=-R.y;float e=0.015;
  e+=smoothstep(0.3,0.5,up)*smoothstep(0.75,0.55,up)*smoothstep(0.8,0.5,abs(R.x))*2.6;e+=smoothstep(0.8,0.95,up)*0.6;
  e+=smoothstep(-0.5,-0.7,R.x)*smoothstep(0.5,0.25,abs(R.y))*1.1;e+=smoothstep(0.6,0.85,R.x)*smoothstep(0.6,0.2,abs(R.y))*0.5;
  e+=smoothstep(0.25,0.7,R.y)*1.25;return e;}
void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;vec2 f=field(p);float d=f.x;float aa=clamp(0.5-d*uDpr,0.0,1.0);
  vec3 col=vec3(0.0);
  if(aa>0.0){float B=max(f.y,0.8);float s=clamp(-d,0.0,B);float z=sqrt(max(1e-3,s*(2.0*B-s)));float slope=min((B-s)/z,6.0);
    float e=0.5;vec2 g=vec2(dist(p+vec2(e,0.0))-d,dist(p+vec2(0.0,e))-d);g=length(g)>1e-6?normalize(g):vec2(0.0);
    vec3 n=normalize(vec3(g*slope,1.0));vec3 R=reflect(vec3(0.0,0.0,-1.0),n);float fres=0.05+0.95*pow(1.0-max(n.z,0.0),3.0);
    col=vec3(0.008,0.008,0.01)+min(env(R)*fres,1.0)*vec3(0.93,0.94,0.97);
    col+=pow(max(dot(R,normalize(vec3(-0.35,-0.75,0.56))),0.0),70.0)*1.2;
    col+=pow(max(dot(R,normalize(vec3(0.55,-0.35,0.76))),0.0),140.0)*0.55;
    col+=uAcc*pow(1.0-max(n.z,0.0),5.0)*0.5;}
  float glow=exp(-max(d,0.0)/8.0)*uGlow*(1.0-aa);
  gl_FragColor=vec4(col*aa+uAcc*glow,aa+glow);}`;

type Target = () => { x: number; y: number };
interface Strand {
  key: string;
  tgt: Target;
  grow: boolean;
  seekFor: number;
  s: number;
  x: Float32Array; y: Float32Array; px: Float32Array; py: Float32Array;
  ex: number; ey: number; seg: number;
  mode: "seek" | "grow" | "hold" | "snap";
  f: number; g: number; age: number;
  phase: number; width: number; reachK: number; follow: number; spread: number;
}
interface Spike { s: number; tilt: number; len: number; age: number; life: number }
interface Drop { x: number; y: number; vx: number; vy: number; r: number; age: number; life: number; floor: number }

export function createSymbiote(canvas: HTMLCanvasElement): Engine | null {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) return null;
  const sh = (t: number, src: string) => {
    const s = gl.createShader(t)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const U: Record<string, WebGLUniformLocation | null> = {};
  for (const n of ["uRes", "uDpr", "uPill", "uPts", "uCount", "uSpk", "uSpkR", "uDrop", "uMound", "uMoundR", "uLean", "uAcc", "uGlow"]) U[n] = gl.getUniformLocation(prog, n);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  const aLoc = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(aLoc);
  gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);

  const pts = new Float32Array(MS * NP * 4), spk = new Float32Array(MSPK * 4), spkR = new Float32Array(MSPK * 4), drp = new Float32Array(MDROP * 4), quad = new Float32Array(8);
  let geo: Geo | null = null;
  let L = symLayout({ W: 1, H: 1, dpr: 1, cx: 0, cy: 0, rx: 100, ry: 100, wide: true });
  const pill = { x: 0, y: 0, w: 0, h: 0, r: 0, ls: 0, P: 1 };
  let strands: Strand[] = [], spikes: Spike[] = [], drops: Drop[] = [];
  let mound = 0, moundV = 0, moundS = 0, moundDir = { x: 0, y: -1 }, lean = 0, clock = 0, idleFor = 0;
  let pointer = { x: 0, y: 0, in: false };
  const timers: { at: number; fn: () => void }[] = [];

  const at = (s: number) => {
    const { x, y, w: Wp, h: Hp, r, ls, P } = pill;
    s = ((s % P) + P) % P;
    if (s < ls) return { x: x + r + s, y, nx: 0, ny: -1 };
    s -= ls;
    if (s < Math.PI * r) { const a = -Math.PI / 2 + s / r; return { x: x + Wp - r + Math.cos(a) * r, y: y + r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) }; }
    s -= Math.PI * r;
    if (s < ls) return { x: x + Wp - r - s, y: y + Hp, nx: 0, ny: 1 };
    s -= ls;
    const a = Math.PI / 2 + s / r;
    return { x: x + r + Math.cos(a) * r, y: y + r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) };
  };
  const nearest = (qx: number, qy: number) => {
    const { x, w: Wp, r, ls } = pill, cy = pill.y + r, cx = clamp(qx, x + r, x + Wp - r);
    const d = Math.hypot(qx - cx, qy - cy) - r;
    let s: number;
    if (qx > x + Wp - r) s = ls + (Math.atan2(qy - cy, qx - cx) + Math.PI / 2) * r;
    else if (qx < x + r) { let a = Math.atan2(qy - cy, qx - cx); if (a < -Math.PI / 2) a += Math.PI * 2; s = 2 * ls + Math.PI * r + (a - Math.PI / 2) * r; }
    else s = qy < cy ? qx - (x + r) : ls + Math.PI * r + (x + Wp - r - qx);
    return { s, dist: d };
  };
  const loopDiff = (a: number, b: number) => { const P = pill.P; let d = (b - a) % P; if (d > P / 2) d -= P; if (d < -P / 2) d += P; return d; };

  const T = {
    chip: (i: number): Target => () => ({ x: L.cols[i]!, y: L.chipY + (i === 1 ? -14 : 0) + 34 }),
    card: (i: number): Target => () => ({ x: L.cols[i]!, y: L.cardY + 2 }),
    ghost: (k: number): Target => () => ({ x: (geo?.cx ?? 0) + Math.cos(clock * 0.45 + k * 2.1) * (geo?.rx ?? 0) * 0.6, y: (geo?.cy ?? 0) + Math.sin(clock * 0.6 + k * 2.1) * (geo?.ry ?? 0) * 0.6 }),
    cursor: (): Target => () => ({ x: pointer.x, y: pointer.y }),
  };

  function grab(key: string, tgt: Target, grow = true, seekFor = 0.45) {
    snap((st) => st.key === key, false);
    if (strands.length >= MS) strands.shift();
    const p = tgt(), s = nearest(p.x, p.y).s, root = at(s), f = (v: number) => new Float32Array(NP).fill(v);
    strands.push({
      key, tgt, grow, seekFor, s, x: f(root.x), y: f(root.y), px: f(root.x), py: f(root.y), ex: root.x, ey: root.y, seg: 0, mode: "seek", f: 0, g: 0, age: 0,
      phase: Math.random() * 10, width: 0.85 + Math.random() * 0.4, reachK: 0.55 + Math.random() * 0.3, follow: 9 + Math.random() * 8, spread: (Math.random() - 0.5) * 0.3,
    });
  }
  function snap(pred: (s: Strand) => boolean, violent: boolean) {
    for (const st of strands) {
      if (st.mode === "snap" || !pred(st)) continue;
      st.mode = "snap";
      if (!violent) continue;
      moundV -= 90;
      if (spikes.length < MSPK) spikes.push({ s: st.s, tilt: (Math.random() - 0.5) * 0.8, len: 12 + Math.random() * 16, age: 0, life: 1.1 + Math.random() * 0.6 });
      if (spikes.length < MSPK) spikes.push({ s: st.s + 14, tilt: (Math.random() - 0.5) * 0.8, len: 8 + Math.random() * 12, age: 0, life: 1 + Math.random() * 0.6 });
      if (drops.length < MDROP) { const i = 5, root = at(st.s); drops.push({ x: st.x[i]!, y: st.y[i]!, vx: (root.x - st.x[i]!) * 2, vy: (root.y - st.y[i]!) * 2 - 40, r: 2.5 + Math.random() * 2, age: 0, life: 0.9, floor: 1e9 }); }
    }
  }
  function drip(key: string) {
    const st = strands.find((s) => s.key === key && s.mode !== "snap");
    if (st && drops.length < MDROP) drops.push({ x: st.ex, y: st.ey - 6, vx: 0, vy: 30, r: 6, age: 0, life: 2, floor: L.cardY + 8 });
  }
  function burst() {
    moundV -= 120;
    for (let k = 0; k < 7 && spikes.length < MSPK; k++) spikes.push({ s: (pill.P * k) / 7 + Math.random() * 8, tilt: (Math.random() - 0.5) * 0.5, len: 12 + Math.random() * 14, age: 0, life: 1.2 + Math.random() * 0.5 });
  }
  const later = (s: number, fn: () => void) => timers.push({ at: clock + s, fn });
  const busy = () => strands.some((s) => s.mode !== "snap" && s.key !== "cur" && !s.key.startsWith("g"));

  function simulate(dt: number, time: number) {
    for (let k = strands.length - 1; k >= 0; k--) {
      const st = strands[k]!;
      st.age += dt;
      const P = st.tgt(), near = nearest(P.x, P.y);
      st.s += loopDiff(st.s, near.s + st.spread * 30) * Math.min(1, dt * (st.mode === "snap" ? 1.5 : 6));
      const root = at(st.s), rx = root.x - root.nx * 3, ry = root.y - root.ny * 3;
      let pin = false;
      if (st.mode === "seek") {
        st.f += (1 - st.f) * Math.min(1, dt * 4);
        const vx = P.x - rx, vy = P.y - ry, vl = Math.hypot(vx, vy) || 1, ease = st.f * st.f * (3 - 2 * st.f);
        const dart = Math.pow(Math.max(0, Math.sin(time * 1.9 + st.phase * 3.1)), 10) * 0.28;
        const len = Math.max(3, vl * st.reachK * 0.85 * ease * (1 + dart));
        const sway = Math.sin(time * 2.7 + st.phase) * (3 + 9 * ease) + Math.sin(time * 5.3 + st.phase * 2) * 2 * ease;
        const kk = 1 - Math.exp(-dt * 6);
        st.ex += (rx + (vx / vl) * len - (vy / vl) * sway - st.ex) * kk;
        st.ey += (ry + (vy / vl) * len + (vx / vl) * sway - st.ey) * kk;
        pin = true;
        st.seg = (Math.hypot(st.ex - rx, st.ey - ry) * 1.08) / (NP - 1);
        if (st.grow && st.age > st.seekFor) { st.mode = "grow"; st.g = 0; }
      } else if (st.mode === "grow" || st.mode === "hold") {
        let gx = P.x, gy = P.y;
        if (st.mode === "grow") {
          st.g = Math.min(1, st.g + dt / 0.3);
          const coil = Math.pow(1 - st.g, 1.6) * 13, a = st.phase + st.g * Math.PI * 2.6;
          gx += Math.cos(a) * coil; gy += Math.sin(a) * coil * 0.8;
          if (st.g >= 1) st.mode = "hold";
        }
        const kk = 1 - Math.exp(-dt * (st.mode === "grow" ? 20 + st.follow : st.follow * 1.4));
        st.ex += (gx - st.ex) * kk; st.ey += (gy - st.ey) * kk;
        pin = true;
        st.seg = (Math.hypot(st.ex - rx, st.ey - ry) * 1.06) / (NP - 1);
      } else {
        st.seg *= Math.exp(-dt * 5.5);
        if (st.seg * (NP - 1) < 1.5) { strands.splice(k, 1); continue; }
      }
      const damp = st.mode === "snap" ? 0.86 : 0.92;
      for (let i = 1; i < NP; i++) {
        const vx = (st.x[i]! - st.px[i]!) * damp, vy = (st.y[i]! - st.py[i]!) * damp;
        st.px[i] = st.x[i]!; st.py[i] = st.y[i]!;
        const mid = Math.sin((i / (NP - 1)) * Math.PI);
        st.x[i] = st.x[i]! + vx + Math.sin(time * 1.6 + st.phase + i * 0.55) * 14 * mid * dt * dt;
        st.y[i] = st.y[i]! + vy + (260 + Math.cos(time * 1.3 + st.phase * 1.3 + i * 0.45) * 14 * mid) * dt * dt;
      }
      st.x[0] = st.px[0] = rx; st.y[0] = st.py[0] = ry;
      if (pin) { st.x[NP - 1] = st.ex; st.y[NP - 1] = st.ey; }
      const len = Math.max(0.01, st.seg);
      for (let it = 0; it < 14; it++) for (let i = 0; i < NP - 1; i++) {
        const dx = st.x[i + 1]! - st.x[i]!, dy = st.y[i + 1]! - st.y[i]!, d = Math.hypot(dx, dy) || 1e-4, diff = (d - len) / d;
        const a = i === 0 ? 0 : 0.5, b = pin && i + 1 === NP - 1 ? 0 : i === 0 ? 1 : 0.5, m = a + b || 1;
        st.x[i] = st.x[i]! + dx * diff * (a / m); st.y[i] = st.y[i]! + dy * diff * (a / m);
        st.x[i + 1] = st.x[i + 1]! - dx * diff * (b / m); st.y[i + 1] = st.y[i + 1]! - dy * diff * (b / m);
      }
      for (let pass = 0; pass < 2; pass++) for (let i = 1; i < NP - 1; i++) {
        st.x[i] = st.x[i]! + ((st.x[i - 1]! + st.x[i + 1]!) / 2 - st.x[i]!) * 0.22;
        st.y[i] = st.y[i]! + ((st.y[i - 1]! + st.y[i + 1]!) / 2 - st.y[i]!) * 0.22;
      }
      if (!Number.isFinite(st.x[NP - 1]!)) { st.x.fill(rx); st.y.fill(ry); st.px.fill(rx); st.py.fill(ry); }
    }
    const lead = [...strands].reverse().find((s) => s.mode !== "snap");
    const holding = lead && lead.mode !== "seek";
    let mt = 0;
    const cx = geo?.cx ?? 0;
    if (lead) {
      const P = lead.tgt(), near = nearest(P.x, P.y), e = at(moundS);
      mt = holding ? 5 + 14 * Math.min(1, near.dist / 220) : 3 + 9 * lead.f;
      moundS += loopDiff(moundS, near.s) * Math.min(1, dt * 6);
      const tx = P.x - e.x, ty = P.y - e.y, tl = Math.hypot(tx, ty) || 1;
      moundDir = { x: e.nx * 0.55 + (tx / tl) * 0.45, y: e.ny * 0.55 + (ty / tl) * 0.45 };
      lean += (clamp((P.x - cx) / (pill.w * 1.5), -1, 1) - lean) * Math.min(1, dt * 4);
    } else if (pointer.in) lean += (clamp((pointer.x - cx) / (pill.w * 1.5), -1, 1) - lean) * Math.min(1, dt * 4);
    else lean -= lean * Math.min(1, dt * 4);
    moundV += ((mt - mound) * 150 - moundV * 9) * dt;
    mound += moundV * dt;
    for (let k = spikes.length - 1; k >= 0; k--) { spikes[k]!.age += dt; if (spikes[k]!.age > spikes[k]!.life) spikes.splice(k, 1); }
    for (let k = drops.length - 1; k >= 0; k--) {
      const d = drops[k]!;
      d.age += dt; d.vy += 520 * dt; d.vx *= Math.exp(-dt * 2); d.vy *= Math.exp(-dt);
      d.x += d.vx * dt; d.y += d.vy * dt; d.r *= Math.exp(-dt * (d.floor < 1e8 ? 0.3 : 1.5));
      if (d.y > d.floor || d.age > d.life || (d.floor > 1e8 && nearest(d.x, d.y).dist < -d.r)) drops.splice(k, 1);
    }
  }

  /** Keeps a strand on the pointer while it's over the stage: reaching from afar, gripping up close. */
  function followPointer(f: Frame) {
    const cur = strands.find((s) => s.key === "cur" && s.mode !== "snap");
    if (!f.pointer.in || f.reduced) { if (cur) snap((s) => s === cur, false); return; }
    const d = nearest(f.pointer.x, f.pointer.y).dist;
    if (!cur) { if (d < Math.max(160, (geo?.rx ?? 200) * 0.9)) grab("cur", T.cursor(), false); return; }
    if (d < 70 && cur.mode === "seek") { cur.mode = "grow"; cur.g = 0; }
    else if (d > 140 && cur.mode === "hold") { cur.mode = "seek"; cur.f = 0.6; }
    else if (d > Math.max(220, (geo?.rx ?? 200) * 1.2)) snap((s) => s === cur, false);
  }

  function render(acc: RGB, dark: boolean) {
    if (!geo) return;
    const live = strands.slice(-MS);
    let minX = pill.x, minY = pill.y, maxX = pill.x + pill.w, maxY = pill.y + pill.h;
    const box = (x: number, y: number) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); };
    pts.fill(0);
    live.forEach((st, si) => {
      const g2 = st.mode === "seek" ? 0.55 + 0.45 * st.f : 1;
      for (let i = 0; i < NP; i++) {
        const fr = i / (NP - 1);
        let r = st.width * (3.0 - 1.9 * fr) * g2;
        if (st.mode === "hold" || st.mode === "grow") r *= 1 + 0.24 * Math.sin(fr * 9 - clock * 6 + st.phase) * Math.sin(fr * Math.PI);
        if (st.mode === "snap") r *= 1.15;
        const o = (si * NP + i) * 4;
        pts[o] = st.x[i]!; pts[o + 1] = st.y[i]!; pts[o + 2] = Math.max(0.55, r); pts[o + 3] = 1;
        box(st.x[i]!, st.y[i]!);
      }
    });
    spk.fill(0); spkR.fill(0);
    spikes.forEach((sp, k) => {
      const p = sp.age / sp.life;
      const up = p < 0.15 ? 1 - Math.pow(1 - p / 0.15, 3) : p > 0.45 ? Math.max(0, 1 - (p - 0.45) / 0.55) : 1;
      const len = sp.len * (p > 0.45 ? up * up * (3 - 2 * up) : up), b = at(sp.s);
      const ang = Math.atan2(b.ny, b.nx) + sp.tilt + Math.sin(sp.age * 14) * Math.exp(-sp.age * 3) * 0.35;
      const tx = b.x + Math.cos(ang) * len, ty = b.y + Math.sin(ang) * len;
      spk.set([b.x - b.nx * 2, b.y - b.ny * 2, tx, ty], k * 4);
      spkR[k * 4] = 2.6 * Math.min(1, up + 0.2); spkR[k * 4 + 1] = len > 0.6 ? 1 : 0;
      box(tx, ty);
    });
    drp.fill(0);
    drops.forEach((d, k) => { drp.set([d.x, d.y, d.r, 1], k * 4); box(d.x, d.y); });
    const me = at(moundS), mlen = Math.max(0, mound), mr = mlen > 0.3 ? 27 * Math.min(1, mound / 6) : 0;
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.clearColor(0, 0, 0, 0); gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.uniform2f(U.uRes!, canvas.width, canvas.height); gl!.uniform1f(U.uDpr!, geo.dpr);
    gl!.uniform4f(U.uPill!, pill.x, pill.y, pill.w, pill.h);
    gl!.uniform4fv(U.uPts!, pts); gl!.uniform1f(U.uCount!, live.length);
    gl!.uniform4fv(U.uSpk!, spk); gl!.uniform4fv(U.uSpkR!, spkR); gl!.uniform4fv(U.uDrop!, drp);
    gl!.uniform4f(U.uMound!, me.x - me.nx * 6, me.y - me.ny * 6, me.x + moundDir.x * mlen, me.y + moundDir.y * mlen);
    gl!.uniform2f(U.uMoundR!, mr, mr * 0.45); gl!.uniform1f(U.uLean!, lean);
    gl!.uniform3f(U.uAcc!, acc[0] / 255, acc[1] / 255, acc[2] / 255);
    // the accent halo stands in for the original contact shadow; softer on a light page
    gl!.uniform1f(U.uGlow!, dark ? 0.42 : 0.28);
    const pad = 40, W = geo.W, H = geo.H;
    const x0 = Math.max(0, minX - pad), x1 = Math.min(W, maxX + pad), y0 = Math.max(0, minY - pad), y1 = Math.min(H, maxY + pad);
    const X = (v: number) => (v / W) * 2 - 1, Y = (v: number) => 1 - (v / H) * 2;
    quad.set([X(x0), Y(y0), X(x1), Y(y0), X(x0), Y(y1), X(x1), Y(y1)]);
    gl!.bufferData(gl!.ARRAY_BUFFER, quad, gl!.DYNAMIC_DRAW);
    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
  }

  return {
    resize(g) {
      geo = g;
      L = symLayout(g);
      const p = L.pill;
      Object.assign(pill, { x: p.x, y: p.y, w: p.w, h: p.h, r: p.h / 2, ls: p.w - p.h });
      pill.P = 2 * pill.ls + 2 * Math.PI * pill.r;
    },
    event(it, f) {
      if (f.reduced) return;
      snap((s) => s.key.startsWith("g"), false);
      idleFor = 0;
      const k = it.index ?? 0, slot = k % 3;
      if (it.kind === "search") grab(`s${slot}`, T.chip(slot));
      else if (it.kind === "page") moundV -= 40;
      else if (it.kind === "draft") {
        snap((s) => s.key.startsWith("s"), k === 0);
        grab(`d${slot}`, T.card(slot), true, 0.3);
        later(1.1, () => drip(`d${slot}`));
        later(1.5, () => snap((s) => s.key === `d${slot}`, false));
      } else if (it.kind === "score") {
        grab(`q${slot}`, T.card(slot), true, 0.25);
        later(1.3, () => snap((s) => s.key === `q${slot}`, it.pass === false));
      } else if (it.kind === "done") { snap((s) => s.key !== "cur", false); burst(); }
      else if (it.kind === "error") snap((s) => s.key !== "cur", true);
      else moundV -= 30;
    },
    frame(f) {
      pointer = f.pointer;
      if (!f.reduced) {
        clock = f.clock;
        for (let i = timers.length - 1; i >= 0; i--) if (timers[i]!.at <= clock) timers.splice(i, 1)[0]!.fn();
        followPointer(f);
        // nothing happening for a while: two strands wander, so a long search still looks alive
        idleFor = busy() ? 0 : idleFor + f.dt;
        if (f.view.going && idleFor > 2.5 && !strands.some((s) => s.key.startsWith("g") && s.mode !== "snap")) { grab("g0", T.ghost(0), false); grab("g1", T.ghost(1), false); }
        if (!f.view.going) snap((s) => s.key.startsWith("g"), false);
        const real = f.dt, steps = Math.ceil(real / 0.02), dt = real / Math.max(1, steps);
        for (let k = 0; k < steps; k++) simulate(dt, clock);
      }
      render(f.pal.acc, f.pal.dark);
    },
    destroy() {
      strands = []; spikes = []; drops = [];
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
  };
}
