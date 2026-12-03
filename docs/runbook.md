# Runbook

## Deploy

```bash
npm ci
npm run build:knowledge
npx wrangler deploy
```

`build:knowledge` needs a carbonpanel checkout:

```bash
CARBONPANEL_ROOT=/path/to/carbonpanel npm run build:knowledge
```

## Connect the gateway

```bash
curl -X POST https://discord.carbonpanel.dev/connect \
  -H "Authorization: Bearer $INTERNAL_TOKEN"
```

The connection survives Worker deployments. Call `/connect` again if `/gateway/status` reports
`disconnected`.

## Check status

```bash
curl -X POST https://discord.carbonpanel.dev/gateway/status \
  -H "Authorization: Bearer $INTERNAL_TOKEN"
```

Expected: `{"status":"connected",...}`.

## Interactions endpoint monitor

The Worker runs a cron every 10 minutes. It checks the Discord application and restores:

```text
interactions_endpoint_url = https://discord.carbonpanel.dev
```

If slash commands return “The application did not respond”, check this first.

## Knowledge refresh

The bot's context comes from `knowledge.md` and `src/knowledge-text.js`, generated
from the `athNdev/carbonpanel` docs. `.github/workflows/knowledge-refresh.yml`
rebuilds them daily at 04:23 UTC and commits the result only when it changed, then
dispatches the deploy so production picks it up.

Run it on demand:

```bash
gh workflow run knowledge-refresh.yml --repo carbon-mine/discord-bot
gh run list --repo carbon-mine/discord-bot --workflow knowledge-refresh.yml
```

Locally:

```bash
CARBONPANEL_ROOT=/path/to/carbonpanel npm run build:knowledge
npm test
```

A run that logs `Knowledge artifact is already current.` is the healthy steady
state, not a failure. If the job keeps committing every day, the build has stopped
being deterministic — check ordering in `scripts/build-knowledge.mjs` before
letting it churn the history.

If the refresh workflow cannot dispatch the deploy, verify it still declares
`permissions: actions: write`; `GITHUB_TOKEN` pushes never trigger other
workflows on their own.

## Inference budget and cap

Answers run on Workers AI through the `AI` binding. The free plan allows 10,000
neurons per day; the bot reserves a pessimistic upper bound for every question
against `UsageDO` before calling the model, so it cannot run past the allocation.

```bash
curl -X POST https://discord.carbonpanel.dev/internal/usage \
  -H "Authorization: Bearer $INTERNAL_TOKEN"
# {"ok":true,"model":"...","day":"2026-12-01","used":29,"cap":10000,"remaining":9971}
```

When a reply says the allowance is used, that is the cap working, not an outage:

- `used` has reached `AI_DAILY_NEURONS`; the next reservation would cross it, so
  `DailyCapReached` stops the call before any tokens are spent.
- The counter is one SQLite row per UTC day in the `UsageDO` Durable Object and
  resets implicitly at 00:00 UTC — there is no cleanup job.
- Nothing is queued or retried; `/ask` and mentions both return the cap notice
  until the day rolls over.

If the cap arrives far earlier than expected, check `used` against the answer
count and re-derive the estimate: `AI_CHARS_PER_TOKEN` (lower = more pessimistic)
and `AI_MAX_OUTPUT_TOKENS` are the two knobs, and the per-model rates live in
`src/usage.js`.

`AI_TIMEOUT_MS` (20s) bounds a single call. If inference fails or times out, the
reply quotes documentation excerpts instead, and the reservation stays counted: a
failed call may still have consumed compute, and over-counting is the only safe
direction for a hard cap.

## Public search

Search remains gated until a bot-dedicated free Researcher key is set:

```bash
npx wrangler secret put TAVILY_API_KEY
npx wrangler deploy
```

Do not enable paid Tavily usage. The fixed basic-search route uses one credit per attempt and
`UsageDO` reserves at most 20 global calls and 5 calls per user each UTC day, independently of AI
neurons. `/internal/usage` reports `search.configured` and the global search counter without
revealing the key. `/internal/search` is an authenticated smoke route; when the key is absent it
returns HTTP 503 with code `not-configured` before quota or provider access.

The deploy workflow calls `/internal/commands/register`, which preserves unrelated Discord
commands, changes registrations only when definitions differ, and verifies `/search` with a final
Discord REST GET. It also checks the production missing-secret gate without using a search credit.

## Secret rotation

Worker secrets live in Cloudflare:

```bash
npx wrangler secret put DISCORD_BOT_TOKEN
npx wrangler secret put GATEWAY_SECRET
npx wrangler secret put INTERNAL_TOKEN
npx wrangler secret put TAVILY_API_KEY
npx wrangler secret put JIRA_USERNAME
npx wrangler secret put JIRA_API_TOKEN
```

After rotating `GATEWAY_SECRET`, call `/connect` so the Durable Object stores the new value.
After rotating `INTERNAL_TOKEN`, update the GitHub Actions secret used by `/connect`.

## Rollback

1. In the Cloudflare dashboard, roll the Worker back to the previous version.
2. The Durable Object reconnects automatically; call `/connect` if it does not.
3. KV history is unaffected.

## Jira token

Create a scoped Atlassian API token with `read:jira-work` and set `JIRA_USERNAME` /
`JIRA_API_TOKEN`. The account needs Browse Projects on the configured projects. A classic token
also works with the site URL.
