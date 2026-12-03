import { questionRoute } from './ask.js';
import { sanitizeInternal } from './jira.js';

export const TAVILY_SEARCH_ENDPOINT = 'https://api.tavily.com/search';
export const SEARCH_QUERY_MAX_BYTES = 300;
export const SEARCH_RESPONSE_MAX_BYTES = 64 * 1024;
export const SEARCH_TIMEOUT_MS = 8000;

const EXPLICIT_SEARCH = /^search\s*:\s*(.*)$/is;
const LOOKUP_REQUEST =
  /^(?:(?:please|can\s+you|could\s+you)\s+)*(?:look\s+up|search(?:\s+for|\s+online|\s+the\s+(?:web|internet)(?:\s+for)?)?|find\s+(?:out\s+)?about|check\s+(?:online|the\s+web)\s+for)\b/i;
const FRESH_REQUEST =
  /\b(?:today|tonight|yesterday|tomorrow|right\s+now|latest|recent|breaking|live)\b|\bcurrently\b|\bcurrent\s+(?:news|events?|headlines|status|version|release|weather|conditions?|prices?|scores?|time|date)\b|\b(?:weather|forecast)\s+(?:in|for|at)\b|\b(?:news|headlines)\s+(?:about|on|in|from|for)\b|\bin\s+the\s+news\b|\b(?:stock|share)\s+price\b/i;
const CONTEXT_DEPENDENT =
  /^(?:(?:why|how|when|where)\??|(?:what|how)\s+about\b.*|(?:tell\s+me\s+more|more\s+details|continue|elaborate)\b.*)$|\b(?:it|its|this|that|they|them|these|those)\b/i;
const PRIVATE_QUERY =
  /(?:[a-z][a-z0-9+.-]*:\/\/|www\.|```|-----BEGIN\s+[A-Z\s]+-----|<@!?&?\d+>|<#\d+>|@(?:everyone|here)\b|\b\d{17,20}\b|\b[A-Z][A-Z0-9_]+-\d+\b|\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b|\b(?:\d{1,3}\.){3}\d{1,3}\b|\b[a-z0-9.-]+:\d{2,5}\b|\b[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\b|\b(?:jira|atlassian|localhost|internal|confidential)\b|\.(?:internal|local)\b|\b(?:api[_ -]?key|access[_ -]?token|token|auth(?:orization)?|password|passwd|secret|credential)\b\s*(?:is\s+)?[:=]|\bbearer\s+[a-z0-9._~+/=-]+|\bAKIA[0-9A-Z]{16}\b|\b(?:tvly|sk|gh[pousr]|xox[baprs])[-_][a-z0-9_-]{8,}\b)/i;
const MAX_RESULT_URL_CHARS = 600;
const MAX_DISCORD_MESSAGE_CHARS = 1900;

// Explicit search works only with an actual bot mention. Automatic routing is
// narrower: a direct, standalone guild mention and the current message only.
export function gatewaySearchRoute(question, { mentioned = false, directMention = false, inGuild = false } = {}) {
  const text = String(question ?? '').trim();
  const explicit = mentioned ? text.match(EXPLICIT_SEARCH) : null;
  if (explicit) return { query: explicit[1].trim(), explicit: true };

  if (!directMention || !inGuild || !text || questionRoute(text) !== 'general') return null;
  if (CONTEXT_DEPENDENT.test(text)) return null;
  if (!LOOKUP_REQUEST.test(text) && !FRESH_REQUEST.test(text)) return null;
  return { query: text, explicit: false };
}

export function validateSearchQuery(question) {
  const query = String(question ?? '').trim();
  if (!query) return { ok: false, reason: 'empty' };
  if (new TextEncoder().encode(query).length > SEARCH_QUERY_MAX_BYTES) return { ok: false, reason: 'too-long' };
  if (/[\u0000-\u001f\u007f]/.test(query) || PRIVATE_QUERY.test(query)) {
    return { ok: false, reason: 'unsafe' };
  }
  return { ok: true, query };
}

function cleanDisplayText(value, limit) {
  const text = sanitizeInternal(String(value ?? ''))
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]*>/g, ' ')
    .replace(/@(?:everyone|here)\b/gi, '')
    .replace(/\b(?:[a-z][a-z0-9+.-]*:\/\/|www\.)\S*/gi, '')
    .replace(/[\\`*_{}\[\]<>~|]/g, '')
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= limit) return text;
  return `${text.slice(0, limit - 1).trimEnd()}…`;
}

