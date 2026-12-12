import { useState, type ReactNode } from "react";
import { postText, type Platform } from "@postline/shared";
import type { Media, Post } from "../../lib/api";
import { PLATFORM_INFO } from "../../lib/platforms";
import { Icon, type IconName } from "./Icon";
import "./PlatformPreview.css";

/** The post as it goes out: the same function the outbox uses to build the scheduler's text. */
export { postText };

export const LIMITS: Record<string, number> = { x: 280, threads: 500, instagram: 2200, tiktok: 2200, linkedin: 3000 };

/**
 * Where each feed folds long text behind "more" (characters, lines). Approximate: the apps change
 * this by screen size, so it is a guide to what the first glance shows, not an exact cut.
 */
const FOLD: Record<Platform, { chars: number; lines: number; label: string } | null> = {
  x: { chars: 280, lines: 99, label: "Show more" },
  threads: null,
  linkedin: { chars: 210, lines: 3, label: "…more" },
  instagram: { chars: 125, lines: 2, label: "… more" },
  tiktok: { chars: 80, lines: 2, label: "more" },
};

/** Where a feed puts media, as width / height, when the file doesn't say. */
const RATIO: Record<Platform, string> = { x: "16 / 9", threads: "4 / 5", linkedin: "4 / 3", instagram: "4 / 5", tiktok: "9 / 16" };

type PreviewPost = Pick<Post, "hook" | "body" | "format" | "alt_text"> & { thread_json?: string | null };

export interface PlatformPreviewProps {
  post: PreviewPost;
  /** Display name on the post (the project name). */
  name: string;
  /** The account handle, or empty when the post has no account yet. */
  handle: string;
  platform?: Platform | string;
  media?: Media[];
  linkPlacement?: string;
  /** Smaller type and no caption, for the post drawer. */
  compact?: boolean;
}

/**
 * The post laid out like the feed it goes to (X, Threads, LinkedIn, Instagram, TikTok), on Postline's
 * own paper: same reading order, where the name and handle sit, where long text folds, the media shape.
 * No platform logos or colours. Text past the fold opens with the feed's own "more".
 */
export function PlatformPreview({ post, name, handle, platform = "x", media, linkPlacement, compact }: PlatformPreviewProps) {
  const p: Platform = platform in PLATFORM_INFO ? (platform as Platform) : "x";
  const info = PLATFORM_INFO[p];
  const parts = threadParts(post);
  const text = parts[0] ?? "";
  const limit = LIMITS[p] ?? 280;
  const over = parts.findIndex((t) => t.length > limit);
  const who: Who = { name: name || "Your account", handle: handle ? (handle.startsWith("@") ? handle : `@${handle}`) : "" };
  const ctx: Ctx = { parts, text, who, p, post, media };
  const Body = { x: XLike, threads: XLike, linkedin: LinkedIn, instagram: Instagram, tiktok: TikTok }[p];

  return (
    <figure className="pl-pv" data-platform={p} data-compact={compact || undefined}>
      {!compact && (
        <figcaption className="pl-pv__as">
          <Icon name={info.icon} size={14} /> As it shows on {info.label}
        </figcaption>
      )}
      <article className="pl-paper" data-platform={p} aria-label={`Preview on ${info.label}`}><Body {...ctx} /></article>
      <div className="pl-pv__meta">
        <span data-over={over >= 0}>
          {parts.length > 1 ? `${parts.length} parts, longest ${Math.max(...parts.map((t) => t.length))}` : text.length} / {limit}
        </span>
        {!handle && <span>No account yet</span>}
        {linkPlacement && <span>Link in {linkPlacement}</span>}
      </div>
    </figure>
  );
}

type Who = { name: string; handle: string };
type Ctx = { parts: string[]; text: string; who: Who; p: Platform; post: PreviewPost; media?: Media[] };

function XLike({ parts, who, p, post, media }: Ctx) {
  return (
    <div className="pl-pv__thread">
      {parts.map((t, i) => (
        <div className="pl-pv__xrow" key={i} data-last={i === parts.length - 1}>
          <Avatar name={who.name} />
          <div className="pl-pv__xmain">
            <div className="pl-pv__by"><b>{who.name}</b><span>{who.handle}</span><span>· now</span></div>
            <Fold text={t} platform={p} />
            {i === 0 && <MediaBox post={post} media={media} platform={p} />}
            <Actions icons={p === "x" ? ["message", "repost", "heart", "views", "bookmark"] : ["heart", "message", "repost", "send"]} />
          </div>
        </div>
      ))}
    </div>
  );
}

function LinkedIn({ parts, who, p, post, media }: Ctx) {
  return (
    <>
      <div className="pl-pv__head">
        <Avatar name={who.name} />
        <div className="pl-pv__by pl-pv__by--stack"><b>{who.name}</b><span>{who.handle || "Your headline"}</span><span>now · <Icon name="globe" size={12} /></span></div>
      </div>
      <Fold text={parts.join("\n\n")} platform={p} />
      <MediaBox post={post} media={media} platform={p} bleed />
      <Actions icons={["like", "message", "repost", "send"]} labels={["Like", "Comment", "Repost", "Send"]} spread />
    </>
  );
}

