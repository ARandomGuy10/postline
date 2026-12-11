import type { PostMetrics } from "@postline/shared";
import { engagementRate } from "@postline/shared";
import { fmtCount, fmtDay } from "../lib/format";
import { METRIC_LABELS, metricsLine } from "../lib/metrics";
import type { MetricsCapture } from "../lib/api";
import "./MetricsList.css";

/** The latest numbers of a sent post, then each earlier read on one line. */
export function MetricsList({ captures }: { captures: MetricsCapture[] }) {
  const latest = captures.at(-1);
  if (!latest) return <p className="pl-metrics__empty">Your scheduler reports numbers about a day after the post goes out. They show here then.</p>;
  const shown = METRIC_LABELS.filter(([k]) => latest[k] != null);
  const rate = engagementRate(latest);
  return (
    <div className="pl-metrics">
      <dl className="pl-metrics__grid">
        {shown.map(([k, label]) => (
          <div key={k}><dt>{label}</dt><dd>{fmtCount(latest[k as keyof PostMetrics])}</dd></div>
        ))}
        {rate != null && <div title="Reactions, replies, reposts, shares, saves and clicks, per impression"><dt>Engaged</dt><dd>{rate}%</dd></div>}
      </dl>
      {captures.length > 1 && (
        <ul className="pl-metrics__reads" aria-label="Earlier reads">
          {captures.slice(0, -1).reverse().map((c) => <li key={c.captured_at}><time dateTime={c.captured_at}>{fmtDay(c.captured_at)}</time> {metricsLine(c)}</li>)}
        </ul>
      )}
      <p className="pl-metrics__when">Read {fmtDay(latest.captured_at)}</p>
    </div>
  );
}
