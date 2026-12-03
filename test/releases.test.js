import assert from 'node:assert/strict';
import test from 'node:test';

import {
  configuredReleaseRepos,
  formatReleaseAnnouncement,
  pollReleaseUpdates,
  releaseId,
  sanitizeReleaseText,
  truncateText,
} from '../src/releases.js';

const repo = 'athNdev/carbonpanel';
const releaseA = {
  id: 1,
  tag_name: 'carbonpanel-v1.0.0',
  name: 'Carbon Panel 1.0.0',
  body: 'First release. Fixes OSS-42.',
  html_url: 'https://github.com/athNdev/carbonpanel/releases/tag/v1.0.0',
  published_at: '2026-11-01T00:00:00Z',
};
const releaseB = {
  id: 2,
  tag_name: 'carbonpanel-v1.1.0',
  name: 'Carbon Panel 1.1.0',
  body: 'Second release.',
  html_url: 'https://github.com/athNdev/carbonpanel/releases/tag/v1.1.0',
  published_at: '2026-11-02T00:00:00Z',
};

function makeEnv(overrides = {}) {
  return {
    DISCORD_BOT_TOKEN: 'bot-token',
    GITHUB_TOKEN: 'gh-token',
    CARBONPANEL_REPO: repo,
    CARBON_PANEL_RELEASE_CHANNEL_ID: '1234567890',
    CARBON_DESKTOP_REPO: '',
    CARBON_MOD_REGISTRY_REPO: '',
    ...overrides,
  };
}

function makeKv() {
  const store = new Map();
  return {
    store,
    async get(key) {
      return store.has(key) ? store.get(key) : null;
    },
    async put(key, value) {
      store.set(key, value);
    },
  };
}

function makeFetch(releasesByRepo) {
  const calls = [];
  const fetchImpl = async (url, init = {}) => {
    calls.push({ url, init });
    const repoMatch = url.match(/repos\/([^/]+\/[^/]+)\/releases/);
    const requestRepo = repoMatch ? repoMatch[1] : '';
    if (url.includes('/releases')) {
      const releases = releasesByRepo[requestRepo] ?? [];
      return {
        ok: true,
        async json() {
          return releases;
        },
      };
    }
    if (url.includes('discord.com/api/v10/channels')) {
      return { ok: true, async json() { return {}; } };
    }
    return { ok: false, status: 404, async json() { return {}; } };
  };
  fetchImpl.calls = calls;
  return fetchImpl;
}

test('configuredReleaseRepos reads per-project channels', () => {
  const repos = configuredReleaseRepos({
    CARBONPANEL_REPO: 'athNdev/carbonpanel',
    CARBON_PANEL_RELEASE_CHANNEL_ID: ' 42 ',
  });
  assert.equal(repos[0].channelId, '42');
});

test('configuredReleaseRepos resolves env overrides and filters empty/private repos', () => {
  const repos = configuredReleaseRepos({
    CARBONPANEL_REPO: 'athNdev/carbonpanel',
    CARBON_DESKTOP_REPO: 'carbon-mine/carbon-desktop',
    CARBON_MOD_REGISTRY_REPO: '',
  });
  const names = repos.map((item) => item.repo);
  assert.deepEqual(names, ['athNdev/carbonpanel', 'carbon-mine/carbon-desktop']);
});

test('configuredReleaseRepos never includes carbon cloud', () => {
  const repos = configuredReleaseRepos({
    CARBONPANEL_REPO: 'athNdev/carboncloud',
    CARBON_DESKTOP_REPO: 'athNdev/carboncloud',
  });
  assert.deepEqual(repos, []);
});

test('releaseId uses id then tag', () => {
  assert.equal(releaseId({ id: 5, tag_name: 'v1' }), 'id:5');
  assert.equal(releaseId({ tag_name: 'v2' }), 'tag:v2');
});

