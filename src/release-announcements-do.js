import { DurableObject } from 'cloudflare:workers';

import { pollReleaseUpdates, releaseAnnouncementStatus } from './releases.js';

// One named instance owns polling and dedup state. Network awaits do not block
// other DO calls, so overlapping crons share this exact in-flight poll instead
// of racing fetches or Discord sends.
export class ReleaseAnnouncementsDO extends DurableObject {
  #pollInFlight = null;

  constructor(ctx, env) {
    super(ctx, env);
    // Keep the original table and v3 migration: the deployed partial version
    // may already have created this SQLite class and stored baseline state.
    this.ctx.storage.sql.exec(
      'CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY, value TEXT NOT NULL)',
    );
  }

  #get(key) {
    const rows = this.ctx.storage.sql
      .exec('SELECT value FROM kv WHERE key = ?', key)
      .toArray();
    return rows.length ? rows[0].value : null;
  }

  #put(key, value) {
    this.ctx.storage.sql.exec(
      `INSERT INTO kv (key, value) VALUES (?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
      key,
      String(value),
    );
  }

  #storage() {
    return {
      get: async (key) => this.#get(key),
      put: async (key, value) => this.#put(key, value),
    };
  }

  async poll() {
    if (!this.#pollInFlight) {
      this.#pollInFlight = pollReleaseUpdates({
        env: this.env,
        storage: this.#storage(),
      }).finally(() => {
        this.#pollInFlight = null;
      });
    }
    return this.#pollInFlight;
  }

  async status() {
    return {
      ...(await releaseAnnouncementStatus(this.env, this.#storage())),
      pollInFlight: Boolean(this.#pollInFlight),
    };
  }
}
