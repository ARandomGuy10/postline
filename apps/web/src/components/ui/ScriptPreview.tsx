import { OUTPUT_INFO, type Output } from "@postline/shared";
import { Icon } from "./Icon";
import "./PlatformPreview.css";
import "./ScriptPreview.css";

/** About how long a script runs when spoken: 2.5 words a second, a calm talking pace. */
export const spokenSeconds = (text: string): number => Math.round(text.split(/\s+/).filter(Boolean).length / 2.5);

/**
 * A script (or clip picks, or a reel plan) on Postline's paper: the hook first, then one numbered
 * line per spoken line, then the shot list from the research notes. Shown in Review and the post
 * drawer instead of a feed preview, because these never go to a feed as they are.
 */
export function ScriptPreview({ output, hook, body, shots, compact }: { output: Output; hook: string; body: string; shots?: string | null; compact?: boolean }) {
  const lines = body.split("\n").map((l) => l.trim()).filter(Boolean);
  // The hook is usually the first line said; don't print it twice.
  const said = lines[0] && hook && lines[0].replace(/\W/g, "").toLowerCase() === hook.replace(/\W/g, "").toLowerCase() ? lines.slice(1) : lines;
  const secs = spokenSeconds([hook, ...said].join(" "));
  const shotLines = (shots ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
  return (
    <figure className="pl-pv pl-sp" data-compact={compact || undefined}>
      {!compact && <figcaption className="pl-pv__as"><Icon name="script" size={14} /> {OUTPUT_INFO[output].one}, about {secs} seconds spoken</figcaption>}
      <article className="pl-paper pl-sp__paper" aria-label={OUTPUT_INFO[output].one}>
        {hook && <p className="pl-sp__hook">{hook}</p>}
        <ol className="pl-sp__lines">{said.map((l, i) => <li key={i}>{l}</li>)}</ol>
        {shotLines.length > 0 && (
          <div className="pl-sp__shots">
            <b><Icon name="camera" size={14} />Shots</b>
            <ul>{shotLines.map((l, i) => <li key={i}>{l.replace(/^[-*\d.)\s]+/, "")}</li>)}</ul>
          </div>
        )}
      </article>
      <div className="pl-pv__meta"><span>{said.length + (hook ? 1 : 0)} lines</span><span>{secs} s</span></div>
    </figure>
  );
}
