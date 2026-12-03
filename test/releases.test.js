import assert from 'node:assert/strict';
import test from 'node:test';

import {
  configuredReleaseRepos,
  fetchPublishedReleases,
  formatReleaseAnnouncement,
  pollReleaseUpdates,
  releaseId,
  safeGithubReleaseUrl,
} from '../src/releases.js';

const panel = { name: 'Carbon Panel', repo: 'athNdev/carbonpanel', channelEnv: 'CARBON_PANEL_RELEASE_CHANNEL_ID' };
const desktop = { name: 'Carbon Desktop', repo: 'carbon-mine/carbon-desktop', channelEnv: 'CARBON_DESKTOP_RELEASE_CHANNEL_ID' };
const releaseA = {
  id: 1,
  tag_name: 'carbonpanel-v1.0.0',
  name: 'Carbon Panel 1.0.0',
  body: 'First release. Fixes OSS-42 in Jira.',
  html_url: 'https://github.com/athNdev/carbonpanel/releases/tag/carbonpanel-v1.0.0',
  published_at: '2026-11-01T00:00:00Z',
};
const releaseB = {
  id: 2,
  tag_name: 'carbonpanel-v1.1.0',
  name: 'Carbon Panel 1.1.0',
  body: 'Second release.',
  html_url: 'https://github.com/athNdev/carbonpanel/releases/tag/carbonpanel-v1.1.0',
  published_at: '2026-11-02T00:00:00Z',
};
const desktopRelease = {
  id: 7,
  tag_name: 'v0.1.0-preview.1',
  name: 'Carbon Desktop preview',
  body: 'Desktop preview.',
  html_url: 'https://github.com/carbon-mine/carbon-desktop/releases/tag/v0.1.0-preview.1',
  published_at: '2026-11-03T00:00:00Z',
};

function makeEnv(overrides = {}) {
  return {
    DISCORD_BOT_TOKEN: 'bot-token',
    GITHUB_TOKEN: 'must-not-be-used',
    CARBON_PANEL_RELEASE_CHANNEL_ID: '1234567890',
    CARBON_DESKTOP_RELEASE_CHANNEL_ID: '9876543210',
    ...overrides,
  };
}

function makeStorage(onPut) {
  const store = new Map();
  const puts = [];
  return {
    store,
    puts,
    async get(key) {
      return store.has(key) ? store.get(key) : null;
    },
    async put(key, value) {
      puts.push({ key, value });
      if (onPut) await onPut(key, value, puts.length);
      store.set(key, value);
    },
  };
}

function makeFetch(releasesByRepo, options = {}) {
  const calls = [];
  const fetchImpl = async (url, init = {}) => {
    calls.push({ url, init });
    const repoMatch = url.match(/repos\/([^/]+\/[^/]+)\/releases/);
    if (repoMatch) {
      const value = releasesByRepo[repoMatch[1]];
      if (value instanceof Error) throw value;
      if (value?.status) return { ok: false, status: value.status, async json() { return {}; } };
      return { ok: true, status: 200, async json() { return value ?? []; } };
    }
    if (url.includes('discord.com/api/v10/channels')) {
      const ok = options.sendOk ? options.sendOk(url, init, calls.length) : true;
      return { ok, status: ok ? 200 : 500, async json() { return {}; } };
    }
    return { ok: false, status: 404, async json() { return {}; } };
  };
  fetchImpl.calls = calls;
  return fetchImpl;
}

function storedIds(storage, project = panel) {
  return JSON.parse(storage.store.get(`release-announcements:${project.repo}`)).seen;
}

test('configuration is fixed to the two public repos and real per-project channels', () => {
  const repos = configuredReleaseRepos({
    CARBONPANEL_REPO: 'athNdev/carboncloud',
    CARBON_DESKTOP_REPO: 'someone/else',
    CARBON_PANEL_RELEASE_CHANNEL_ID: ' 42 ',
    CARBON_DESKTOP_RELEASE_CHANNEL_ID: ' 43 ',
    DISCORD_RELEASE_CHANNEL_ID: 'override',
  });
  assert.deepEqual(repos.map((item) => item.repo), [panel.repo, desktop.repo]);
  assert.deepEqual(repos.map((item) => item.channelId), ['42', '43']);
});

test('release IDs and safe URLs are deliberately strict', () => {
  assert.equal(releaseId({ id: 5, tag_name: 'v1' }), '5');
  assert.equal(releaseId({ id: '1234567890123456789012345' }), '1234567890123456789012345');
  assert.equal(releaseId({ id: '12345678901234567890123456' }), '');
  assert.equal(releaseId({ tag_name: 'v2' }), '');
  assert.equal(safeGithubReleaseUrl(releaseA.html_url, panel.repo), releaseA.html_url);
  assert.equal(safeGithubReleaseUrl('http://github.com/athNdev/carbonpanel/releases/tag/v1', panel.repo), null);
  assert.equal(safeGithubReleaseUrl('https://github.com.evil.test/athNdev/carbonpanel/releases/tag/v1', panel.repo), null);
  assert.equal(safeGithubReleaseUrl('https://github.com/another/repo/releases/tag/v1', panel.repo), null);
});