test('sanitizeReleaseText removes issue keys and tracker names', () => {
  assert.equal(sanitizeReleaseText('Fixed OSS-42 in Jira'), 'Fixed in the team');
});

test('truncateText truncates long text', () => {
  const long = 'a'.repeat(20);
  assert.equal(truncateText(long, 10).length, 10);
});

test('formatReleaseAnnouncement is safe and bounded', () => {
  const payload = formatReleaseAnnouncement('Carbon Panel', releaseA);
  assert.ok(payload.embeds[0].title.includes('Carbon Panel'));
  assert.ok(payload.embeds[0].description.includes('First release.'));
  assert.doesNotMatch(payload.embeds[0].description, /OSS-42/);
  assert.equal(payload.allowed_mentions.parse.length, 0);
});

test('initial poll baselines current releases without sending', async () => {
  const env = makeEnv();
  const kv = makeKv();
  const fetchImpl = makeFetch({ [repo]: [releaseA, releaseB] });
  const result = await pollReleaseUpdates({ env, kv, fetch: fetchImpl, now: () => 1000 });
  assert.equal(result.baselined, true);
  assert.deepEqual(result.announced, []);
  const discordCalls = fetchImpl.calls.filter((call) => call.url.includes('discord.com'));
  assert.equal(discordCalls.length, 0);
  const stored = JSON.parse(kv.store.get(`release-announcements:${repo}`));
  assert.deepEqual(new Set(stored.seen), new Set(['id:1', 'id:2']));
});

test('second poll announces only new releases', async () => {
  const env = makeEnv();
  const kv = makeKv();
  const fetchImpl = makeFetch({ [repo]: [releaseA] });
  await pollReleaseUpdates({ env, kv, fetch: fetchImpl, now: () => 1000 });

  const fetchImpl2 = makeFetch({ [repo]: [releaseA, releaseB] });
  const result = await pollReleaseUpdates({ env, kv, fetch: fetchImpl2, now: () => 2000 });
  assert.equal(result.announced.length, 1);
  assert.equal(result.announced[0].tag, 'carbonpanel-v1.1.0');
  const discordCalls = fetchImpl2.calls.filter((call) => call.url.includes('discord.com'));
  assert.equal(discordCalls.length, 1);
});

test('no-op when no new releases', async () => {
  const env = makeEnv();
  const kv = makeKv();
  const fetchImpl = makeFetch({ [repo]: [releaseA] });
  await pollReleaseUpdates({ env, kv, fetch: fetchImpl, now: () => 1000 });
  const fetchImpl2 = makeFetch({ [repo]: [releaseA] });
  const result = await pollReleaseUpdates({ env, kv, fetch: fetchImpl2, now: () => 2000 });
  assert.deepEqual(result.announced, []);
  const discordCalls = fetchImpl2.calls.filter((call) => call.url.includes('discord.com'));
  assert.equal(discordCalls.length, 0);
});

test('failed send is retried and not marked seen', async () => {
  const env = makeEnv();
  const kv = makeKv();
  const fetchImpl = makeFetch({ [repo]: [releaseA] });
  await pollReleaseUpdates({ env, kv, fetch: fetchImpl, now: () => 1000 });

  // new release appears; first announcement fails
  let sendOk = false;
  const fetchImpl2 = async (url, init = {}) => {
    if (url.includes('/releases')) {
      return { ok: true, async json() { return [releaseA, releaseB]; } };
    }
    if (url.includes('discord.com')) {
      return { ok: sendOk, async json() { return {}; } };
    }
    return { ok: false, status: 404, async json() { return {}; } };
  };
  let result = await pollReleaseUpdates({ env, kv, fetch: fetchImpl2, now: () => 2000 });
  assert.deepEqual(result.announced, []);
  const stored1 = JSON.parse(kv.store.get(`release-announcements:${repo}`));
  assert.ok(!stored1.seen.includes('id:2'));

  // retry succeeds
  sendOk = true;
  result = await pollReleaseUpdates({ env, kv, fetch: fetchImpl2, now: () => 3000 });
  assert.equal(result.announced.length, 1);
  const stored2 = JSON.parse(kv.store.get(`release-announcements:${repo}`));
  assert.ok(stored2.seen.includes('id:2'));
});

