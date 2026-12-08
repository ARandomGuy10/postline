import type { RunPhase } from "@postline/shared";
import "./RunCore.css";

// The live run's centrepiece: rings that turn while Claude works, the phases on
// the outer ring, and a signal that travels to the phase Claude is in. All
// colour comes from the tone class (accent while working, positive, negative).

const NODES: { key: RunPhase; label: string }[] = [
  { key: "connect", label: "Connect" },
  { key: "research", label: "Research" },
  { key: "write", label: "Write" },
  { key: "score", label: "Score" },
  { key: "done", label: "Review" },
];
const R = 150;
const C = 200;
const angleOf = (i: number) => -90 + i * (360 / NODES.length);
const at = (deg: number, r = R) => ({ x: C + r * Math.cos((deg * Math.PI) / 180), y: C + r * Math.sin((deg * Math.PI) / 180) });

export type CoreTone = "idle" | "live" | "done" | "fail";

export function RunCore({ phase, tone, center }: { phase: RunPhase; tone: CoreTone; center: string }) {
  const idx = phase === "failed" ? -1 : phase === "queue" ? -1 : NODES.findIndex((n) => n.key === phase);
  const reached = phase === "failed" ? 0 : Math.max(idx, 0);
  // Arc from the first node to the current one, drawn as a dash on the ring.
  const circ = 2 * Math.PI * R;
  const arc = phase === "queue" ? 0 : (circ * reached) / NODES.length;
  return (
    <div className={`pl-core pl-core--${tone}`}>
      <svg viewBox="-70 -10 540 420" role="img" aria-label={`Phase: ${phase === "done" ? "finished" : phase}`}>
        <defs>
          <radialGradient id="pl-core-orb" cx="50%" cy="38%" r="62%">
            <stop offset="0%" className="pl-core__stop1" />
            <stop offset="55%" className="pl-core__stop2" />
            <stop offset="100%" className="pl-core__stop3" />
          </radialGradient>
        </defs>
        <g className="pl-core__spin pl-core__spin--slow">
          <circle cx={C} cy={C} r={184} className="pl-core__ring pl-core__ring--dash" />
        </g>
        <g className="pl-core__spin pl-core__spin--rev">
          {Array.from({ length: 72 }, (_, i) => {
            const a = at(i * 5, 120);
            const b = at(i * 5, i % 6 === 0 ? 110 : 115);
            return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="pl-core__tick" />;
          })}
        </g>
        <circle cx={C} cy={C} r={R} className="pl-core__ring" />
        <circle
          cx={C} cy={C} r={R}
          className="pl-core__progress"
          strokeDasharray={`${arc} ${circ}`}
          transform={`rotate(-90 ${C} ${C})`}
        />
        {tone === "live" && (
          <g className="pl-core__orbit" style={{ transform: `rotate(${angleOf(Math.max(idx, 0)) + 90}deg)` }}>
            <circle cx={C} cy={C - R} r={5} className="pl-core__signal" />
            <circle cx={C} cy={C - R} r={12} className="pl-core__signal-halo" />
          </g>
        )}
        {NODES.map((n, i) => {
          const p = at(angleOf(i));
          const lp = at(angleOf(i), R + 30);
          const state = phase === "failed" ? (i <= reached ? "fail" : "next") : i < idx || phase === "done" ? "past" : i === idx ? "now" : "next";
          return (
            <g key={n.key} className={`pl-core__node pl-core__node--${state}`}>
              {state === "now" && tone === "live" && <circle cx={p.x} cy={p.y} r={16} className="pl-core__pulse" />}
              <circle cx={p.x} cy={p.y} r={state === "now" ? 9 : 6} className="pl-core__dot" />
              <text x={lp.x} y={lp.y} textAnchor={Math.abs(lp.x - C) < 8 ? "middle" : lp.x > C ? "start" : "end"} dominantBaseline="middle" className="pl-core__label">
                {n.label}
              </text>
            </g>
          );
        })}
        <circle cx={C} cy={C} r={78} className="pl-core__glow" />
        <circle cx={C} cy={C} r={64} fill="url(#pl-core-orb)" className="pl-core__orb" />
        <circle cx={C} cy={C} r={64} className="pl-core__orb-rim" />
        <text x={C} y={C} textAnchor="middle" dominantBaseline="central" className="pl-core__center">
          {center}
        </text>
      </svg>
    </div>
  );
}
