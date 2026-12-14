import { useNavigate } from "react-router";
import { EmptyState, Sk } from "../components/ui";
import { NotesPanel } from "../components/notes/NotesPanel";
import { useProject } from "../lib/project";
import "./Ideas.css";

/**
 * Ideas: the owner's raw material for the project picked in the main menu (all projects shows the first).
 * The API and MCP call them notes; recipes with a "From your notes" step turn them into posts.
 */
export function Ideas() {
  const { project, projects, loading } = useProject();
  const nav = useNavigate();
  const current = project ?? projects[0] ?? null;
  if (!loading && !current) return <div className="pl-page"><EmptyState title="No projects yet">Add a project in Settings, then catch ideas for it here.</EmptyState></div>;
  return (
    <div className="pl-page pl-ideas">
      <h1>Ideas</h1>
      {!current ? <Sk h={420} r={14} /> : <NotesPanel key={current.id} project={current} onEditPipeline={() => nav(`/p/${current.slug}/make?tab=recipes`)} />}
    </div>
  );
}
