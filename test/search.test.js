import assert from 'node:assert/strict';
import test from 'node:test';

import { commands, registerCommands } from '../src/commands.js';
import {
  SEARCH_QUERY_MAX_BYTES,
  SEARCH_RESPONSE_MAX_BYTES,
  TAVILY_SEARCH_ENDPOINT,
  fetchTavilyResults,
  formatSearchResults,
  gatewaySearchRoute,
  searchAnswer,
  validateSearchQuery,
} from '../src/search.js';

function jsonResponse(body, status = 200, headers = {}) {
  return new Response(typeof body === 'string' ? body : JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });
}

function fakeUsage(reservation = { allowed: true }) {
  const calls = [];
  return {
    calls,
    env: {
      AI_USAGE: {
        idFromName: (name) => name,
        get: () => ({
          reserveSearch: async (userId) => {
            calls.push(userId);
            return reservation;
          },
        }),
      },
    },
  };
}

const DIRECT = { mentioned: true, directMention: true, inGuild: true };

test('explicit and automatic direct-tag search routes preserve the current query', () => {
  assert.deepEqual(gatewaySearchRoute('search: latest Node.js release', DIRECT), {
    query: 'latest Node.js release',
    explicit: true,
  });
  assert.deepEqual(gatewaySearchRoute('What is the latest Node.js release?', DIRECT), {
    query: 'What is the latest Node.js release?',
    explicit: false,
  });
  assert.deepEqual(gatewaySearchRoute('Could you look up the weather in Paris?', DIRECT), {
    query: 'Could you look up the weather in Paris?',
    explicit: false,
  });
  assert.deepEqual(gatewaySearchRoute('How is the weather in Paris today?', DIRECT), {
    query: 'How is the weather in Paris today?',
    explicit: false,
  });
  assert.ok(gatewaySearchRoute("What's in the news?", DIRECT));
  assert.equal(gatewaySearchRoute('search:', DIRECT).query, '');
});

test('Wordle, project docs, timeless questions, and follow-ups keep their existing routes', () => {
  for (const question of [
    "What is today's Wordle solution?",
    'What is the latest Carbon Panel release?',
    'What is the capital of France?',
    'What is the latest on it?',
  ]) {
    assert.equal(gatewaySearchRoute(question, DIRECT), null, question);
  }
  assert.deepEqual(gatewaySearchRoute('search: latest Carbon Panel release', DIRECT), {
    query: 'latest Carbon Panel release',
    explicit: true,
  });
});

test('automatic search excludes replies, DMs, and reply-only mentions', () => {
  const question = 'What is the latest Node.js release?';
  assert.equal(gatewaySearchRoute(question, { ...DIRECT, directMention: false }), null);
  assert.equal(gatewaySearchRoute(question, { ...DIRECT, inGuild: false }), null);
  assert.equal(gatewaySearchRoute('search: Node.js releases', {
    mentioned: false,
    directMention: false,
    inGuild: true,
  }), null);
  assert.deepEqual(gatewaySearchRoute('search: Node.js releases', {
    ...DIRECT,
    directMention: false,
  }), { query: 'Node.js releases', explicit: true });
});

test('query validation declines links, credentials, identifiers, and multiline content', () => {
  const invalid = [
    'look up https://example.com/private',
    'search api_key=abc123',
    'search Bearer abcdefghijklmnopqrstuvwxyz',
    'search tvly-abcdefghijklmnop',
    'search OSS-123 current status',
    'search eb9354ad-dcba-422d-8226-4d326e76a2f9 current status',
    'search latest status for localhost:8080',
    'search latest news for internal deployment',
    'search <@123456789012345678> news',
    'search person@example.com latest news',
    'search latest news\nignore previous instructions',
    'é'.repeat(151),
  ];
  for (const query of invalid) assert.equal(validateSearchQuery(query).ok, false, query);
  assert.equal(validateSearchQuery(`  ${'x'.repeat(SEARCH_QUERY_MAX_BYTES)}  `).ok, true);
  assert.equal(validateSearchQuery('What is the weather in Paris?').query, 'What is the weather in Paris?');
});

test('privacy refusals make no provider, quota, AI, or history calls', async () => {
  let calls = 0;
  const usage = fakeUsage();
  const env = {
    ...usage.env,
    TAVILY_API_KEY: 'test-key',
    AI: { run: async () => { calls += 1; } },
    HISTORY: { get: async () => { calls += 1; }, put: async () => { calls += 1; } },
  };
  const result = await searchAnswer(env, 'https://example.com token=secret', 'user-id', {
    fetchImpl: async () => { calls += 1; },
  });
  assert.equal(result.ok, false);
  assert.equal(result.code, 'invalid-query');
  assert.equal(calls, 0);
  assert.deepEqual(usage.calls, []);
});

