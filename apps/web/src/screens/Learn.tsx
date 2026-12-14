import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { Button, EmptyHero, EmptyState, FoldRow, Ghost, Pager, ProjectDot, SearchBox, SectionLabel, Segmented, Sk, SkLines, StatTile, StatTiles, type PageSize } from "../components/ui";
import type { MetricsRow } from "../lib/api";
import { fmtCount, fmtDay, plural } from "../lib/format";
import { metricsLine } from "../lib/metrics";
import { useOverlayParam, useProject } from "../lib/project";
import { useLearnings, useMetrics, usePosts } from "../lib/queries";
import { ResultRow } from "../components/ResultRow";
import "./Learn.css";

const BARS = [38, 52, 44, 70, 58, 82, 64, 90, 72, 60, 78, 96];
const RANGES = [{ value: 7, label: "7 days" }, { value: 30, label: "30 days" }, { value: 90, label: "90 days" }];
const FORMAT: Record<string, string> = { text: "Text", image: "Image", video: "Video", thread: "Thread", carousel: "Carousel" };

/** A faded preview of the results screen: three numbers and a weekly chart. */
function ResultsGhost() {
  return (
    <div className="pl-res__ghost">
      <div className="pl-res__tiles">
        {["Impressions", "Engagement", "Best post"].map((l) => (
          <div key={l} className="pl-res__tile"><span>{l}</span><Ghost h={28} w="60%" /></div>
        ))}
      </div>
      <div className="pl-res__chart">
        {BARS.map((h, i) => <Ghost key={i} h={`${h}%`} />)}
      </div>
    </div>
  );
}

/** Average engagement rate per group (format or pipeline), best first, only over posts with numbers. */
function byGroup(rows: MetricsRow[], key: (r: MetricsRow) => string) {
  const groups = new Map<string, { n: number; impressions: number; engagements: number }>();
  for (const r of rows) {
    if (!r.capturedAt) continue;
    const g = groups.get(key(r)) ?? { n: 0, impressions: 0, engagements: 0 };
    g.n++;
    g.impressions += r.impressions ?? r.views ?? 0;
    g.engagements += r.engagements;
    groups.set(key(r), g);
  }
  return [...groups.entries()]
    .map(([name, g]) => ({ name, n: g.n, avgImpressions: Math.round(g.impressions / g.n), rate: g.impressions ? Math.round((g.engagements / g.impressions) * 1000) / 10 : null }))
    .sort((a, b) => (b.rate ?? -1) - (a.rate ?? -1));
}

