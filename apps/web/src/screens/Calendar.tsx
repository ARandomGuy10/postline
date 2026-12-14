import { useState, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { Button, EmptyHero, IconButton, Sk } from "../components/ui";
import { CalendarGhost, CalendarWeek, postTime, weekStart } from "../components/CalendarWeek";
import { useOverlayParam, useProject } from "../lib/project";
import { usePosts } from "../lib/queries";
import "./Calendar.css";

const rangeFmt = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" });

/** The week's posts by day. `title` is the page heading Plan puts above it (its title and view switch). */
export function Calendar({ title }: { title: ReactNode }) {
  const { slug, projects } = useProject();
  const project = slug === "all" ? undefined : slug;
  const [start, setStart] = useState(() => weekStart(new Date()));
  const out = usePosts({ project, stage: "approved,scheduled,posted", pageSize: 50 });
  const review = usePosts({ project, stage: "review", pageSize: 10 });
  const [, openPost] = useOverlayParam("post");
  const [, openRun] = useOverlayParam("run");
  const navigate = useNavigate();

  const shift = (weeks: number) => setStart((s) => new Date(s.getFullYear(), s.getMonth(), s.getDate() + weeks * 7));
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);
  const posts = (out.data?.posts ?? []).filter((p) => postTime(p));
  const empty = !out.isLoading && posts.length === 0;
  const waiting = review.data?.total ?? 0;
  const thisWeek = weekStart(new Date()).getTime() === start.getTime();

  return (
    <div className="pl-page pl-cal">
      <div className="pl-cal__head">
        {title}
        {!empty && (
          <div className="pl-cal__nav">
            <IconButton icon="chevron-left" label="Previous week" onClick={() => shift(-1)} />
            <span className="pl-cal__range">{rangeFmt.format(start)} to {rangeFmt.format(end)}</span>
            <IconButton icon="chevron-right" label="Next week" onClick={() => shift(1)} />
            {!thisWeek && <Button variant="ghost" onClick={() => setStart(weekStart(new Date()))}>This week</Button>}
          </div>
        )}
      </div>
      {out.isLoading ? (
        <Sk h={420} />
      ) : empty ? (
        <EmptyHero
          title="Nothing scheduled yet"
          ghost={<CalendarGhost />}
          action={
            waiting > 0
              ? <Button variant="primary" icon="inbox" onClick={() => navigate(`/p/${slug}/review`)}>Review {waiting} {waiting === 1 ? "post" : "posts"}</Button>
              : <Button variant="primary" icon="studio" onClick={() => openRun("1")}>Run research</Button>
          }
        >
          Posts you approve go to the scheduler and show up here on the day they go out.
          {waiting > 0 ? " Some are waiting for your review." : " Start by finding a few ideas."}
        </EmptyHero>
      ) : (
        <CalendarWeek start={start} posts={posts} projects={projects} onOpen={openPost} />
      )}
    </div>
  );
}