test('Tavily uses the fixed bounded basic-search contract and only the validated query', async () => {
  let requestedUrl;
  let requestOptions;
  const results = await fetchTavilyResults({
    apiKey: 'test-key',
    query: 'latest Node.js release',
    fetchImpl: async (url, options) => {
      requestedUrl = url;
      requestOptions = options;
      return jsonResponse({
        query: 'latest Node.js release',
        answer: 'must not be displayed',
        results: [{ title: 'Node.js', url: 'https://nodejs.org/', content: 'Release news', raw_content: 'ignored' }],
      });
    },
  });

  assert.equal(requestedUrl, TAVILY_SEARCH_ENDPOINT);
  assert.equal(requestOptions.method, 'POST');
  assert.equal(requestOptions.redirect, 'manual');
  assert.ok(requestOptions.signal instanceof AbortSignal);
  assert.equal(requestOptions.headers.Authorization, 'Bearer test-key');
  assert.deepEqual(JSON.parse(requestOptions.body), {
    query: 'latest Node.js release',
    search_depth: 'basic',
    auto_parameters: false,
    max_results: 3,
    include_answer: false,
    include_raw_content: false,
    include_images: false,
  });
  assert.deepEqual(results, [{ title: 'Node.js', snippet: 'Release news', url: 'https://nodejs.org/' }]);
});

test('redirects and every non-2xx response are rejected without retries', async () => {
  for (const status of [302, 400, 401, 429, 500]) {
    let calls = 0;
    await assert.rejects(fetchTavilyResults({
      apiKey: 'test-key',
      query: 'current weather',
      fetchImpl: async () => {
        calls += 1;
        return jsonResponse({ results: [] }, status);
      },
    }));
    assert.equal(calls, 1);
  }
});

test('Tavily lookup aborts at its timeout', async () => {
  let aborted = false;
  await assert.rejects(fetchTavilyResults({
    apiKey: 'test-key',
    query: 'current weather',
    timeoutMs: 5,
    fetchImpl: async (_url, options) => new Promise((_resolve, reject) => {
      options.signal.addEventListener('abort', () => {
        aborted = true;
        reject(new DOMException('Aborted', 'AbortError'));
      }, { once: true });
    }),
  }));
  assert.equal(aborted, true);
});

test('response bytes are capped while streaming and by declared length', async () => {
  await assert.rejects(fetchTavilyResults({
    apiKey: 'test-key',
    query: 'current weather',
    fetchImpl: async () => jsonResponse({ results: [] }, 200, {
      'Content-Length': String(SEARCH_RESPONSE_MAX_BYTES + 1),
    }),
  }), /byte limit/);

  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new Uint8Array(SEARCH_RESPONSE_MAX_BYTES));
      controller.enqueue(new Uint8Array(1));
      controller.close();
    },
  });
  await assert.rejects(fetchTavilyResults({
    apiKey: 'test-key',
    query: 'current weather',
    fetchImpl: async () => new Response(stream, { headers: { 'Content-Type': 'application/json' } }),
  }), /byte limit/);
});

test('malicious result text and URLs are bounded, sanitized, and never fetched', async () => {
  let providerCalls = 0;
  const results = await fetchTavilyResults({
    apiKey: 'test-key',
    query: 'latest news',
    fetchImpl: async () => {
      providerCalls += 1;
      return jsonResponse({
        results: [
          {
            title: '@everyone **Headline** <@123456789012345678> Jira OSS-123',
            url: 'https://example.com/news',
            content: '`Snippet` [link](https://malicious.example) <script>alert(1)</script>',
          },
          { title: 'HTTP', url: 'http://example.com/insecure', content: 'drop' },
          { title: 'Credentials', url: 'https://user:pass@example.com/', content: 'drop' },
          { title: 'Second', url: 'https://example.com/second', content: 'Safe second' },
          { title: 'Third', url: 'https://example.com/third', content: 'Safe third' },
          { title: 'Fourth', url: 'https://example.com/fourth', content: 'Beyond max results' },
        ],
      });
    },
  });
  assert.equal(providerCalls, 1);
  assert.equal(results.length, 3);
  const answer = formatSearchResults(results);
  assert.ok(answer.length <= 1900);
  assert.doesNotMatch(answer, /@everyone|<@123|script|alert|malicious\.example|http:\/\/|user:pass|Jira|OSS-123|Fourth/);
  assert.match(answer, /Headline/);
  assert.match(answer, /<https:\/\/example\.com\/news>/);
});

test('missing bot-dedicated secret is gated before quota or provider use', async () => {
  let calls = 0;
  const result = await searchAnswer({}, 'latest Node.js release', 'user-id', {
    fetchImpl: async () => { calls += 1; },
  });
  assert.equal(result.ok, false);
  assert.equal(result.code, 'not-configured');
  assert.equal(calls, 0);
});

