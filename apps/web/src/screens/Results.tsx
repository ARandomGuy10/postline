import { useNavigate } from "react-router";
import { Button, EmptyHero, Ghost, Sk } from "../components/ui";
import { useOverlayParam, useProject } from "../lib/project";
import { usePosts } from "../lib/queries";
import "./Results.css";

const BARS = [38, 52, 44, 70, 58, 82, 64, 90, 72, 60, 78, 96];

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

export function Results() {
  const { slug } = useProject();
  const project = slug === "all" ? undefined : slug;
  const posted = usePosts({ project, stage: "posted", pageSize: 10 });
  const review = usePosts({ project, stage: "review", pageSize: 10 });
  const [, openRun] = useOverlayParam("run");
  const navigate = useNavigate();
  const nPosted = posted.data?.total ?? 0;
  const waiting = review.data?.total ?? 0;

  return (
    <div className="pl-page pl-res">
      <h1>Results</h1>
      {posted.isLoading ? (
        <Sk h={420} />
      ) : nPosted > 0 ? (
        <EmptyHero
          title="Numbers are on their way"
          ghost={<ResultsGhost />}
          action={<Button variant="primary" icon="calendar" onClick={() => navigate(`/p/${slug}/calendar`)}>See what went out</Button>}
        >
          Your scheduler reports how each post did about a day after it goes out. The weekly review then turns those numbers into learnings for the writer.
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
