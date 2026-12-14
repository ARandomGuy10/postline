import type { DragEvent } from "react";
import { OUTPUT_INFO } from "@postline/shared";
import type { Account, Post, Project } from "../lib/api";
import { Icon, ProjectDot, ScoreBar, StageLabel } from "./ui";
import "./PostCard.css";

const FORMAT_ICON = { image: "image", video: "video", carousel: "image", text: "text", thread: "text" } as const;

/** A post on the board: hook, account, format (or Script, for what stays in Postline), score, and stage when it matters. */
export function PostCard({ post, project, account, onOpen, draggable, showStage, showProject }: {
  post: Post; project?: Project; account?: Account; onOpen: () => void; draggable?: boolean; showStage?: boolean; showProject?: boolean;
}) {
  const onDragStart = (e: DragEvent) => {
    e.dataTransfer.setData("text/post-id", post.id);
    e.dataTransfer.effectAllowed = "move";
  };
  return (
    <button type="button" className="pl-card" onClick={onOpen} draggable={draggable} onDragStart={draggable ? onDragStart : undefined}>
      <span className="pl-card__hook">{post.hook || post.body.slice(0, 120) || "Untitled idea"}</span>
      <span className="pl-card__meta">
        {showProject && project && <ProjectDot accent={project.accent} />}
        {(post.output ?? "post") === "post" ? (
          <>
            <Icon name={FORMAT_ICON[post.format]} size={14} />
            <span>{account?.handle ?? "No account"}</span>
          </>
        ) : (
          // Scripts, clip picks and reels say what they are: they stay in Postline.
          <>
            <Icon name="script" size={14} />
            <span>{OUTPUT_INFO[post.output!].one}</span>
          </>
        )}
      </span>
      {showStage && <StageLabel stage={post.stage} />}
      {post.score !== null && <ScoreBar score={post.score} bar={project?.score_threshold ?? 70} />}
    </button>
  );
}
