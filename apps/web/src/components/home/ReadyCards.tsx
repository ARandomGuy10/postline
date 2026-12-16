import type { CSSProperties } from "react";
import { OUTPUT_INFO } from "@postline/shared";
import type { Post, Project } from "../../lib/api";
import { accentVar } from "../ui";
import "./home.css";

const FORMAT_LABEL: Record<Post["format"], string> = { image: "Image", video: "Video", carousel: "Carousel", text: "Post", thread: "Thread" };

/** What a draft is, in one word: its format for posts, or Script, Clip picks, Reel for what stays in Postline. */
export function kindLabel(post: Post): string {
  const out = post.output ?? "post";
  return out === "post" ? FORMAT_LABEL[post.format] : OUTPUT_INFO[out].one;
}

/**
 * Drafts waiting for review as picture cards: the post's first image, or a soft wash in its project's
 * colour, with what it is on the picture and the score and hook under it. Tapping one opens it.
 */
export function ReadyCards({ posts, projects, onOpen }: { posts: Post[]; projects: Project[]; onOpen: (id: string) => void }) {
  return (
    <div className="pl-ready" role="list">
      {posts.map((p) => {
        const accent = projects.find((x) => x.id === p.project_id)?.accent ?? "1";
        return (
          <button key={p.id} type="button" role="listitem" className="pl-ready__card" onClick={() => onOpen(p.id)}>
            <span
              className="pl-ready__pic"
              style={{ "--dot": accentVar(accent), ...(p.thumb_url ? { backgroundImage: `url("${p.thumb_url}")` } : {}) } as CSSProperties}
              data-photo={p.thumb_url ? "" : undefined}
            >
              <span className="pl-ready__tag">{kindLabel(p)}</span>
            </span>
            <span className="pl-ready__text">
              {p.score !== null && <b>Score {p.score}</b>}
              <span className="pl-ready__hook">{p.hook || p.body.slice(0, 120) || "Untitled idea"}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
