import { rawSkillUrl } from "@postline/shared";
import { ApiError } from "./errors";

// Fetches a SKILL.md from a link the owner gave (GitHub page links become raw
// links). The text is untrusted: the caller parses, strips and caps it, and it
// is only ever sent to a model as instructions under Postline's own rules.

const MAX_BYTES = 64 * 1024;
const PRIVATE_HOST = /^(localhost|.*\.local|.*\.internal|\d+\.\d+\.\d+\.\d+|\[.*\])$/i;

export async function fetchSkillText(link: string, fetcher: typeof fetch = fetch): Promise<{ text: string; url: string }> {
  let url: string;
  try {
    url = rawSkillUrl(link);
  } catch {
    throw new ApiError(400, "invalid_input", "That isn't a link");
  }
  const u = new URL(url);
  if (u.protocol !== "https:" || PRIVATE_HOST.test(u.hostname)) throw new ApiError(400, "invalid_input", "Use a public https link");
  let res: Response;
  try {
    res = await fetcher(url, { headers: { accept: "text/plain, text/markdown, */*" }, redirect: "follow", signal: AbortSignal.timeout(10_000) });
  } catch {
    throw new ApiError(502, "skill_fetch_failed", "Couldn't reach that link");
  }
  if (!res.ok) throw new ApiError(400, "skill_fetch_failed", res.status === 404 ? "Nothing at that link. For GitHub, link the SKILL.md file itself" : `That link answered ${res.status}`);
  const type = res.headers.get("content-type") ?? "";
  if (/text\/html/i.test(type)) throw new ApiError(400, "skill_not_text", "That link is a web page, not a SKILL.md. Link the file itself (on GitHub, its page or Raw link)");
  const buf = await res.arrayBuffer();
  if (buf.byteLength > MAX_BYTES) throw new ApiError(400, "skill_too_long", "That file is over 64 KB, too long for a skill");
  return { text: new TextDecoder().decode(buf), url };
}
