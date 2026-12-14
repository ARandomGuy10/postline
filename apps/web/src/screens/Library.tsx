import { useNavigate } from "react-router";
import { Button, EmptyHero, Ghost } from "../components/ui";
import { useProject } from "../lib/project";
import "./Library.css";

/** Library: the owner's own photos and videos, catalogued on their computer. Empty until the library ships. */
export function Library() {
  const { slug } = useProject();
  const nav = useNavigate();
  return (
    <div className="pl-page pl-lib">
      <h1>Library</h1>
      <EmptyHero
        title="Your footage will live here"
        ghost={<div className="pl-lib__ghost">{Array.from({ length: 12 }, (_, i) => <Ghost key={i} h={150} />)}</div>}
        action={<Button variant="primary" icon="bulb" onClick={() => nav(`/p/${slug}/ideas`)}>Catch an idea</Button>}
      >
        Soon the runner on your computer will catalogue your own photos and clips, so recipes can cut reels from them. Files stay on your computer. Until then, start with your ideas.
      </EmptyHero>
    </div>
  );
}
