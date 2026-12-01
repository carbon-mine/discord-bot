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

## Model provider failures

A mention reply of “I could not answer right now” means every provider in the
chain failed. All providers are free tier, so the usual causes are:

- The primary OpenRouter free model stalls under load. Each attempt is capped at
  `LLM_TIMEOUT_MS` (10s) and the whole chain at `LLM_BUDGET_MS` (24s).
- Keyless Pollinations returns `402 FREE_LIMIT` — 100 replies per day per IP,
  resetting at 00:00 UTC. That IP is shared, so the limit is not per user.

Inspect the real error:

```bash
npx wrangler tail --format pretty
# then trigger a question and watch for "OpenRouter <model> failed after ..."
```

Tuning lives in `wrangler.toml`: `LLM_MODEL`, `LLM_FALLBACK_MODELS`,
`LLM_TIMEOUT_MS`, `LLM_BUDGET_MS`, `LLM_RESERVE_MS`. Setting the optional
`POLLINATIONS_TOKEN` secret removes the per-IP limit on the last provider.

## Secret rotation

Worker secrets live in Cloudflare:

```bash
npx wrangler secret put DISCORD_BOT_TOKEN
npx wrangler secret put GATEWAY_SECRET
npx wrangler secret put INTERNAL_TOKEN
npx wrangler secret put OPENROUTER_API_KEY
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
