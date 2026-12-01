# Agent guide

The carbonmine Discord bot: a Cloudflare Worker plus a Durable Object gateway that
answers from the carbonpanel documentation.

## Start here

`knowledge.md` is the bot's context artifact — the exact text it retrieves answers
from, one section per documentation source. Read the relevant part of it before
answering "what does the bot know" questions; it is the same material production
serves.

## Generated files

`knowledge.md` and `src/knowledge-text.js` are produced by
`scripts/build-knowledge.mjs` from an `athNdev/carbonpanel` checkout. Do not hand
edit them: fix the upstream docs, then regenerate.

```bash
export CARBONPANEL_ROOT=/path/to/carbonpanel   # or place carbonpanel next to this repo
npm run build:knowledge
```

`.github/workflows/knowledge-refresh.yml` does this daily and commits the result.

## Checks

```bash
npm ci
npm test                                              # node --test, test/*.test.js
node --check src/index.js
npx wrangler deploy --dry-run --outdir dist           # validates the bundle
```

## Rules

- Never commit secrets. Worker secrets live in Cloudflare, not `wrangler.toml`.
  `.dev.vars` and `.env` are ignored; keep them that way.
- Inference is Workers AI (`AI` binding) and must stay inside the free 10,000
  neurons/day. `UsageDO` reserves the estimated cost before every call; never add
  a code path that calls `env.AI.run` without a reservation, and never raise
  `AI_DAILY_NEURONS` above the plan's allocation.
- `wrangler.toml` holds public values only: application ID, public key, docs repo,
  Jira URL/cloud ID, project keys, guild ID, KV namespace ID, route.
- The bot must never name the issue tracker or expose issue keys to Discord;
  `src/jira.js` sanitizes every answer before it is sent.
- Deploys skip themselves when the Cloudflare secrets are absent, so a green
  Deploy job does not always mean something shipped.
