// Workers AI is billed in neurons, and the free plan includes 10,000 per day.
// Every answer is reserved against that budget before the model is called, so
// the bot stops itself instead of running into an overage.

export const DEFAULT_DAILY_NEURONS = 10000;
export const SEARCH_DAILY_CALLS = 20;
export const SEARCH_USER_DAILY_CALLS = 5;

// Neurons per million tokens. Public values, mirrored from
// https://developers.cloudflare.com/workers-ai/platform/pricing/
export const MODEL_RATES = {
  '@cf/mistralai/mistral-small-3.1-24b-instruct': { inputPerMToken: 31876, outputPerMToken: 50488 },
  '@cf/meta/llama-3.1-8b-instruct-fp8-fast': { inputPerMToken: 4119, outputPerMToken: 34868 },
};

// Instruct models only. Reasoning models spend the completion budget on
// reasoning_content and can return an empty answer, which the cap still charges.
export const DEFAULT_MODEL = '@cf/mistralai/mistral-small-3.1-24b-instruct';

export function utcDay(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

export function hoursUntilReset(date = new Date()) {
  const next = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + 1);
  return Math.max(0, Math.ceil((next - date.getTime()) / 3600000));
}

export function neuronsFromTokens({ inputTokens = 0, outputTokens = 0, rates }) {
  const total =
    (Math.max(0, inputTokens) / 1_000_000) * rates.inputPerMToken +
    (Math.max(0, outputTokens) / 1_000_000) * rates.outputPerMToken;
  return Math.max(1, Math.ceil(total));
}

// Deliberately pessimistic: dividing characters by 3 over-estimates tokens for
// English prose, and maxOutputTokens bounds the completion, so the reservation
// is an upper bound on what the call can cost.
export function estimateNeurons({ inputChars, maxOutputTokens, rates, charsPerToken = 3 }) {
  return neuronsFromTokens({
    inputTokens: Math.ceil(Math.max(0, inputChars) / charsPerToken),
    outputTokens: Math.max(0, maxOutputTokens),
    rates,
  });
}

export function reserveDecision(used, cost, cap) {
  const current = Number.isFinite(used) && used > 0 ? used : 0;
  const amount = Math.max(0, Math.ceil(cost));
  if (current + amount > cap) {
    return { allowed: false, used: current, cap, remaining: Math.max(0, cap - current) };
  }
  return { allowed: true, used: current + amount, cap, remaining: cap - current - amount };
}

export function reserveSearchDecision(used, userUsed) {
  const globalCurrent = Number.isFinite(used) && used > 0 ? used : 0;
  const userCurrent = Number.isFinite(userUsed) && userUsed > 0 ? userUsed : 0;
  const base = {
    used: globalCurrent,
    cap: SEARCH_DAILY_CALLS,
    remaining: Math.max(0, SEARCH_DAILY_CALLS - globalCurrent),
    userUsed: userCurrent,
    userCap: SEARCH_USER_DAILY_CALLS,
  };
  if (globalCurrent >= SEARCH_DAILY_CALLS) return { ...base, allowed: false, reason: 'global' };
  if (userCurrent >= SEARCH_USER_DAILY_CALLS) return { ...base, allowed: false, reason: 'user' };
  return {
    ...base,
    allowed: true,
    used: globalCurrent + 1,
    remaining: SEARCH_DAILY_CALLS - globalCurrent - 1,
    userUsed: userCurrent + 1,
  };
}
