import { ApiError } from "../lib/errors";

/** A scheduler call failed. The message is shown to the person, so it says what to do. */
export function schedulerError(name: string, status: number, detail?: string): ApiError {
  if (status === 401 || status === 403) return new ApiError(502, "scheduler_auth", `${name} refused the API key. Check it in Settings > Scheduler`);
  if (status === 429) return new ApiError(429, "scheduler_busy", `${name} is rate limiting us. Try again in a few minutes`);
  return new ApiError(502, "scheduler_failed", `${name} returned an error${detail ? `: ${detail.slice(0, 200)}` : ` (${status})`}`);
}

/** Platform names Postline uses, from each scheduler's own service names. Unknown ones pass through. */
const PLATFORM_ALIASES: Record<string, string> = {
  twitter: "x",
  x: "x",
  instagram: "instagram",
  "instagram-standalone": "instagram",
  tiktok: "tiktok",
  linkedin: "linkedin",
  "linkedin-page": "linkedin",
  threads: "threads",
};
export const toPlatform = (service: string) => PLATFORM_ALIASES[service.toLowerCase()] ?? service.toLowerCase();
