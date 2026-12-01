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
