# Architecture

## Components

| Component | Responsibility |
| --- | --- |
| Worker `carbonmine-discord` | Discord interactions, gateway webhook, AI backend, Jira status context |
| Durable Object `DiscordGatewayDO` | Persistent Discord Gateway WebSocket; forwards `MESSAGE_CREATE` |
| Durable Object `UsageDO` | Atomic daily Workers AI neuron counter; enforces the free-tier cap |
| Binding `AI` | Workers AI inference for `/ask` and mentions |
| KV `HISTORY` | Channel-scoped conversation history, 20 messages, 7-day TTL |
| Cron `*/10 * * * *` | Re-sets the Discord interactions endpoint if it is cleared |
| Custom domain `discord.carbonpanel.dev` | Interaction endpoint; browser GETs redirect to the invite |

## Request paths

### Slash commands

1. Discord POSTs a signed interaction to `https://discord.carbonpanel.dev/`.
2. The Worker verifies the Ed25519 signature with `DISCORD_PUBLIC_KEY`.
3. Static commands answer immediately; `/ask`, `/status` and `/releases` defer the response.
4. Deferred work runs in `ctx.waitUntil` and edits the original interaction message.

### Mentions

1. `DiscordGatewayDO` holds the gateway WebSocket and forwards `MESSAGE_CREATE` to
   `https://discord.carbonpanel.dev/webhook`.
2. The Worker verifies `x-discord-gateway-token` against `GATEWAY_SECRET`.
3. The handler accepts messages that mention the bot or reply to a bot message.
4. If the mention has no text, it uses the referenced message, then the previous message from the
   same author, then the most recent non-bot message.
5. It sends typing, applies a per-user cooldown, builds the docs/Jira context, calls the model, and
   posts the reply.

### AI

- Workers AI through the `AI` binding, model `AI_MODEL` (default
  `@cf/mistralai/mistral-small-3.1-24b-instruct`, an instruct model — reasoning
  models spend the completion budget on `reasoning_content` and can return an
  empty answer).
- The model receives the system prompt plus a system-supplied reference block, then the user message.
  The reference material is explicitly not attributed to the user.
- Cost control: `estimateNeurons()` (chars ÷ 3, plus the `max_tokens` ceiling) produces an upper
  bound, `UsageDO` reserves it atomically against a 10,000 neuron daily budget, and the reservation
  is reconciled to the real token counts when the response reports them.
- When the budget cannot cover a request, `DailyCapReached` short-circuits before inference and the
  answer reports the cap and the 00:00 UTC reset instead of calling the model.
- If inference fails for any other reason, the reply falls back to the matching documentation
  excerpts rather than an apology.

## Knowledge

`knowledge.md` is generated from the carbonpanel docs and split into sections. The Worker bundles
`src/knowledge-text.js` and retrieves with BM25. Deployment/Proxmox/backup/OIDC/staged-update/sleep
questions boost the matching docs and include all sections from the best-matching guide.

## Jira

`/status` and status-aware `/ask` answers query the tracker through `JIRA_URL`/`JIRA_CLOUD_ID` and
`JIRA_USERNAME`/`JIRA_API_TOKEN`. Answers are sanitized: issue keys, tracker names and tracker URLs
are removed before Discord sees them.

## Security boundaries

- Worker secrets are Cloudflare secrets, never in the repo.
- The gateway webhook is authenticated with a shared secret.
- `/connect`, `/gateway/status` and `/internal/ask` require `INTERNAL_TOKEN`.
- The Discord public key is public by design.
- The cron monitor can restore the interactions endpoint but cannot bypass Discord signature checks.
