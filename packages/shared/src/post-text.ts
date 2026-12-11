// What a post says when it goes out. The scheduler gets one text, so a hook
// that isn't already the start of the body goes in front of it. Review, the
// drawer's counter and the outbox all use this, so what you approve is what's sent.

/** The body alone when it already starts with the hook (runs and hand-written posts), else hook, blank line, body. */
export function postText(post: { hook?: string | null; body: string }): string {
  const hook = (post.hook ?? "").trim();
  if (!hook || post.body.trimStart().startsWith(hook)) return post.body;
  return post.body.trim() ? `${hook}\n\n${post.body}` : hook;
}
