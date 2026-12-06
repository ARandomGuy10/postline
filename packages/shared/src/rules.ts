import { z } from "zod";

// Per-project rules, stored as projects.rules_json and edited as a form in
// Settings. Validated on every write so a routine or a bad edit can't store junk.

const shortText = z.string().trim().max(500);
const currency = z.string().regex(/^[A-Z]{3}$/, "Use a 3-letter currency code");

export const platformLimitsSchema = z.object({
  maxChars: z.number().int().positive().max(10000),
});

export const projectRulesSchema = z.object({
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
    useBufferQueueSlots: z.boolean().default(true),
  }),
  visuals: shortText,
  themes: z.array(z.string().trim().min(1).max(120)).max(30),
  banned: z.array(z.string().trim().min(1).max(200)).max(30),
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
