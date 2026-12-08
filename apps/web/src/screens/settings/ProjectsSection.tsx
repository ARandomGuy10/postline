import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { Button, EmptyState, FoldRow, Pager, SearchBox, Sheet, SkLines, type PageSize } from "../../components/ui";
import { ProjectForm } from "../../components/setup/ProjectForm";
import { api, type Project } from "../../lib/api";
import { useAccounts, useProjects, useSetupMutation } from "../../lib/queries";

/** Settings > Projects: every project, and adding one. Each project's own settings live in Studio > Project settings. */
export function ProjectsSection() {
  const nav = useNavigate();
  const projects = useProjects();
  const accounts = useAccounts();
  const [open, setOpen] = useState<"new" | null>(null);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<PageSize>(10);
  const list = useMemo(() => (projects.data ?? []).filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase())), [projects.data, q]);
  const many = (projects.data?.length ?? 0) > 10;
  const shown = many ? list.slice((page - 1) * pageSize, page * pageSize) : list;
  const countFor = (id: string) => accounts.data?.filter((a) => a.project_id === id).length ?? 0;

  return (
    <section className="pl-glasscard pl-setsec" id="projects" aria-labelledby="set-projects">
      <div className="pl-setsec__head">
        <h2 id="set-projects">Projects</h2>
        <Button icon="plus" onClick={() => setOpen("new")}>New project</Button>
      </div>
      {many && <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} label="Search projects" />}
      {projects.isPending ? (
        <SkLines n={3} h={40} />
      ) : shown.length === 0 ? (
        <EmptyState title={q ? "No project matches that" : "No projects yet"}>{q ? "Try another name." : "Add a project to start getting drafts."}</EmptyState>
      ) : (
        <div>
          {shown.map((p) => {
            const n = countFor(p.id);
            const perDay = p.rules.cadence?.perDay ?? 0;
            return <FoldRow key={p.id} label={p.name} value={`${n} ${n === 1 ? "account" : "accounts"}, ${perDay} ${perDay === 1 ? "post" : "posts"} a day`} onClick={() => nav(`/p/${p.slug}/studio?tab=project`)} />;
          })}
        </div>
      )}
      {many && <Pager page={page} pageSize={pageSize} total={list.length} onPage={setPage} onPageSize={(s) => { setPageSize(s); setPage(1); }} />}
      {open && <NewProjectSheet onClose={() => setOpen(null)} onCreated={(p) => nav(`/p/${p.slug}/studio?tab=project`)} />}
    </section>
  );
}

function NewProjectSheet({ onClose, onCreated }: { onClose: () => void; onCreated: (p: Project) => void }) {
  const create = useSetupMutation(api.createProject);
  return (
    <Sheet open onClose={onClose} title="New project">
      <div className="pl-setsec__sheet">
        <ProjectForm quick submitLabel="Create project" onSubmit={async (d) => onCreated((await create.mutateAsync(d)).project)} />
      </div>
    </Sheet>
  );
}