function Instagram({ text, who, p, post, media }: Ctx) {
  return (
    <>
      <div className="pl-pv__head pl-pv__head--slim">
        <Avatar name={who.name} ring small />
        <b>{who.handle.replace(/^@/, "") || who.name}</b>
        <span className="pl-pv__spacer" /><Icon name="more" size={18} />
      </div>
      <MediaBox post={post} media={media} platform={p} bleed always />
      <Actions icons={["heart", "message", "send"]} end="bookmark" />
      <Fold text={text} platform={p} lead={who.handle.replace(/^@/, "") || who.name} />
    </>
  );
}

function TikTok({ text, who, p, post, media }: Ctx) {
  return (
    <div className="pl-pv__tt">
      <MediaBox post={post} media={media} platform={p} bleed always />
      <div className="pl-pv__tt-rail" aria-hidden="true">
        <Avatar name={who.name} small />
        <Icon name="heart" size={24} /><Icon name="message" size={24} /><Icon name="bookmark" size={24} /><Icon name="share" size={24} />
      </div>
      <div className="pl-pv__tt-cap">
        <b>{who.handle || who.name}</b>
        <Fold text={text} platform={p} />
      </div>
    </div>
  );
}


/** First part is hook + body as the outbox sends it; a thread adds its later parts. */
export function threadParts(post: PreviewPost): string[] {
  const first = postText(post);
  if (post.format !== "thread" || !post.thread_json) return [first];
  try {
    const rest = (JSON.parse(post.thread_json) as unknown[]).filter((t): t is string => typeof t === "string" && t.trim() !== "");
    return [first, ...rest];
  } catch {
    return [first];
  }
}

/** Cuts text where the feed folds it, at a word break. */
export function foldText(text: string, chars: number, lines: number): string | null {
  let cut = text.split("\n").slice(0, lines).join("\n");
  if (cut.length > chars) cut = cut.slice(0, chars).replace(/\s+\S*$/, "");
  return cut.length < text.trimEnd().length ? cut.trimEnd() : null;
}

function Fold({ text, platform, lead }: { text: string; platform: Platform; lead?: string }) {
  const [open, setOpen] = useState(false);
  const rule = FOLD[platform];
  const short = rule && !open ? foldText(text, rule.chars, rule.lines) : null;
  return (
    <p className="pl-pv__text">
      {lead && <b>{lead} </b>}
      {short ?? text}
      {short !== null && rule && (
        <>
          {" "}
          <button type="button" className="pl-pv__more" onClick={() => setOpen(true)}>{rule.label}</button>
        </>
      )}
    </p>
  );
}

function Avatar({ name, ring, small }: { name: string; ring?: boolean; small?: boolean }) {
  return <span className="pl-pv__av" data-ring={ring || undefined} data-small={small || undefined} aria-hidden="true">{name.charAt(0).toUpperCase()}</span>;
}

function MediaBox({ post, media, platform, bleed, always }: { post: PreviewPost; media?: Media[]; platform: Platform; bleed?: boolean; always?: boolean }) {
  const wantsMedia = post.format === "image" || post.format === "video" || post.format === "carousel";
  if (!wantsMedia && !always) return null;
  const first = media?.[0];
  const ratio = first?.width && first.height && platform !== "tiktok" ? `${first.width} / ${first.height}` : RATIO[platform];
  let inner: ReactNode;
  if (first) {
    inner = first.mime.startsWith("video") ? <video src={first.public_url} controls muted playsInline /> : <img src={first.public_url} alt={post.alt_text ?? ""} />;
  } else if (!wantsMedia) {
    inner = <span className="pl-pv__nomedia"><Icon name="text" /> Text only. This feed needs an image or video</span>;
  } else {
    inner = <span className="pl-pv__nomedia"><Icon name={post.format === "video" ? "video" : "image"} /> {post.format === "video" ? "Video" : "Image"} not added yet</span>;
  }
  return (
    <div className="pl-pv__media" data-bleed={bleed || undefined} style={{ aspectRatio: ratio }}>
      {inner}
      {post.format === "carousel" && (media?.length ?? 0) > 1 && <span className="pl-pv__count">1 / {media!.length}</span>}
    </div>
  );
}

const ACTION_ICON: Record<string, IconName> = {
  message: "comment", repost: "repost", heart: "heart", views: "views", bookmark: "bookmark", send: "send", like: "like", share: "share",
};

function Actions({ icons, labels, end, spread }: { icons: string[]; labels?: string[]; end?: string; spread?: boolean }) {
  return (
    <div className="pl-pv__actions" data-spread={spread || undefined} aria-hidden="true">
      {icons.map((k, i) => (
        <span key={k}><Icon name={ACTION_ICON[k] ?? "more"} size={18} />{labels?.[i]}</span>
      ))}
      {end && <><span className="pl-pv__spacer" /><Icon name={ACTION_ICON[end] ?? "more"} size={18} /></>}
    </div>
  );
}
