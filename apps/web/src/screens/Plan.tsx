import { useSearchParams } from "react-router";
import { Segmented } from "../components/ui";
import { Board } from "./Board";
import { Calendar } from "./Calendar";
import "./Plan.css";

type View = "board" | "calendar";
const VIEWS: { value: View; label: string }[] = [
  { value: "calendar", label: "Calendar" },
  { value: "board", label: "Board" },
];

/** Plan: what goes out when (Calendar) and where every post stands (Board), one tab with two views (?view=). */
export function Plan() {
  const [params, setParams] = useSearchParams();
  const view: View = params.get("view") === "board" ? "board" : "calendar";
  const pick = (v: View) => setParams((p) => { p.set("view", v); return p; }, { replace: true });
  const title = (
    <div className="pl-plan__title">
      <h1>Plan</h1>
      <Segmented label="View" value={view} options={VIEWS} onChange={pick} />
    </div>
  );
  return view === "board" ? <Board title={title} /> : <Calendar title={title} />;
}
