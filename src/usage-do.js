import { DurableObject } from 'cloudflare:workers';

import {
  DEFAULT_DAILY_NEURONS,
  SEARCH_DAILY_CALLS,
  reserveDecision,
  reserveSearchDecision,
  utcDay,
} from './usage.js';

// Single global instance that owns the daily neuron counter. SQLite storage and
// synchronous statements make reserve() atomic: concurrent questions cannot
// each see the same remaining budget and both proceed.
export class UsageDO extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx.storage.sql.exec(
      'CREATE TABLE IF NOT EXISTS daily_usage (day TEXT PRIMARY KEY, neurons INTEGER NOT NULL)',
    );
    this.ctx.storage.sql.exec(
      'CREATE TABLE IF NOT EXISTS daily_search_usage (day TEXT PRIMARY KEY, calls INTEGER NOT NULL)',
    );
    this.ctx.storage.sql.exec(
      `CREATE TABLE IF NOT EXISTS user_search_usage (
         day TEXT NOT NULL, user_id TEXT NOT NULL, calls INTEGER NOT NULL,
         PRIMARY KEY (day, user_id)
       )`,
    );
  }

  // The cap arrives with each call: a Durable Object keeps the env it was
  // constructed with, so reading the binding here would ignore config changes
  // made by a later deploy on a warm instance.
  cap(limit) {
    const value = Number(limit);
    return Number.isFinite(value) && value > 0 ? value : DEFAULT_DAILY_NEURONS;
  }

  readToday() {
    const day = utcDay();
    const row = this.ctx.storage.sql
      .exec('SELECT neurons FROM daily_usage WHERE day = ?', day)
      .toArray()[0];
    return { day, used: row?.neurons ?? 0 };
  }

  readSearchDay() {
    const day = utcDay();
    const row = this.ctx.storage.sql
      .exec('SELECT calls FROM daily_search_usage WHERE day = ?', day)
      .toArray()[0];
    return { day, used: row?.calls ?? 0 };
  }

  async reserve(cost, limit) {
    const amount = Math.ceil(Number(cost) || 0);
    if (amount <= 0) throw new RangeError('reserve requires a positive neuron cost');

    const cap = this.cap(limit);
    const { day, used } = this.readToday();
    const decision = reserveDecision(used, amount, cap);
    if (!decision.allowed) return { ...decision, day, reserved: 0 };

    this.ctx.storage.sql.exec(
      `INSERT INTO daily_usage (day, neurons) VALUES (?, ?)
       ON CONFLICT(day) DO UPDATE SET neurons = neurons + excluded.neurons`,
      day,
      amount,
    );
    return { ...decision, day, reserved: amount };
  }

  // Correct a reservation down once the real token counts are known. Callers
  // never settle upward: over-counting keeps the free-tier cap honest.
  async settle(day, reserved, actual) {
    const delta = Math.ceil(Number(actual) || 0) - Math.ceil(Number(reserved) || 0);
    if (delta !== 0) {
      this.ctx.storage.sql.exec(
        'UPDATE daily_usage SET neurons = MAX(0, neurons + ?) WHERE day = ?',
        delta,
        day,
      );
    }
    return this.status();
  }

  // Search has independent SQLite rows and fixed free-tier limits. No await
  // occurs between the checks and increments, so each reservation is atomic.
  async reserveSearch(userId) {
    const { day, used } = this.readSearchDay();
    const id = String(userId || 'anonymous').slice(0, 100);
    const userRow = this.ctx.storage.sql
      .exec('SELECT calls FROM user_search_usage WHERE day = ? AND user_id = ?', day, id)
      .toArray()[0];
    const decision = reserveSearchDecision(used, userRow?.calls ?? 0);
    if (!decision.allowed) return { day, ...decision };

    this.ctx.storage.sql.exec(
      `INSERT INTO daily_search_usage (day, calls) VALUES (?, 1)
       ON CONFLICT(day) DO UPDATE SET calls = calls + 1`,
      day,
    );
    this.ctx.storage.sql.exec(
      `INSERT INTO user_search_usage (day, user_id, calls) VALUES (?, ?, 1)
       ON CONFLICT(day, user_id) DO UPDATE SET calls = calls + 1`,
      day,
      id,
    );
    return { day, ...decision };
  }

  async status(limit) {
    const { day, used } = this.readToday();
    const cap = this.cap(limit);
    return { day, used, cap, remaining: Math.max(0, cap - used) };
  }

  async searchStatus() {
    const { day, used } = this.readSearchDay();
    return { day, used, cap: SEARCH_DAILY_CALLS, remaining: Math.max(0, SEARCH_DAILY_CALLS - used) };
  }
}