export function Learn() {
  const { slug, project, projects } = useProject();
  const projectParam = slug === "all" ? undefined : slug;
  const [days, setDays] = useState(30);
  const from = useMemo(() => new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10), [days]);
  const report = useMetrics({ project: projectParam ?? "all", from });
  const learned = useLearnings(projectParam);
  const posted = usePosts({ project: projectParam, stage: "posted", pageSize: 10 });
  const review = usePosts({ project: projectParam, stage: "review", pageSize: 10 });
  const [, openRun] = useOverlayParam("run");
  const [, openPost] = useOverlayParam("post");
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<PageSize>(10);

  const d = report.data;
  const rows = useMemo(() => (d?.posts ?? []).filter((r) => !q || r.hook.toLowerCase().includes(q.toLowerCase())), [d, q]);
  const formats = useMemo(() => byGroup(d?.posts ?? [], (r) => FORMAT[r.format] ?? r.format), [d]);
  const pipelineName = (r: MetricsRow) => {
    const p = projects.find((x) => x.id === r.projectId)?.pipelines.find((x) => x.id === r.pipelineId);
    return p ? (project ? p.name : `${projects.find((x) => x.id === r.projectId)?.name}: ${p.name}`) : "Other";
  };
  const pipelines = useMemo(() => byGroup(d?.posts ?? [], pipelineName), [d, projects]); // eslint-disable-line react-hooks/exhaustive-deps
  const best = useMemo(() => [...(d?.posts ?? [])].filter((r) => r.capturedAt).sort((a, b) => (b.engagementRate ?? -1) - (a.engagementRate ?? -1))[0], [d]);

  const nPosted = posted.data?.total ?? 0;
  const waiting = review.data?.total ?? 0;

  if (report.isLoading || posted.isLoading) {
    return (
      <div className="pl-page pl-res" aria-busy="true">
        <div><Sk w={120} /><Sk w={260} h={44} style={{ marginTop: 8 }} /></div>
        <SkLines n={3} h={20} />
      </div>
    );
  }

  if (!d?.totals.measured) {
    return (
      <div className="pl-page pl-res pl-res--empty">
        <h1>Learn</h1>
        {nPosted > 0 ? (
          <EmptyHero
            title="Numbers are on their way"
            ghost={<ResultsGhost />}
            action={<Button variant="primary" icon="calendar" onClick={() => navigate(`/p/${slug}/plan?view=calendar`)}>See what went out</Button>}
          >
            Your scheduler reports how each post did about a day after it goes out, then again after 3 and 7 days. The weekly review turns those numbers into learnings for the writer.
          </EmptyHero>
        ) : (
          <EmptyHero
            title="Results start with your first post"
            ghost={<ResultsGhost />}
            action={
              waiting > 0
                ? <Button variant="primary" icon="inbox" onClick={() => navigate(`/p/${slug}/review`)}>Review {waiting} {waiting === 1 ? "post" : "posts"}</Button>
                : <Button variant="primary" icon="studio" onClick={() => openRun("1")}>Run research</Button>
            }
          >
            Once posts go out, this shows reach and engagement per project, your best posts, and what the writer learned from them.
          </EmptyHero>
        )}
      </div>
    );
  }

  const t = d.totals;
  return (
    <div className="pl-page pl-res">
      <section className="pl-hero">
        <div>
          <span className="pl-hero__kick">Last {days} days</span>
          <h1>{fmtCount(t.impressions)} impressions</h1>
          <p className="pl-hero__sub">
            {t.engagementRate != null ? <><b>{t.engagementRate}%</b> engaged across </> : "Across "}
            {plural(t.measured, "post")} with numbers{t.posts > t.measured ? `, ${t.posts - t.measured} still waiting for theirs` : ""}.
          </p>
        </div>
        <Segmented label="Period" value={days} options={RANGES} onChange={(v) => { setDays(v); setPage(1); }} />
      </section>

      <StatTiles label="At a glance">
        <StatTile label="Posts out" value={t.posts} />
        <StatTile label="Engagements" value={fmtCount(t.engagements)} hint="Reactions, replies, reposts, shares, saves and clicks" />
        <StatTile label="Best format" value={formats[0]?.name ?? "None"} hint={formats[0]?.rate != null ? `${formats[0].rate}% engaged on average over ${plural(formats[0].n, "post")}` : undefined} tone="positive" />
        <StatTile label="Best post" value={best?.engagementRate != null ? `${best.engagementRate}%` : "None"} hint={best?.hook} />
      </StatTiles>

      <section className="pl-res__list" aria-label="Posts">
        <div className="pl-res__head">
          <SectionLabel>Posts</SectionLabel>
          <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} label="Search posts" />
        </div>
        {rows.length === 0 ? (
          <EmptyState title="No posts match">Try other words, or a longer period.</EmptyState>
        ) : (
          <div className="pl-res__rows">
            {rows.slice((page - 1) * pageSize, page * pageSize).map((r) => (
              <ResultRow
                key={r.postId}
                lead={project ? undefined : <ProjectDot accent={projects.find((p) => p.id === r.projectId)?.accent ?? "coral"} />}
                title={r.hook || "Untitled"}
                numbers={metricsLine(r.capturedAt ? r : null)}
                meta={`${FORMAT[r.format] ?? r.format}, ${fmtDay(r.postedAt)}`}
                onOpen={() => openPost(r.postId)}
              />
            ))}
          </div>
        )}
        <Pager page={page} pageSize={pageSize} total={rows.length} onPage={setPage} onPageSize={(s) => { setPageSize(s); setPage(1); }} />
      </section>

      <div className="pl-res__folds">
        <FoldRow label="What the writer learned" value={learned.data?.learnings.length ? plural(learned.data.learnings.length, "learning") : "Saturday's review writes the first ones"} defaultOpen={!!learned.data?.learnings.length}>
          <ul className="pl-res__learned">
            {(learned.data?.learnings ?? []).slice(0, 6).map((l) => (
              <li key={l.id}>
                <p>{l.insight}</p>
                <span>Week of {fmtDay(l.week_of)}{l.evidence.length ? `, from ${plural(l.evidence.length, "post")}` : ""}{!project && projects.length > 1 ? `, ${projects.find((p) => p.id === l.project_id)?.name ?? ""}` : ""}</span>
              </li>
            ))}
          </ul>
        </FoldRow>
        <FoldRow label="By format" value={formats.map((f) => `${f.name} ${f.rate ?? 0}%`).join(", ")}>
          <ul className="pl-res__groups">
            {formats.map((f) => <li key={f.name}><span>{f.name}</span><span>{plural(f.n, "post")}, {fmtCount(f.avgImpressions)} impressions on average, {f.rate ?? 0}% engaged</span></li>)}
          </ul>
        </FoldRow>
        <FoldRow label="By pipeline" value={plural(pipelines.length, "pipeline")}>
          <ul className="pl-res__groups">
            {pipelines.map((f) => <li key={f.name}><span>{f.name}</span><span>{plural(f.n, "post")}, {fmtCount(f.avgImpressions)} impressions on average, {f.rate ?? 0}% engaged</span></li>)}
          </ul>
        </FoldRow>
      </div>
    </div>
  );
}
