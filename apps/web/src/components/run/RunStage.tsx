import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { RUN_STAGES, fmtClock, type RailStep, type RunView } from "../../lib/runView";
import { useAppearance, type RunVisual } from "../../lib/theme";
import { Icon, type IconName } from "../ui";
import { stageGeo, type Engine, type Frame, type Geo, type Pointer } from "./engine";
import { readPalette, type Pal } from "./palette";
import { createReactor } from "./reactor";
import { createSphere } from "./sphere";
import { createSymbiote, symLayout } from "./symbiote";
import "./RunStage.css";

const CREATE: Record<RunVisual, (c: HTMLCanvasElement) => Engine | null> = { symbiote: createSymbiote, reactor: createReactor, sphere: createSphere };
const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The live run's stage: the five pipeline stages in a rail, one of three visuals beside them.
 * The visuals are plain canvas/WebGL engines (engine.ts); this component owns the one animation loop,
 * feeds them each new feed item once, and tracks the pointer so everything leans toward it.
 */
export function RunStage({ view, visual }: { view: RunView; visual: RunVisual }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewRef = useRef(view);
  viewRef.current = view;
  const pointer = useRef<Pointer & { down: { x: number; y: number; moved: boolean } | null }>({ x: 0, y: 0, in: false, down: null });
  const engineRef = useRef<Engine | null>(null);
  const frameRef = useRef<Frame | null>(null);
  const palRef = useRef<Pal | null>(null);
  const dirty = useRef(true);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [noGl, setNoGl] = useState(false);
  const appearance = useAppearance();

  useEffect(() => {
    if (stageRef.current) palRef.current = readPalette(stageRef.current);
    dirty.current = true;
  }, [appearance]);
  useEffect(() => { dirty.current = true; }, [view]);

  useEffect(() => {
    const stage = stageRef.current, canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const engine = CREATE[visual](canvas);
    engineRef.current = engine;
    setNoGl(!engine);
    palRef.current ??= readPalette(stage);
    const reduced = reducedMotion();
    let g: Geo | null = null;
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      g = stageGeo(stage.clientWidth, stage.clientHeight, dpr);
      canvas.width = Math.round(g.W * dpr);
      canvas.height = Math.round(g.H * dpr);
      engine?.resize(g);
      setGeo(g);
      dirty.current = true;
    });
    ro.observe(stage);
    // items already in the log when the view opens are state, not news: only later ones animate
    let lastSeq = viewRef.current.items.at(-1)?.seq ?? -1;
    const t0 = performance.now();
    let prev = t0, raf = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!g || !palRef.current) return;
      if (reduced && !dirty.current) return;
      dirty.current = false;
      const dt = reduced ? 0 : Math.max(1 / 240, Math.min(0.25, (now - prev) / 1000));
      prev = now;
      const f: Frame = { geo: g, view: viewRef.current, pal: palRef.current, clock: Math.max(0, (now - t0) / 1000), dt, pointer: pointer.current, reduced };
      frameRef.current = f;
      for (const it of f.view.items) if (it.seq > lastSeq) { lastSeq = it.seq; engine?.event(it, f); }
      engine?.frame(f);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      engine?.destroy();
      engineRef.current = null;
    };
  }, [visual]);

  const local = (e: ReactPointerEvent) => {
    const r = stageRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const onMove = (e: ReactPointerEvent) => {
    const { x, y } = local(e), p = pointer.current;
    const dx = x - p.x, dy = y - p.y;
    Object.assign(p, { x, y, in: e.pointerType !== "touch" || !!p.down });
    if (p.down) {
      if (Math.hypot(x - p.down.x, y - p.down.y) > 4) p.down.moved = true;
      if (p.down.moved) engineRef.current?.drag?.(dx, dy, frameRef.current!);
    }
    dirty.current = true;
  };
  const onDown = (e: ReactPointerEvent) => {
    const { x, y } = local(e);
    Object.assign(pointer.current, { x, y, in: true, down: { x, y, moved: false } });
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onUp = (e: ReactPointerEvent) => {
    const p = pointer.current, { x, y } = local(e);
    if (p.down && !p.down.moved && frameRef.current) engineRef.current?.tap?.(x, y, frameRef.current);
    p.down = null;
    if (e.pointerType === "touch") p.in = false;
    dirty.current = true;
  };

  return (
    <div className="pl-rsw">
      <Rail view={view} />
      <div
      ref={stageRef}
      className={`pl-rs pl-rs--${visual}`}
      onPointerMove={onMove}
      onPointerDown={onDown}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onPointerLeave={() => { pointer.current.in = false; pointer.current.down = null; dirty.current = true; }}
    >
      <canvas key={visual} ref={canvasRef} className="pl-rs__canvas" aria-hidden="true" />
      {geo && visual === "symbiote" && <SymbioteDom view={view} geo={geo} fallback={noGl} />}
      </div>
    </div>
  );
}

/** The chips, draft cards and status label the symbiote's strands reach for. */
function SymbioteDom({ view, geo, fallback }: { view: RunView; geo: Geo; fallback: boolean }) {
  const L = symLayout(geo);
  // each slot shows the newest search (or draft) whose number lands in it
  const latest = (n: number, slot: number) => { for (let j = n - 1; j >= 0; j--) if (j % 3 === slot) return j; return -1; };
  // on a narrow stage all three slots share the middle, so only the newest is shown
  const shown = (n: number, slot: number) => geo.wide || (n > 0 && (n - 1) % 3 === slot);
  const label = view.failed ? "Stopped" : !view.going ? "Ready for you" : `${view.nowLabel}  ${fmtClock(view.elapsed)}`;
  return (
    <>
      {fallback && <div className="pl-rs__pill" style={{ left: L.pill.x, top: L.pill.y, width: L.pill.w, height: L.pill.h }} />}
      <div className="pl-rs__plabel" style={{ left: geo.cx, top: geo.cy }}>{label}</div>
      {[0, 1, 2].map((slot) => {
        const j = latest(view.counts.searches, slot);
        return (
          <div key={`c${slot}`} className={`pl-rs__chip${j >= 0 && shown(view.counts.searches, slot) ? " is-in" : ""}`} style={{ left: L.cols[slot], top: L.chipY + (slot === 1 ? -14 : 0) }}>
            {view.sources[j] ?? ""}
          </div>
        );
      })}
      {[0, 1, 2].map((slot) => {
        const j = latest(view.counts.drafts, slot), d = view.drafts[j];
        const state = d?.pass == null ? "" : d.pass ? " is-pass" : " is-fail";
        return (
          <div key={`d${slot}`} className={`pl-rs__card${j >= 0 && shown(view.counts.drafts, slot) ? " is-in" : ""}${state}`} style={{ left: L.cols[slot], top: L.cardY, width: L.cardW }}>
            <b>
              Draft {j + 1}
              <span>{d?.score ?? ""}</span>
            </b>
            <p>{d?.hook ?? "Writing"}</p>
          </div>
        );
      })}
    </>
  );
}

const KIND_ICON: Record<RailStep["kind"], IconName> = { connect: "plug", research: "search", ideas: "bulb", create: "write", check: "gauge", you: "eye", publish: "send" };

/**
 * The run's steps top to bottom: done ones green, the current one lit with its line filling.
 * Runs that carry their pipeline show its own steps; older runs show the five stages.
 */
function Rail({ view }: { view: RunView }) {
  const rows: RailStep[] = view.rail ?? RUN_STAGES.map((s, i) => ({ ...view.stages[i]!, key: s.key, label: s.label, kind: (["connect", "research", "create", "check", "you"] as const)[i]! }));
  const last = rows.length - 1;
  return (
    <ol className="pl-rs__rail" aria-label="Recipe steps">
      {rows.map((st, i) => {
        const state = view.failed && st.state === "now" ? "fail" : st.state;
        const time = st.secs == null ? (st.state === "now" && i === last ? "Now" : "") : fmtClock(st.secs);
        const fill = st.state === "now" && view.going && i < last ? view.frac : 0;
        return (
          <li key={st.key} className={`pl-rs__stage is-${state}`} aria-current={st.state === "now" ? "step" : undefined} style={{ "--f": `${Math.round(fill * 100)}%` } as React.CSSProperties}>
            <span className="pl-rs__node">
              <Icon name={state === "fail" ? "alert" : KIND_ICON[st.kind]} size={16} />
            </span>
            <span className="pl-rs__label">
              <b>{st.label}</b>
              <span>{st.status}</span>
              {time && <time>{time}</time>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
