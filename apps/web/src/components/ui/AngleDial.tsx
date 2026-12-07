import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import "./AngleDial.css";

const STEP = 15;
const snap = (deg: number) => ((Math.round(deg / STEP) * STEP) % 360 + 360) % 360;

/**
 * A round dial for a direction in degrees (0 = up, clockwise). Drag the knob, click anywhere on the ring,
 * or use the arrow keys; it snaps to 15 degree steps.
 */
export function AngleDial({ label, value, onChange }: { label: string; value: number; onChange: (deg: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const fromPointer = (e: PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    const deg = snap((Math.atan2(x, -y) * 180) / Math.PI);
    if (deg !== value) onChange(deg);
  };
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? STEP : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -STEP : 0;
    if (!d) return;
    e.preventDefault();
    onChange(snap(value + d));
  };
  return (
    <div className="pl-dial">
      <div
        ref={ref}
        className="pl-dial__ring"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={345}
        aria-valuenow={value}
        aria-valuetext={`${value} degrees`}
        onKeyDown={onKey}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e); }}
        onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e); }}
      >
        <span className="pl-dial__hand" style={{ rotate: `${value}deg` }}><i /></span>
      </div>
      <span className="pl-dial__value">{value}°</span>
    </div>
  );
}