test('announcements sanitize internal details, bound text, and disable mentions', () => {
  const payload = formatReleaseAnnouncement(
    { ...panel, channelId: '42' },
    { ...releaseA, body: `Fixed OSS-42 in Jira. ${'a'.repeat(2000)}` },
  );
  assert.ok(payload.embeds[0].title.includes('Carbon Panel'));
  assert.doesNotMatch(payload.embeds[0].description, /OSS-42|Jira|Atlassian/);
  assert.ok(payload.embeds[0].description.length <= 4096);
  assert.equal(payload.embeds[0].url, releaseA.html_url);
  assert.deepEqual(payload.allowed_mentions, { parse: [] });
});

test('public release fetching excludes drafts and unqualified Panel tags without authentication', async () => {
  const inherited = { ...releaseA, id: 90, tag_name: 'v1.0.40' };
  const controller = { ...releaseA, id: 91, tag_name: 'controller-v2.0.0' };
  const draft = { ...releaseB, id: 92, draft: true };
  const unpublished = { ...releaseB, id: 93, published_at: null };
  const fetchImpl = makeFetch({ [panel.repo]: [inherited, releaseB, draft, controller, unpublished, releaseA] });
  const releases = await fetchPublishedReleases(panel, { fetch: fetchImpl });
  assert.deepEqual(releases.map((release) => release.id), [2, 1]);
  assert.equal(fetchImpl.calls.length, 1);
  assert.ok(fetchImpl.calls[0].url.startsWith('https://api.github.com/repos/athNdev/carbonpanel/releases?'));
  assert.equal(fetchImpl.calls[0].init.headers.Authorization, undefined);
});

test('Desktop accepts published preview releases but not drafts', async () => {
  const fetchImpl = makeFetch({ [desktop.repo]: [{ ...desktopRelease, draft: true }, desktopRelease] });
  const releases = await fetchPublishedReleases(desktop, { fetch: fetchImpl });
  assert.deepEqual(releases.map((release) => release.id), [7]);
});

test('first successful poll baselines each repo without sending history', async () => {
  const storage = makeStorage();
  const fetchImpl = makeFetch({ [panel.repo]: [releaseA, releaseB], [desktop.repo]: [desktopRelease] });
  const result = await pollReleaseUpdates({ env: makeEnv(), storage, fetch: fetchImpl, now: () => 1000 });
  assert.equal(result.ok, true);
  assert.deepEqual(result.baselinedRepos, [panel.repo, desktop.repo]);
  assert.deepEqual(result.announced, []);
  assert.deepEqual(new Set(storedIds(storage)), new Set(['1', '2']));
  assert.deepEqual(storedIds(storage, desktop), ['7']);
  assert.equal(fetchImpl.calls.filter((call) => call.url.includes('discord.com')).length, 0);
});

test('a failed repo does not block or rebaseline the other repo', async () => {
  const storage = makeStorage();
  const firstFetch = makeFetch({ [panel.repo]: [releaseA], [desktop.repo]: { status: 404 } });
  const first = await pollReleaseUpdates({ env: makeEnv(), storage, fetch: firstFetch, now: () => 1000 });
  assert.deepEqual(first.baselinedRepos, [panel.repo]);
  assert.equal(storage.store.has(`release-announcements:${desktop.repo}`), false);

  const secondFetch = makeFetch({ [panel.repo]: [releaseA], [desktop.repo]: [] });
  const second = await pollReleaseUpdates({ env: makeEnv(), storage, fetch: secondFetch, now: () => 2000 });
  assert.deepEqual(second.baselinedRepos, [desktop.repo]);
  assert.deepEqual(second.announced, []);
  assert.deepEqual(storedIds(storage), ['1']);
});

test('two new releases route to their own channels and then dedup', async () => {
  const storage = makeStorage();
  await pollReleaseUpdates({
    env: makeEnv(),
    storage,
    fetch: makeFetch({ [panel.repo]: [], [desktop.repo]: [] }),
    now: () => 1000,
  });
  const fetchImpl = makeFetch({ [panel.repo]: [releaseA], [desktop.repo]: [desktopRelease] });
  const result = await pollReleaseUpdates({ env: makeEnv(), storage, fetch: fetchImpl, now: () => 2000 });
  assert.equal(result.announced.length, 2);
  assert.deepEqual(result.announced.map((item) => item.channelId), ['1234567890', '9876543210']);

  const sends = fetchImpl.calls.filter((call) => call.url.includes('discord.com'));
  assert.equal(sends.length, 2);
  for (const send of sends) {
    const payload = JSON.parse(send.init.body);
    assert.match(payload.nonce, /^\d{1,25}$/);
    assert.deepEqual(payload.allowed_mentions, { parse: [] });
  }
  const thirdFetch = makeFetch({ [panel.repo]: [releaseA], [desktop.repo]: [desktopRelease] });
  const third = await pollReleaseUpdates({ env: makeEnv(), storage, fetch: thirdFetch, now: () => 3000 });
  assert.deepEqual(third.announced, []);
  assert.equal(thirdFetch.calls.filter((call) => call.url.includes('discord.com')).length, 0);
});

