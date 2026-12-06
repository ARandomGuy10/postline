import { useMemo, useState } from "react";
import { Button, EmptyState, FoldRow, Pager, SearchBox, Sheet, SkLines, toast, type PageSize } from "../../components/ui";
import { ProjectForm } from "../../components/setup/ProjectForm";
import { AccountsEditor } from "../../components/setup/AccountsEditor";
import { api, type Project } from "../../lib/api";
import { useAccounts, useProjects, useSetupMutation } from "../../lib/queries";

/** Settings > Projects: every project with its rules and accounts, plus adding and archiving. */
export function ProjectsSection() {
  const projects = useProjects();
  const accounts = useAccounts();
  const [open, setOpen] = useState<Project | "new" | null>(null);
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
            return <FoldRow key={p.id} label={p.name} value={`${n} ${n === 1 ? "account" : "accounts"}, ${perDay} ${perDay === 1 ? "post" : "posts"} a day`} onClick={() => setOpen(p)} />;
          })}
        </div>
      )}
      {many && <Pager page={page} pageSize={pageSize} total={list.length} onPage={setPage} onPageSize={(s) => { setPageSize(s); setPage(1); }} />}
      {open && <ProjectSheet project={open === "new" ? null : open} onClose={() => setOpen(null)} />}
    </section>
  );
}

function ProjectSheet({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const projects = useProjects();
  const [createdId, setCreatedId] = useState<string | null>(null);
  const current = project ?? (createdId ? projects.data?.find((p) => p.id === createdId) ?? null : null);
  const create = useSetupMutation(api.createProject);
  const update = useSetupMutation((v: { id: string; body: Parameters<typeof api.updateProject>[1] }) => api.updateProject(v.id, v.body));
  const archive = useSetupMutation(api.archiveProject);
  const [confirm, setConfirm] = useState(false);

  return (
    <Sheet open onClose={onClose} title={current ? current.name : "New project"}>
      <div className="pl-setsec__sheet">
        {current ? (
          <ProjectForm
            key={current.id}
            project={current}
            submitLabel="Save"
            onSubmit={async (d) => {
              await update.mutateAsync({ id: current.id, body: { name: d.name, rules: { ...current.rules, ...d.rules } as Project["rules"] } });
              toast(`${d.name} saved`);
            }}
          />
        ) : (
          <ProjectForm submitLabel="Create project" onSubmit={async (d) => setCreatedId((await create.mutateAsync(d)).project.id)} />
        )}
        {current && (
          <>
            <h3 className="pl-setsec__sub">Accounts</h3>
            <AccountsEditor projectId={current.id} />
            <div className="pl-setsec__danger">
              <Button
                variant="danger"
                disabled={archive.isPending}
                onClick={() => (confirm ? archive.mutate(current.id, { onSuccess: onClose }) : setConfirm(true))}
              >
                {confirm ? `Archive ${current.name}` : "Archive project"}
              </Button>
              {confirm && <span className="pl-setsec__note">It leaves every list. Its posts and history stay.</span>}
            </div>
          </>
        )}
      </div>
    </Sheet>
  );
}
