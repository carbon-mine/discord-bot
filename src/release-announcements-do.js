export class ReleaseAnnouncementsDO {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(
        'CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY, value TEXT NOT NULL)',
      );
    });
  }

  async get(key) {
    const rows = this.ctx.storage.sql
      .exec('SELECT value FROM kv WHERE key = ?', key)
      .toArray();
    return rows.length ? rows[0].value : null;
  }

  async put(key, value) {
    this.ctx.storage.sql.exec(
      'INSERT INTO kv (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
      key,
      String(value),
    );
  }
}

export default ReleaseAnnouncementsDO;
