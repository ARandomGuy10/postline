import { useEffect, useRef } from "react";
import { fmtTime } from "../../lib/format";
import { RUN_STAGES, fmtClock, type ItemKind, type RunView } from "../../lib/runView";
import { Icon, type IconName } from "../ui";
import "./RunPanel.css";

const ICON: Record<ItemKind, IconName> = { connect: "plug", search: "search", page: "link", draft: "write", score: "gauge", note: "message", error: "alert", done: "done" };

/** Beside the stage: what it's doing now, four counters and the timeline of what Claude did. */
export function RunPanel({ view, meta }: { view: RunView; meta: string }) {
  const c = view.counts;
  const now = view.failed ? "Stopped" : view.going ? view.nowLabel : "Ready for you";
  const listRef = useRef<HTMLDivElement>(null);
  const items = view.items.slice(-40);
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [items.length]);
  const pips = (n: number, cls: (k: number) => string) => (
    <span className="pl-rp__pips" aria-hidden="true">
      {Array.from({ length: Math.min(12, n) }, (_, k) => <i key={k} className={cls(k)} />)}
    </span>
  );
  const scoredDrafts = view.drafts;
  let lastStage = "";
  return (
    <div className="pl-rp">
      <div className="pl-rp__head">
        <div className="pl-rp__now">
          {now}
          <span>
            {fmtClock(view.elapsed)} elapsed{meta && `, ${meta}`}
          </span>
        </div>
        <span className={`pl-rp__live${view.going ? " is-live" : view.failed ? " is-failed" : ""}`}>{view.going ? "Live" : view.failed ? "Failed" : "Done"}</span>
      </div>
      <div className="pl-rp__meters">
        <div>
          <span>Searches</span>
          <b>{c.searches}</b>
          {pips(Math.max(4, c.searches), (k) => (k < c.searches ? "is-on" : ""))}
        </div>
        <div>
          <span>Pages read</span>
          <b>{c.pages}</b>
          {pips(Math.max(4, c.pages), (k) => (k < c.pages ? "is-on" : ""))}
        </div>
        <div>
          <span>Drafts</span>
          <b>
            {c.drafts}
            <small> / {c.target}</small>
          </b>
          {pips(c.target, (k) => (k < c.drafts ? "is-on" : ""))}
        </div>
        <div>
          <span>Above your bar</span>
          <b>
            {c.passed}
            <small> / {c.drafts}</small>
          </b>
          {pips(Math.max(1, c.target), (k) => { const p = scoredDrafts[k]?.pass; return p == null ? "" : p ? "is-ok" : "is-no"; })}
        </div>
      </div>
      <div className="pl-rp__tlw" ref={listRef}>
        {items.length === 0 ? (
          <p className="pl-rp__empty">{view.going ? "Steps show up here as Claude works" : "No steps recorded"}</p>
        ) : (
          <ol className="pl-rp__tl" aria-live={view.going ? "polite" : "off"}>
            {items.map((it, k) => {
              const group = it.head ?? RUN_STAGES[it.stage]!.label;
              const head = group !== lastStage ? group : null;
              lastStage = group;
              const miss = it.kind === "error" || it.pass === false;
              return (
                <li key={it.seq} className={`pl-rp__item pl-rp__item--${it.kind}${miss ? " is-miss" : ""}${k === items.length - 1 && view.going ? " is-last" : ""}`}>
                  {head && <h4>{head}</h4>}
                  <div className="pl-rp__row">
                    <span className="pl-rp__k"><Icon name={ICON[it.kind]} size={13} /></span>
                    <span className="pl-rp__text">
                      {it.text}
                      {it.score != null && <span className="pl-rp__sc">{it.score}</span>}
                      {it.sub && <q>{it.sub}</q>}
                    </span>
                    <time dateTime={it.at}>{fmtTime(it.at)}</time>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}
