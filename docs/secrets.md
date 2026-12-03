# Secrets

No secret is committed to this repository. `wrangler.toml` contains public values only.

## Cloudflare Worker secrets

| Secret | Purpose | Set with |
| --- | --- | --- |
| `DISCORD_BOT_TOKEN` | Bot token for gateway connect and replies | `npx wrangler secret put DISCORD_BOT_TOKEN` |
| `GATEWAY_SECRET` | Gateway webhook authentication | `npx wrangler secret put GATEWAY_SECRET` |
| `INTERNAL_TOKEN` | Protects internal routes | `npx wrangler secret put INTERNAL_TOKEN` |
| `TAVILY_API_KEY` | Bot-dedicated Tavily Researcher key for public search | `npx wrangler secret put TAVILY_API_KEY` |
| `JIRA_USERNAME` | Atlassian account email | `npx wrangler secret put JIRA_USERNAME` |
| `JIRA_API_TOKEN` | Scoped Jira token | `npx wrangler secret put JIRA_API_TOKEN` |

Workers AI needs no secret: it is reached through the `AI` binding on the same
account, and spending is capped by `UsageDO` against the 10,000 neuron daily
allowance. The retired `OPENROUTER_API_KEY` and `POLLINATIONS_TOKEN` secrets are
no longer read; delete them with `npx wrangler secret delete <name>`.

Public search is gated off until `TAVILY_API_KEY` is present. Use only a key dedicated to this bot
on Tavily's free Researcher plan; do not enable paid usage or reuse another project's credential.
The Worker independently limits basic search to 20 calls per UTC day and 5 per user per day.

## GitHub Actions secrets

| Secret | Purpose |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Scoped Workers Scripts/KV/Routes deploy token |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |
| `INTERNAL_TOKEN` | Post-deploy `/connect` and status smoke test |

Create the Cloudflare token with the narrowest scope that can deploy this Worker:

- Workers Scripts: Edit
- Workers KV Storage: Edit
- Workers Routes: Edit
- Account Settings: Read

Do not use the interactive `wrangler login` OAuth token for CI.

## Rotation

- Rotate bot/Jira secrets in Cloudflare and redeploy if the code requires it.
- Rotate `GATEWAY_SECRET` and call `/connect`.
- Rotate `INTERNAL_TOKEN` in Cloudflare and GitHub Actions together.
- Revoke old tokens at the provider after the new values are live.

## Public configuration

`wrangler.toml` intentionally contains:

- Discord application ID and public key
- Jira base URL, cloud ID and project keys
- Guild ID
- KV namespace ID
- Custom domain and cron

These do not grant access. The Jira token is a Worker secret.
