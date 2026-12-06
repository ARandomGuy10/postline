import type { Platform } from "@postline/shared";
import type { IconName } from "../components/ui";

export const PLATFORM_INFO: Record<Platform, { label: string; icon: IconName }> = {
  x: { label: "X", icon: "at" },
  instagram: { label: "Instagram", icon: "camera" },
  tiktok: { label: "TikTok", icon: "music" },
  linkedin: { label: "LinkedIn", icon: "briefcase" },
  threads: { label: "Threads", icon: "message" },
};

export const TONES = [
  { value: "plain", label: "Plain", text: "Plain and specific. Numbers and facts first, no hype." },
  { value: "friendly", label: "Friendly", text: "Warm and friendly, like a helpful friend. Short sentences, no hype." },
  { value: "bold", label: "Bold", text: "Confident and punchy. Strong hooks, clear opinions, never rude." },
  { value: "expert", label: "Expert", text: "Expert and precise. Teach something real in every post, no jargon for its own sake." },
] as const;
export type Tone = (typeof TONES)[number]["value"];
export const toneOf = (text: string): Tone | null => TONES.find((t) => t.text === text)?.value ?? null;
