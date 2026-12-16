import { useParams, useSearchParams } from "react-router";
import { useProjects } from "./queries";

/** The project in the URL (/p/:slug/...). "all" means every project. */
export function useProject() {
  const { slug = "all" } = useParams();
  const projects = useProjects();
  const project = slug === "all" ? null : (projects.data?.find((p) => p.slug === slug) ?? null);
  return { slug, project, projects: projects.data ?? [], loading: projects.isLoading };
}

/** Open overlays live in the URL so Back closes them: ?post=<id>, ?run=1, ?keys=1. */
export function useOverlayParam(name: "post" | "run" | "runlog" | "keys" | "find" | "capture" | "clip" | "claude") {
  const [params, setParams] = useSearchParams();
  const value = params.get(name);
  const set = (v: string | null) =>
    setParams((p) => {
      const n = new URLSearchParams(p);
      if (v === null) n.delete(name);
      else n.set(name, v);
      return n;
    });
  return [value, set] as const;
}
