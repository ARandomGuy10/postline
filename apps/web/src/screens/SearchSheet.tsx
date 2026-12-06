import { useState } from "react";
import { useNavigate } from "react-router";
import { PostCard } from "../components/PostCard";
import { EmptyState, SearchBox, Sheet, SkLines } from "../components/ui";
import { useOverlayParam, useProject } from "../lib/project";
import { useAccounts, usePosts } from "../lib/queries";
import "./SearchSheet.css";

/** Find any post by its words, then open it in the post drawer. */
export function SearchSheet() {
  const [open, setOpen] = useOverlayParam("find");
  const { slug, projects } = useProject();
  const [q, setQ] = useState("");
  const nav = useNavigate();
  const project = slug === "all" ? undefined : slug;
  const term = q.trim();
  const list = usePosts({ project, q: term, pageSize: 10 }, open === "1" && term.length >= 2);
  const accounts = useAccounts(project);
  const close = () => setOpen(null);
  const posts = term.length >= 2 ? (list.data?.posts ?? []) : [];

  return (
    <Sheet open={open === "1"} onClose={close} title="Search posts">
      <div className="pl-find">
        <SearchBox value={q} onChange={setQ} label="Search hooks and text" />
        {term.length < 2 ? (
          <EmptyState title="Type at least two letters">Searches every stage, from ideas to posted.</EmptyState>
        ) : list.isLoading ? (
          <SkLines n={3} h={56} />
        ) : posts.length === 0 ? (
          <EmptyState title="Nothing matches">Try fewer words, or run research for new ideas.</EmptyState>
        ) : (
          <div className="pl-find__list">
            {posts.map((p) => (
              <PostCard
                key={p.id}
                post={p}
                project={projects.find((x) => x.id === p.project_id)}
                account={accounts.data?.find((a) => a.id === p.account_id)}
                showStage
                showProject={slug === "all"}
                onOpen={() => nav({ search: `?post=${p.id}` })}
              />
            ))}
            {(list.data?.total ?? 0) > posts.length && <p className="pl-find__more">Showing the first {posts.length} of {list.data?.total}. Add words to narrow it.</p>}
          </div>
        )}
      </div>
    </Sheet>
  );
}
