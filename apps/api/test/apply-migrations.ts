import { applyD1Migrations } from "cloudflare:test";
import { env } from "cloudflare:workers";

// Each test file gets isolated storage; apply the schema, then a test project.
// (Fresh installs start empty; the fixture stands in for setup.)
await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);

const rules = {
  persona: { name: "Emma", note: "Test persona" },
  tone: "Plain.",
  currencies: { default: ["EUR"], occasional: [] },
  cadence: { perDay: 2, mix: { video: 1, image: 1, text: 0 }, useSchedulerSlots: true },
  visuals: "",
  themes: ["milestones"],
  banned: [],
  links: { site: "", linkPlacement: "first reply" },
  hashtags: { max: 1 },
  platforms: { x: { maxChars: 280 } },
};
await env.DB.batch([
  env.DB.prepare(
    "INSERT OR IGNORE INTO projects (id, name, slug, accent, rules_json, score_threshold, created_at) VALUES ('01KBNWT0000000000000000000', 'NetWorthTrackr', 'nwt', 'accent-1', ?, 70, '2026-12-04T00:00:00.000Z')",
  ).bind(JSON.stringify(rules)),
  env.DB.prepare(
    "INSERT OR IGNORE INTO social_accounts (id, project_id, platform, handle, created_at) VALUES ('01KBNWTX000000000000000000', '01KBNWT0000000000000000000', 'x', '@networthtrackr', '2026-12-04T00:00:00.000Z')",
  ),
]);
