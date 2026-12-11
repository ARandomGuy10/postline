import type { CSSProperties } from "react";
import type { ParsedScore } from "../../lib/score";
import { needsMedia, slopCheck } from "@postline/shared";
import { Icon } from "./Icon";
import "./Score.css";

/** Score with its bar and a tick at the project's threshold. */
export function ScoreBar({ score, bar }: { score: number | null; bar: number }) {
  if (score === null) return <span className="pl-scorebar" style={{ color: "var(--text-faint)" }}>Not scored</span>;
  const tone = score >= bar ? "var(--text)" : "var(--caution)";
  return (
    <span className="pl-scorebar" title={`Score ${score}, your bar is ${bar}`} style={{ "--tone": tone } as CSSProperties}>
      <b>{score}</b>
      <span className="pl-scorebar__track">
        <i style={{ width: `${score}%` }} />
        <span className="pl-scorebar__bar" style={{ left: `${bar}%` }} />
      </span>
    </span>
  );
}

/** How the score was built: each part, its points out of its max, and why. */
export function ScoreBreakdown({ score }: { score: ParsedScore }) {
  return (
    <div className="pl-parts">
      {score.breakdown.map((p) => (
        <div className="pl-part" key={p.key}>
          <span>{p.label}</span>
          <span className="pl-part__v">{p.points} / {p.max}</span>
          <span className="pl-part__track"><i style={{ width: `${(p.points / p.max) * 100}%` }} /></span>
          {p.reason && <span className="pl-part__why">{p.reason}</span>}
        </div>
      ))}
    </div>
  );
}

export function RuleCheck({ check, persona }: { check: ParsedScore["ruleCheck"] | null; persona?: string }) {
  if (!check) return null;
  return (
    <div className="pl-rules" data-passed={check.passed}>
      <Icon name={check.passed ? "safe" : "unsafe"} />
      <div>
        {check.passed ? `Safe to post${persona ? `, written as ${persona}` : ""}` : "Breaks a project rule"}
        {!check.passed && check.failures.length > 0 && <ul>{check.failures.map((f) => <li key={f}>{f}</li>)}</ul>}
      </div>
    </div>
  );
}

/** An image, video or carousel post with no file: the scheduler won't get it. Renders nothing otherwise. */
export function NeedsMedia({ format, mediaCount }: { format: string; mediaCount: number | undefined }) {
  if (mediaCount === undefined || !needsMedia(format, mediaCount)) return null;
  return (
    <div className="pl-rules" data-passed="false" role="note">
      <Icon name="image" />
      <div>
        Needs media: won't be sent
        <ul><li>Add the {format === "video" ? "video" : "image"} before approving, or it stays approved and never reaches your scheduler</li></ul>
      </div>
    </div>
  );
}

/** Phrasing that reads as AI-written (see slopCheck in shared). Renders nothing when the text is clean. */
export function SlopFlags({ text }: { text: string }) {
  const flags = slopCheck(text);
  if (!flags.length) return null;
  return (
    <div className="pl-slop" role="note">
      <Icon name="scan" />
      <div>
        Sounds generic
        <ul>{flags.map((f) => <li key={f.match}><b>{f.match}</b>, {f.why}</li>)}</ul>
      </div>
    </div>
  );
}
