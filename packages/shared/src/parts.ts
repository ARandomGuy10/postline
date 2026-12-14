import { z } from "zod";

/**
 * The parts of the creator journey a workspace uses. Each switched-on part has its own tab; Make is always on,
 * so it isn't listed. Some people only want ideas and recipes, others the whole loop through to results.
 */
export const PARTS = ["ideas", "library", "plan", "learn"] as const;
export type SwitchablePart = (typeof PARTS)[number];
export type Parts = Record<SwitchablePart, boolean>;

/** Everything on: what an install that never picked gets. */
export const DEFAULT_PARTS: Parts = { ideas: true, library: true, plan: true, learn: true };

export const partsPatchSchema = z.object({
  ideas: z.boolean().optional(),
  library: z.boolean().optional(),
  plan: z.boolean().optional(),
  learn: z.boolean().optional(),
}).strict();

/** Stored JSON to parts, falling back to on for anything missing or unreadable. */
export function readParts(json: string | null | undefined): Parts {
  if (!json) return { ...DEFAULT_PARTS };
  try {
    const r = partsPatchSchema.safeParse(JSON.parse(json));
    return r.success ? { ...DEFAULT_PARTS, ...r.data } : { ...DEFAULT_PARTS };
  } catch {
    return { ...DEFAULT_PARTS };
  }
}
