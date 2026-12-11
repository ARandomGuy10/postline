import type { Media, Post } from "../../lib/api";
import { Icon } from "./Icon";
import "./PlatformPreview.css";

const LIMITS: Record<string, number> = { x: 280, threads: 500, instagram: 2200, tiktok: 2200, linkedin: 3000 };

/** The post as it will look when published, at real size, on lit paper. */
/** The post as it reads: the body alone when it already starts with the hook (runs and hand-written posts), else hook then body. */
export const postText = (post: Pick<Post, "hook" | "body">) =>
  post.hook && !post.body.startsWith(post.hook) ? [post.hook, post.body].filter(Boolean).join("\n\n") : post.body;

export function PlatformPreview({ post, name, handle, platform = "x", media, linkPlacement }: {
  post: Pick<Post, "hook" | "body" | "format" | "alt_text">; name: string; handle: string; platform?: string; media?: Media[]; linkPlacement?: string;
}) {
  const text = postText(post);
  const limit = LIMITS[platform] ?? 280;
  const first = media?.[0];
  return (
    <article className="pl-paper" aria-label="Post preview">
      <div className="pl-paper__head">
        <div className="pl-paper__av" aria-hidden="true">{name.charAt(0)}</div>
        <div>
          <div className="pl-paper__name">{name}</div>
          <div className="pl-paper__handle">{handle}</div>
        </div>
      </div>
      <p className="pl-paper__text">{text}</p>
      {post.format !== "text" && post.format !== "thread" && (
        <div className="pl-paper__media">
          {first ? (
            first.mime.startsWith("video") ? <video src={first.public_url} controls muted /> : <img src={first.public_url} alt={post.alt_text ?? ""} />
          ) : (
            <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <Icon name={post.format === "video" ? "video" : "image"} /> {post.format === "video" ? "Video" : "Image"} not rendered yet
            </span>
          )}
        </div>
      )}
      <div className="pl-paper__meta">
        <span data-over={text.length > limit}>{text.length} / {limit}</span>
        {linkPlacement && <span>Link in {linkPlacement}</span>}
      </div>
    </article>
  );
}