test('each successful send is persisted before the next and failures retry without duplicates', async () => {
  const storage = makeStorage();
  const env = makeEnv({ CARBON_DESKTOP_RELEASE_CHANNEL_ID: '' });
  await pollReleaseUpdates({
    env,
    storage,
    fetch: makeFetch({ [panel.repo]: [], [desktop.repo]: [] }),
    now: () => 1000,
  });

  const events = [];
  const originalPut = storage.put;
  storage.put = async (key, value) => {
    await originalPut(key, value);
    if (key.endsWith(panel.repo)) events.push(`put:${storedIds(storage).join(',')}`);
  };
  let failSecond = true;
  const fetchImpl = makeFetch(
    { [panel.repo]: [releaseB, releaseA], [desktop.repo]: [] },
    {
      sendOk: (url, init) => {
        const id = JSON.parse(init.body).nonce;
        events.push(`send:${id}`);
        return id !== '2' || !failSecond;
      },
    },
  );

  const first = await pollReleaseUpdates({ env, storage, fetch: fetchImpl, now: () => 2000 });
  assert.deepEqual(first.announced.map((item) => item.id), ['1']);
  assert.deepEqual(storedIds(storage), ['1']);
  assert.deepEqual(events.slice(-3), ['send:1', 'put:1', 'send:2']);

  failSecond = false;
  const second = await pollReleaseUpdates({ env, storage, fetch: fetchImpl, now: () => 3000 });
  assert.deepEqual(second.announced.map((item) => item.id), ['2']);
  assert.deepEqual(new Set(storedIds(storage)), new Set(['1', '2']));
  assert.equal(events.filter((event) => event === 'send:1').length, 1);
});

test('state write failure stops before another send', async () => {
  let failWrites = false;
  const storage = makeStorage(() => {
    if (failWrites) throw new Error('sqlite unavailable');
  });
  const env = makeEnv({ CARBON_DESKTOP_RELEASE_CHANNEL_ID: '' });
  await pollReleaseUpdates({
    env,
    storage,
    fetch: makeFetch({ [panel.repo]: [], [desktop.repo]: [] }),
    now: () => 1000,
  });
  failWrites = true;
  const fetchImpl = makeFetch({ [panel.repo]: [releaseA, releaseB], [desktop.repo]: [] });
  const result = await pollReleaseUpdates({ env, storage, fetch: fetchImpl, now: () => 2000 });
  assert.equal(result.errors[0].error, 'state-write-failed');
  assert.equal(fetchImpl.calls.filter((call) => call.url.includes('discord.com')).length, 1);
});

test('legacy partial-deployment baseline IDs remain deduplicated', async () => {
  const storage = makeStorage();
  storage.store.set(`release-announcements:${panel.repo}`, JSON.stringify({
    seen: ['id:1'],
    baselinedAt: '2026-12-03T00:00:00.000Z',
  }));
  storage.store.set(`release-announcements:${desktop.repo}`, JSON.stringify({ seen: [] }));
  const fetchImpl = makeFetch({ [panel.repo]: [releaseA], [desktop.repo]: [] });
  const result = await pollReleaseUpdates({ env: makeEnv(), storage, fetch: fetchImpl, now: () => 2000 });
  assert.deepEqual(result.announced, []);
  assert.equal(fetchImpl.calls.filter((call) => call.url.includes('discord.com')).length, 0);
});

test('fetch timeouts are bounded and actionable', async () => {
  const fetchImpl = (url, { signal }) => new Promise((resolve, reject) => {
    signal.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
  });
  await assert.rejects(
    fetchPublishedReleases(panel, { fetch: fetchImpl, timeoutMs: 5 }),
    /GitHub request failed for athNdev\/carbonpanel: request timed out after 5ms/,
  );
});

test('not configured returns without fetching', async () => {
  const storage = makeStorage();
  const fetchImpl = makeFetch({ [panel.repo]: [releaseA], [desktop.repo]: [] });
  const result = await pollReleaseUpdates({
    env: makeEnv({ DISCORD_BOT_TOKEN: '' }),
    storage,
    fetch: fetchImpl,
  });
  assert.equal(result.configured, false);
  assert.equal(fetchImpl.calls.length, 0);
});
