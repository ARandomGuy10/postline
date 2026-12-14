import { Navigate, useLocation, useParams } from "react-router";
import { newPath } from "../lib/nav";

/** Sends an old address (Today, Board, Calendar, Studio, Results) to where it lives now, keeping its query. */
export function Moved({ section }: { section: string }) {
  const { slug = "all" } = useParams();
  const { search, hash } = useLocation();
  const { path, params } = newPath(section, new URLSearchParams(search));
  const qs = params.toString();
  return <Navigate to={`/p/${slug}/${path}${qs ? `?${qs}` : ""}${hash}`} replace />;
}
