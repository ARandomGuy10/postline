import { useState, type DragEvent, type ReactNode } from "react";
import { BOARD_COLUMNS } from "@postline/shared";
import { Button, EmptyHero, Ghost, Pager, SearchBox, SkLines, toast, type PageSize } from "../components/ui";
import { RequestChangesSheet } from "../components/RequestChangesSheet";
import { PostCard } from "../components/PostCard";
import type { Post } from "../lib/api";
import { useOverlayParam, useProject } from "../lib/project";
import { useAccounts, usePosts, useTransition } from "../lib/queries";
import "./Board.css";

type Col = (typeof BOARD_COLUMNS)[number];

function Column({ col, onDropPost }: { col: Col; onDropPost?: (id: string, col: Col["key"]) => void }) {
  const { slug, projects } = useProject();
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<PageSize>(10);
  const [over, setOver] = useState(false);
  const list = usePosts({ project: slug === "all" ? undefined : slug, stage: col.stages.join(","), q, page, pageSize });
  const accounts = useAccounts(slug);
  const [, openPost] = useOverlayParam("post");
  const total = list.data?.total ?? 0;
  const droppable = !!onDropPost && (col.key === "queued" || col.key === "drafts");
  const dropProps = droppable
    ? {
        onDragOver: (e: DragEvent) => { e.preventDefault(); setOver(true); },
        onDragLeave: () => setOver(false),
        onDrop: (e: DragEvent) => {
          setOver(false);
          const id = e.dataTransfer.getData("text/post-id");
          if (id) onDropPost!(id, col.key);
        },
      }
    : {};
  return (
    <section className="pl-col" data-drop={over} aria-label={col.label} {...dropProps}>
      <h2 className="pl-col__head">{col.label}<span>{list.isLoading ? "" : total}</span></h2>
      {(total > 10 || q) && <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} label={`Search ${col.label.toLowerCase()}`} />}
      {list.isLoading ? (
        <SkLines n={3} h={64} />
      ) : (
        list.data?.posts.map((p) => (
          <PostCard
            key={p.id}
            post={p}
            project={projects.find((x) => x.id === p.project_id)}
            account={accounts.data?.find((a) => a.id === p.account_id)}
            onOpen={() => openPost(p.id)}
            draggable={col.key === "review"}
            showStage={col.key === "queued"}
            showProject={slug === "all"}
          />
        ))
      )}
      {!list.isLoading && total === 0 && q && <p className="pl-col__empty">No matches</p>}
      {total > 10 && <Pager page={page} pageSize={pageSize} total={total} onPage={setPage} onPageSize={(s) => { setPageSize(s); setPage(1); }} />}
    </section>
  );
}

/** The posts by stage. `title` is the page heading Plan puts above it (its title and view switch). */
export function Board({ title }: { title: ReactNode }) {
  const { slug } = useProject();
  const project = slug === "all" ? undefined : slug;
  const review = usePosts({ project, stage: "review", pageSize: 50 });
  // One count across every lane decides between the board and its empty state.
  const all = usePosts({ project, stage: BOARD_COLUMNS.flatMap((c) => c.stages).join(","), pageSize: 10 });
  const empty = !all.isLoading && (all.data?.total ?? 0) === 0;
  const move = useTransition();
  const [, openRun] = useOverlayParam("run");
  const [sendBack, setSendBack] = useState<Post | null>(null);

  const onDropPost = async (id: string, col: Col["key"]) => {
    const post = review.data?.posts.find((p) => p.id === id);
    if (!post) return;
    if (col === "drafts") return setSendBack(post);
    try {
      const res = await move.mutateAsync({ post, to: "approved" });
      toast("Approved", { undo: () => move.mutate({ post: res.post, to: "review" }) });
    } catch (e) {
      toast((e as Error).message, { error: true });
    }
  };
  const confirm = (note: string) => {
    if (sendBack) move.mutate({ post: sendBack, to: "draft", note }, { onSuccess: () => toast("Changes requested. Claude rewrites it on the next run"), onError: (e) => toast(e.message, { error: true }) });
    setSendBack(null);
  };

  return (
    <div className="pl-page pl-board-wrap">
      <div className="pl-board-head">
        {title}
        {!empty && <Button variant="primary" icon="studio" onClick={() => openRun("1")}>Run research</Button>}
      </div>
      {empty ? (
        <EmptyHero
          title="Your board fills itself"
          action={<Button variant="primary" icon="studio" onClick={() => openRun("1")}>Run research</Button>}
          ghost={
            <div className="pl-board">
              {BOARD_COLUMNS.map((c, i) => (
                <section key={c.key} className="pl-col">
                  <h2 className="pl-col__head">{c.label}</h2>
                  {i < 3 && <Ghost h={72} />}
                  {i < 2 && <Ghost h={48} />}
                </section>
              ))}
            </div>
          }
        >
          Run research and ideas land in the first lane. The writer drafts them, you review, and approved posts move on to the scheduler.
        </EmptyHero>
      ) : (
        <div className="pl-board">
          {BOARD_COLUMNS.map((c) => <Column key={c.key} col={c} onDropPost={onDropPost} />)}
        </div>
      )}
      <RequestChangesSheet open={!!sendBack} onClose={() => setSendBack(null)} onConfirm={confirm} />
    </div>
  );
}
