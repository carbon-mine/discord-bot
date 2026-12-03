import assert from 'node:assert/strict';
import test from 'node:test';

import {
  DEFAULT_DAILY_NEURONS,
  DEFAULT_MODEL,
  MODEL_RATES,
  SEARCH_DAILY_CALLS,
  SEARCH_USER_DAILY_CALLS,
  estimateNeurons,
  hoursUntilReset,
  neuronsFromTokens,
  reserveDecision,
  reserveSearchDecision,
  utcDay,
} from '../src/usage.js';

const rates = MODEL_RATES[DEFAULT_MODEL];

test('utcDay is the UTC calendar date', () => {
  assert.equal(utcDay(new Date('2026-12-01T23:59:59Z')), '2026-12-01');
  assert.equal(utcDay(new Date('2026-12-02T00:00:00Z')), '2026-12-02');
});

test('hoursUntilReset counts to the next UTC midnight', () => {
  assert.equal(hoursUntilReset(new Date('2026-12-01T00:00:00Z')), 24);
  assert.equal(hoursUntilReset(new Date('2026-12-01T13:00:00Z')), 11);
  assert.equal(hoursUntilReset(new Date('2026-12-01T23:30:00Z')), 1);
});

test('neuronsFromTokens scales with the published rates', () => {
  const oneItem = neuronsFromTokens({ inputTokens: 1_000_000, outputTokens: 0, rates });
  assert.equal(oneItem, rates.inputPerMToken);
  const output = neuronsFromTokens({ inputTokens: 0, outputTokens: 1_000_000, rates });
  assert.equal(output, rates.outputPerMToken);
});

test('neuronsFromTokens never returns zero', () => {
  assert.equal(neuronsFromTokens({ rates }), 1);
});

test('estimateNeurons is an upper bound for a typical answer', () => {
  const cost = estimateNeurons({
    inputChars: 9000,
    maxOutputTokens: 700,
    rates,
    charsPerToken: 3,
  });
  // 3000 input tokens + 700 output tokens at the published rates.
  const expected = neuronSum(9000 / 3, 700);
  assert.equal(cost, expected);
  assert.ok(cost > 0 && cost < 200, `unexpected cost ${cost}`);
});

test('estimateNeurons grows with prompt and output size', () => {
  const small = estimateNeurons({ inputChars: 1000, maxOutputTokens: 100, rates });
  const large = estimateNeurons({ inputChars: 20000, maxOutputTokens: 700, rates });
  assert.ok(large > small);
});

test('reserveDecision allows a call inside the budget', () => {
  const decision = reserveDecision(100, 50, 10_000);
  assert.deepEqual(decision, { allowed: true, used: 150, cap: 10_000, remaining: 9850 });
});

test('reserveDecision refuses to cross the cap', () => {
  const decision = reserveDecision(9_980, 30, 10_000);
  assert.equal(decision.allowed, false);
  assert.equal(decision.used, 9_980);
  assert.equal(decision.remaining, 20);
});

test('reserveDecision allows a call that lands exactly on the cap', () => {
  const decision = reserveDecision(9_970, 30, 10_000);
  assert.equal(decision.allowed, true);
  assert.equal(decision.remaining, 0);
});

test('the free tier is the default cap', () => {
  assert.equal(DEFAULT_DAILY_NEURONS, 10_000);
});

test('search has a separate 20-call global cap within 620 calls per 31 days', () => {
  assert.equal(SEARCH_DAILY_CALLS, 20);
  assert.equal(SEARCH_DAILY_CALLS * 31 <= 620, true);
  const allowed = reserveSearchDecision(19, 0);
  assert.equal(allowed.allowed, true);
  assert.equal(allowed.used, 20);
  assert.equal(allowed.remaining, 0);
  const denied = reserveSearchDecision(20, 0);
  assert.equal(denied.allowed, false);
  assert.equal(denied.reason, 'global');
  assert.equal(denied.used, 20);
});

test('search per-user limit is independent of AI neurons and the global allowance', () => {
  assert.equal(SEARCH_USER_DAILY_CALLS, 5);
  const allowed = reserveSearchDecision(4, 4);
  assert.equal(allowed.allowed, true);
  assert.equal(allowed.userUsed, 5);
  const denied = reserveSearchDecision(4, 5);
  assert.equal(denied.allowed, false);
  assert.equal(denied.reason, 'user');
  assert.equal(denied.used, 4);
  assert.equal(denied.cap, SEARCH_DAILY_CALLS);
});

function neuronSum(inputTokens, outputTokens) {
  return Math.max(
    1,
    Math.ceil((inputTokens / 1_000_000) * rates.inputPerMToken + (outputTokens / 1_000_000) * rates.outputPerMToken),
  );
}