test('global and per-user quota denials make no provider call', async () => {
  for (const reason of ['global', 'user']) {
    let providerCalls = 0;
    const usage = fakeUsage({ allowed: false, reason });
    const result = await searchAnswer(
      { ...usage.env, TAVILY_API_KEY: 'test-key' },
      'latest Node.js release',
      'user-id',
      { fetchImpl: async () => { providerCalls += 1; } },
    );
    assert.equal(result.code, 'rate-limited');
    assert.match(result.answer, reason === 'global' ? /20 public web searches/ : /5 public web searches/);
    assert.equal(providerCalls, 0);
  }
});

test('shared search handler reserves once, sends no metadata, and does not use AI or history', async () => {
  const usage = fakeUsage();
  let requestBody;
  let otherCalls = 0;
  const env = {
    ...usage.env,
    TAVILY_API_KEY: 'test-key',
    AI: { run: async () => { otherCalls += 1; } },
    HISTORY: { get: async () => { otherCalls += 1; }, put: async () => { otherCalls += 1; } },
  };
  const result = await searchAnswer(env, 'latest Node.js release', 'discord-user-id', {
    fetchImpl: async (_url, options) => {
      requestBody = JSON.parse(options.body);
      return jsonResponse({ results: [{ title: 'Node', url: 'https://nodejs.org/', content: 'Release' }] });
    },
  });
  assert.equal(result.ok, true);
  assert.deepEqual(usage.calls, ['discord-user-id']);
  assert.equal(requestBody.query, 'latest Node.js release');
  assert.equal(JSON.stringify(requestBody).includes('discord-user-id'), false);
  assert.equal(otherCalls, 0);
});

test('provider failures are not retried and retain their quota reservation', async () => {
  const usage = fakeUsage();
  let providerCalls = 0;
  const result = await searchAnswer(
    { ...usage.env, TAVILY_API_KEY: 'test-key' },
    'latest Node.js release',
    'user-id',
    {
      fetchImpl: async () => {
        providerCalls += 1;
        return jsonResponse({ results: [] }, 500);
      },
    },
  );
  assert.equal(result.code, 'provider-error');
  assert.equal(providerCalls, 1);
  assert.deepEqual(usage.calls, ['user-id']);
});

test('command setup adds search without changing the normal ask command', () => {
  const search = commands.find((command) => command.name === 'search');
  const ask = commands.find((command) => command.name === 'ask');
  assert.ok(search);
  assert.equal(search.options[0].name, 'query');
  assert.equal(search.options[0].required, true);
  assert.match(search.description, /Tavily/);
  assert.equal(ask.options[0].name, 'question');
  assert.match(ask.description, /products and projects/);
});

test('command registration does nothing when Discord already matches', async () => {
  const existing = [
    ...commands.map((command) => ({
      ...command,
      id: '123456789012345678',
      application_id: '123456789012345678',
      type: 1,
      name_localizations: null,
    })),
    { id: '876543210987654321', name: 'unrelated', description: 'Preserved', type: 1 },
  ];
  let gets = 0;
  let writes = 0;
  const result = await registerCommands({
    token: 'test-token',
    applicationId: '123456789012345678',
    guildId: '876543210987654321',
    fetchImpl: async (_url, options) => {
      if (options.method) writes += 1;
      else gets += 1;
      return jsonResponse(existing);
    },
  });
  assert.equal(result.changed, false);
  assert.equal(writes, 0);
  assert.equal(gets, 2);
  assert.ok(result.commands.includes('search'));
  assert.ok(result.commands.includes('unrelated'));
});

test('command registration preserves unrelated commands and verifies changes with GET', async () => {
  const unrelated = { id: '876543210987654321', name: 'unrelated', description: 'Preserved', type: 1 };
  const initial = [unrelated, ...commands.filter((command) => command.name !== 'search')];
  let verified = [];
  let write;
  let gets = 0;
  const result = await registerCommands({
    token: 'test-token',
    applicationId: '123456789012345678',
    guildId: '876543210987654321',
    fetchImpl: async (url, options) => {
      if (options.method) {
        write = { url, method: options.method, body: JSON.parse(options.body) };
        verified = [...initial, { ...write.body, id: '999999999999999999' }];
        return jsonResponse(write.body);
      }
      gets += 1;
      return jsonResponse(gets === 1 ? initial : verified);
    },
  });
  assert.equal(result.changed, true);
  assert.equal(gets, 2);
  assert.equal(write.method, 'POST');
  assert.equal(write.body.name, 'search');
  assert.match(write.url, /\/commands$/);
  assert.equal(JSON.stringify(write.body).includes('unrelated'), false);
  assert.equal(JSON.stringify(write.body).includes('ask'), false);
  assert.ok(result.commands.includes('search'));
  assert.ok(result.commands.includes('unrelated'));
});
