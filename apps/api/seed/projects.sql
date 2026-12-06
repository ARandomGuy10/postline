-- Surya's starting projects. Not part of the product: fresh installs start empty and add projects in setup.
-- Apply to a database with: wrangler d1 execute postline --local|--remote --file seed/projects.sql

INSERT OR IGNORE INTO projects (id, name, slug, accent, rules_json, score_threshold, created_at) VALUES (
  '01KBNWT0000000000000000000', 'NetWorthTrackr', 'nwt', 'accent-1',
  json('{
    "persona": { "name": "Emma", "note": "Amsterdam-based professional tracking a multi-currency net worth" },
    "tone": "Plain, calm, numbers first. No hype, no financial advice.",
    "currencies": { "default": ["EUR", "USD", "GBP"], "occasional": ["INR"] },
    "cadence": { "perDay": 2, "mix": { "video": 1, "image": 1, "text": 0 }, "useSchedulerSlots": true },
    "visuals": "Look like the NetWorthTrackr app UI (Water theme). HTML mockups are fine; never real user data.",
    "themes": ["why track your net worth", "multi-currency life", "milestones", "net worth by age"],
    "banned": ["fake endorsements or quotes from real people", "invented user counts or reviews", "guaranteed returns"],
    "links": { "site": "", "linkPlacement": "first reply" },
    "hashtags": { "max": 1 },
    "platforms": { "x": { "maxChars": 280 }, "instagram": { "maxChars": 2200 }, "tiktok": { "maxChars": 2200 }, "linkedin": { "maxChars": 3000 }, "threads": { "maxChars": 500 } }
  }'),
  70, '2026-12-04T00:00:00.000Z'
);

INSERT OR IGNORE INTO social_accounts (id, project_id, platform, handle, created_at) VALUES (
  '01KBNWTX000000000000000000', '01KBNWT0000000000000000000', 'x', '@networthtrackr', '2026-12-04T00:00:00.000Z'
);

INSERT OR IGNORE INTO projects (id, name, slug, accent, rules_json, score_threshold, created_at) VALUES (
  '01KBWLL0000000000000000000', 'WatchlistLabs', 'wll', 'accent-2',
  json('{
    "persona": { "name": "Placeholder", "note": "Fill in before the first run" },
    "tone": "Plain and specific.",
    "currencies": { "default": ["USD"], "occasional": [] },
    "cadence": { "perDay": 1, "mix": { "video": 0, "image": 1, "text": 0 }, "useSchedulerSlots": true },
    "visuals": "Look like the WatchlistLabs app UI.",
    "themes": [],
    "banned": ["investment advice", "guaranteed returns"],
    "links": { "site": "", "linkPlacement": "first reply" },
    "hashtags": { "max": 1 },
    "platforms": { "x": { "maxChars": 280 }, "instagram": { "maxChars": 2200 }, "tiktok": { "maxChars": 2200 }, "linkedin": { "maxChars": 3000 }, "threads": { "maxChars": 500 } }
  }'),
  70, '2026-12-04T00:00:00.000Z'
);
