import { z } from "zod";

// Per-project rules, stored as projects.rules_json and edited as a form in
// Settings. Validated on every write so a routine or a bad edit can't store junk.

const shortText = z.string().trim().max(500);
const currency = z.string().regex(/^[A-Z]{3}$/, "Use a 3-letter currency code");

export const platformLimitsSchema = z.object({
  maxChars: z.number().int().positive().max(10000),
});

export const projectRulesSchema = z.object({
  /** What the product or brand is, in a line or two. Setup asks for it first. */
  about: shortText.default(""),
  audience: shortText.default(""),
  persona: z.object({ name: z.string().trim().min(1).max(60), note: shortText }),
  tone: shortText,
  currencies: z.object({
    default: z.array(currency).max(10),
    occasional: z.array(currency).max(10),
  }),
  cadence: z.object({
    perDay: z.number().int().min(0).max(20),
    mix: z.object({
      video: z.number().int().min(0).max(20).default(0),
      image: z.number().int().min(0).max(20).default(0),
      text: z.number().int().min(0).max(20).default(0),
    }),
    useSchedulerSlots: z.boolean().default(true),
  }),
  visuals: shortText,
  themes: z.array(z.string().trim().min(1).max(120)).max(30),
  banned: z.array(z.string().trim().min(1).max(200)).max(30),
  /**
   * True statements about the product: features, prices, dates, launch plans.
   * Draft and Fact check steps may cite these as a source, so a product post
   * never invents a feature, price or date.
   */
  facts: z.array(z.string().trim().min(1).max(300)).max(40).default([]),
  links: z.object({
    site: z.union([z.url(), z.literal("")]),
    linkPlacement: z.enum(["body", "first reply", "none"]),
  }),
  hashtags: z.object({ max: z.number().int().min(0).max(10) }),
  platforms: z
    .object({
      x: platformLimitsSchema.default({ maxChars: 280 }),
      instagram: platformLimitsSchema.default({ maxChars: 2200 }),
      tiktok: platformLimitsSchema.default({ maxChars: 2200 }),
      linkedin: platformLimitsSchema.default({ maxChars: 3000 }),
      threads: platformLimitsSchema.default({ maxChars: 500 }),
    })
    .default({
      x: { maxChars: 280 },
      instagram: { maxChars: 2200 },
      tiktok: { maxChars: 2200 },
      linkedin: { maxChars: 3000 },
      threads: { maxChars: 500 },
    }),
});

export type ProjectRules = z.infer<typeof projectRulesSchema>;

export const PLATFORMS = ["x", "instagram", "tiktok", "linkedin", "threads"] as const;
export type Platform = (typeof PLATFORMS)[number];

export const FORMATS = ["image", "video", "text", "thread", "carousel"] as const;
export type Format = (typeof FORMATS)[number];

/** Project chip colours; each maps to a --project-N token in every theme. */
export const PROJECT_ACCENTS = ["accent-1", "accent-2", "accent-3", "accent-4", "accent-5"] as const;
export type ProjectAccent = (typeof PROJECT_ACCENTS)[number];

/** Starting rules for a project created in setup; every field is editable later. */
export function defaultProjectRules(name: string): ProjectRules {
  return projectRulesSchema.parse({
    persona: { name: name.trim().slice(0, 60) || "Brand", note: "" },
    tone: "Plain, specific and friendly. No hype.",
    currencies: { default: [], occasional: [] },
    cadence: { perDay: 1, mix: { video: 0, image: 1, text: 0 }, useSchedulerSlots: true },
    visuals: "",
    themes: [],
    banned: ["fake endorsements or quotes from real people", "invented numbers, user counts or reviews"],
    links: { site: "", linkPlacement: "first reply" },
    hashtags: { max: 1 },
  });
}