function safeResultUrl(value) {
  const text = String(value ?? '');
  if (!text || text.length > MAX_RESULT_URL_CHARS) return null;
  try {
    const url = new URL(text);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function normalizedResults(data) {
  if (!data || typeof data !== 'object' || !Array.isArray(data.results)) {
    throw new Error('Tavily returned an invalid result list');
  }
  return data.results.flatMap((result) => {
    const url = safeResultUrl(result?.url);
    if (!url) return [];
    return [{
      title: cleanDisplayText(result.title, 120) || 'Untitled result',
      snippet: cleanDisplayText(result.content, 240),
      url,
    }];
  }).slice(0, 3);
}

export function formatSearchResults(results) {
  let answer = '**Public web search · Tavily · no AI**';
  let count = 0;
  for (const result of results.slice(0, 3)) {
    const block = [
      `**${count + 1}. ${result.title}**`,
      result.snippet,
      `<${result.url}>`,
    ].filter(Boolean).join('\n');
    if (answer.length + block.length + 2 > MAX_DISCORD_MESSAGE_CHARS) break;
    answer += `\n\n${block}`;
    count += 1;
  }
  if (!count) return `${answer}\n\nNo safe public web results were returned.`;
  return answer;
}

async function boundedJson(response) {
  const declared = Number(response.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > SEARCH_RESPONSE_MAX_BYTES) {
    throw new Error('Tavily response exceeded the byte limit');
  }
  if (!response.headers.get('content-type')?.toLowerCase().includes('application/json')) {
    throw new Error('Tavily returned a non-JSON response');
  }
  if (!response.body) throw new Error('Tavily returned an empty response');

  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > SEARCH_RESPONSE_MAX_BYTES) {
      await reader.cancel().catch(() => {});
      throw new Error('Tavily response exceeded the byte limit');
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}

export async function fetchTavilyResults({
  apiKey,
  query,
  fetchImpl = fetch,
  timeoutMs = SEARCH_TIMEOUT_MS,
}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(TAVILY_SEARCH_ENDPOINT, {
      method: 'POST',
      redirect: 'manual',
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        search_depth: 'basic',
        auto_parameters: false,
        max_results: 3,
        include_answer: false,
        include_raw_content: false,
        include_images: false,
      }),
    });
    if (!response.ok) throw new Error(`Tavily returned HTTP ${response.status}`);
    return normalizedResults(await boundedJson(response));
  } finally {
    clearTimeout(timer);
  }
}

function validationAnswer(reason) {
  if (reason === 'empty') return 'Use `/search query: ...` or mention me with `search: ...` and a public web query.';
  if (reason === 'too-long') return 'Keep web search queries to 300 UTF-8 bytes or fewer.';
  return 'I can only search a short, standalone public web query. Remove links, credentials, private or internal details, and other messages.';
}

// Shared by slash commands, direct mentions, and the authenticated smoke route.
// Failed provider calls stay reserved: they may already have consumed a credit.
export async function searchAnswer(env, question, userId, options = {}) {
  const validation = validateSearchQuery(question);
  if (!validation.ok) return { ok: false, code: 'invalid-query', answer: validationAnswer(validation.reason) };

  const apiKey = String(env.TAVILY_API_KEY ?? '').trim();
  if (!apiKey) {
    return { ok: false, code: 'not-configured', answer: 'Public web search is not configured yet.' };
  }

  const usage = env.AI_USAGE.get(env.AI_USAGE.idFromName('global'));
  const reservation = await usage.reserveSearch(String(userId || 'anonymous'));
  if (!reservation.allowed) {
    const answer = reservation.reason === 'user'
      ? 'You have used your 5 public web searches for today. Your allowance resets at 00:00 UTC.'
      : "Today's 20 public web searches are used up. The global allowance resets at 00:00 UTC.";
    return { ok: false, code: 'rate-limited', answer };
  }

  try {
    const results = await fetchTavilyResults({
      apiKey,
      query: validation.query,
      fetchImpl: options.fetchImpl ?? fetch,
      timeoutMs: options.timeoutMs ?? SEARCH_TIMEOUT_MS,
    });
    return { ok: true, code: 'ok', answer: formatSearchResults(results) };
  } catch {
    return { ok: false, code: 'provider-error', answer: 'Public web search is unavailable right now. Please try again later.' };
  }
}