test('multiple new releases announce in chronological order', async () => {
  const env = makeEnv();
  const kv = makeKv();
  const fetchImpl = makeFetch({ [repo]: [] });
  await pollReleaseUpdates({ env, kv, fetch: fetchImpl, now: () => 1000 });

  const fetchImpl2 = makeFetch({ [repo]: [releaseB, releaseA] });
  const result = await pollReleaseUpdates({ env, kv, fetch: fetchImpl2, now: () => 2000 });
  assert.equal(result.announced.length, 2);
  assert.equal(result.announced[0].tag, 'carbonpanel-v1.0.0');
  assert.equal(result.announced[1].tag, 'carbonpanel-v1.1.0');
});

test('routes each project to its own channel', async () => {
  const env = makeEnv({
    CARBON_DESKTOP_REPO: 'carbon-mine/carbon-desktop',
    CARBON_DESKTOP_RELEASE_CHANNEL_ID: '9876543210',
  });
  const desktopRelease = {
    id: 7,
    tag_name: 'v0.1.0',
    name: 'Carbon Desktop 0.1.0',
    body: 'Desktop release.',
    html_url: 'https://github.com/carbon-mine/carbon-desktop/releases/tag/v0.1.0',
    published_at: '2026-11-03T00:00:00Z',
  };
  const kv = makeKv();
  const fetchImpl = makeFetch({
    [repo]: [],
    'carbon-mine/carbon-desktop': [],
  });
  await pollReleaseUpdates({ env, kv, fetch: fetchImpl, now: () => 1000 });

  const fetchImpl2 = async (url, init = {}) => {
    if (url.includes('/releases')) {
      const requestRepo = url.match(/repos\/([^/]+\/[^/]+)\/releases/)[1];
      const releases = requestRepo === repo ? [releaseA] : [desktopRelease];
      return { ok: true, async json() { return releases; } };
    }
    if (url.includes('discord.com')) {
      return { ok: true, async json() { return {}; } };
    }
    return { ok: false, status: 404, async json() { return {}; } };
  };
  const result = await pollReleaseUpdates({ env, kv, fetch: fetchImpl2, now: () => 2000 });
  assert.equal(result.announced.length, 2);
  const channels = result.announced.map((item) => item.channelId);
  assert.ok(channels.includes('1234567890'));
  assert.ok(channels.includes('9876543210'));
});

test('ignores non-product carbon panel tags', async () => {
  const env = makeEnv();
  const kv = makeKv();
  const inherited = {
    id: 99,
    tag_name: 'v1.0.40',
    body: 'Historic',
    html_url: 'https://github.com/athNdev/carbonpanel/releases/tag/v1.0.40',
    published_at: '2026-10-01T00:00:00Z',
  };
  const fetchImpl = makeFetch({ [repo]: [inherited] });
  const result = await pollReleaseUpdates({ env, kv, fetch: fetchImpl, now: () => 1000 });
  assert.equal(result.baselined, true);
  const stored = JSON.parse(kv.store.get(`release-announcements:${repo}`));
  assert.deepEqual(stored.seen, []);
});

test('not configured returns without fetching', async () => {
  const env = makeEnv({ CARBON_PANEL_RELEASE_CHANNEL_ID: '', DISCORD_BOT_TOKEN: '' });
  const kv = makeKv();
  const fetchImpl = makeFetch({ [repo]: [releaseA] });
  const result = await pollReleaseUpdates({ env, kv, fetch: fetchImpl });
  assert.equal(result.configured, false);
  assert.equal(fetchImpl.calls.length, 0);
});
