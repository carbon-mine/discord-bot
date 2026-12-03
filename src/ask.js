import { sanitizeInternal } from './jira.js';

export const WORDLE_GAME_URL = 'https://www.nytimes.com/games/wordle/index.html';
const WORDLE_ENDPOINT = 'https://www.nytimes.com/svc/wordle/v2';
const WORDLE_TIMEOUT_MS = 8000;
const WORDLE_SOURCE = { label: 'New York Times Wordle', url: WORDLE_GAME_URL };

const PROJECT_TERMS =
  /\b(?:carbon|carbonmine|carbon\s+mine|carbon[-\s]+panel|carbon[-\s]+desktop|carbon[-\s]+mod[-\s]+registry|minecraft|modpacks?|datapacks?|modrinth|curseforge|proxmox|staged[-\s]+updates?|deep[-\s]+sleep|server[-\s]+(?:sleep|freeze))\b/i;
const FOLLOW_UP =
  /^(?:(?:why|how|when|where)\??|(?:and|but|so|also)\b.*|(?:what|how)\s+about\b.*|(?:tell me more|more details|continue|elaborate)\b.*)$/i;
const CURRENT_TERMS =
  /\b(?:today|tonight|yesterday|tomorrow|right\s+now|currently|breaking\s+news|latest\s+news|live\s+(?:score|updates?)|weather\s+(?:today|now|tomorrow)|news\s+today|stock\s+price)\b/i;

function cleanHistory(history, limit = 10, contentLimit = 2000) {
  return history
    .slice(-limit)
    .filter(
      (message) =>
        message &&
        (message.role === 'user' || message.role === 'assistant') &&
        typeof message.content === 'string' &&
        message.content.trim(),
    )
    .map((message) => ({
      role: message.role,
      content: message.content.slice(0, contentLimit),
    }));
}

export function isWordleSolutionQuestion(question) {
  const text = String(question ?? '');
  if (!/\bwordle\b/i.test(text)) return false;
  if (/\b(?:yesterday|tomorrow)\b|\b\d{4}-\d{2}-\d{2}\b/i.test(text)) return false;
  return /\b(?:today(?:'s)?|current|solution|answer|spoiler)\b/i.test(text);
}

function isFollowUp(question) {
  const text = String(question ?? '').trim();
  return text.length <= 160 && (FOLLOW_UP.test(text) || /\b(?:it|its|this|that|they|them|these|those)\b/i.test(text));
}

function hasProjectContext(history) {
  let project = false;
  for (const message of cleanHistory(history, 10, 2000)) {
    if (message.role !== 'user') continue;
    if (isWordleSolutionQuestion(message.content)) {
      project = false;
    } else if (PROJECT_TERMS.test(message.content)) {
      project = true;
    } else if (!isFollowUp(message.content)) {
      project = false;
    }
  }
  return project;
}

export function questionRoute(question, history = []) {
  if (isWordleSolutionQuestion(question)) return 'wordle';
  if (PROJECT_TERMS.test(String(question ?? ''))) return 'project';
  if (hasProjectContext(history) && isFollowUp(question)) return 'project';
  return 'general';
}

export function requiresLiveData(question) {
  return CURRENT_TERMS.test(String(question ?? ''));
}

export function projectHistoryMessages(history) {
  return cleanHistory(history);
}

export function generalMessages(question, history = []) {
  const systemPrompt = [
    'You are Carbon, a helpful general-knowledge assistant in a Discord channel.',
    'Answer the user directly and concisely using Discord markdown.',
    'Use recent conversation history only for continuity.',
    'No project documentation, retrieval, browsing, or live data is supplied for this route; do not claim to have consulted sources.',
    'Do not make current or live claims. If the request needs current information, say that you cannot verify it instead of guessing.',
    'Never provide a Wordle solution; the separate official Wordle lookup handles that.',
    'Never invent or include URLs, citations, internal tracker names, issue keys, or item numbers.',
  ].join(' ');

  return [
    { role: 'system', content: systemPrompt },
    ...cleanHistory(history, 6, 1200),
    { role: 'user', content: String(question ?? '') },
  ];
}

export function sanitizeGeneralAnswer(text) {
  return sanitizeInternal(text)
    .replace(/<@!?&?\d+>/g, '')
    .replace(/@(?:everyone|here)\b/gi, '')
    .replace(/\[([^\]]+)\]\(\s*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*$/gm, '$1')
    .replace(/\]\(\s*/g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function utcPuzzleDate(now = new Date()) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new RangeError('A valid current time is required for the Wordle puzzle date');
  }
  return now.toISOString().slice(0, 10);
}

function validatePuzzle(data, requestedDate) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('NYT Wordle returned a non-object response');
  }
  if (data.print_date !== requestedDate || !/^\d{4}-\d{2}-\d{2}$/.test(data.print_date)) {
    throw new Error('NYT Wordle returned a different or invalid puzzle date');
  }
  const parsedDate = new Date(`${data.print_date}T00:00:00.000Z`);
  if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== data.print_date) {
    throw new Error('NYT Wordle returned an impossible puzzle date');
  }
  if (data.print_date < '2021-06-19') {
    throw new Error('NYT Wordle returned a puzzle date outside the supported range');
  }
  if (typeof data.solution !== 'string' || !/^[a-z]{5}$/.test(data.solution)) {
    throw new Error('NYT Wordle returned an invalid solution');
  }
  return { date: data.print_date, solution: data.solution };
}

async function fetchPuzzle(date, fetchImpl, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(`${WORDLE_ENDPOINT}/${date}.json`, {
      signal: controller.signal,
      // Manual is supported on the current Workers runtime; response.ok below
      // rejects every 3xx, so no redirect target is ever contacted.
      redirect: 'manual',
      headers: {
        Accept: 'application/json',
        'User-Agent': 'carbonmine-discord/1.0',
      },
    });
    if (!response.ok) throw new Error(`NYT Wordle returned HTTP ${response.status}`);
    if (!response.headers.get('content-type')?.toLowerCase().includes('application/json')) {
      throw new Error('NYT Wordle returned a non-JSON response');
    }
    const body = await response.text();
    if (body.length > 4096) throw new Error('NYT Wordle response was unexpectedly large');
    let data;
    try {
      data = JSON.parse(body);
    } catch {
      throw new Error('NYT Wordle returned malformed JSON');
    }
    return validatePuzzle(data, date);
  } finally {
    clearTimeout(timer);
  }
}

export async function wordleAnswer({ now = new Date(), fetchImpl = fetch, timeoutMs = WORDLE_TIMEOUT_MS } = {}) {
  const date = utcPuzzleDate(now);
  try {
    const puzzle = await fetchPuzzle(date, fetchImpl, timeoutMs);
    return {
      kind: 'wordle',
      answer: sanitizeInternal([
        `**NYT Wordle — ${puzzle.date} (UTC puzzle date)**`,
        `Solution (spoiler): ||${puzzle.solution.toUpperCase()}||`,
        'Source: New York Times Wordle, direct official JSON lookup; no AI used.',
      ].join('\n')),
      sources: [],
      jira: false,
      source: WORDLE_SOURCE,
      puzzleDate: puzzle.date,
      available: true,
    };
  } catch (error) {
    return {
      kind: 'wordle',
      answer: [
        `I couldn't verify the Wordle solution for **${date} (UTC puzzle date)** from the New York Times.`,
        "I won't guess it. Please try again shortly or check the official New York Times Wordle puzzle.",
      ].join('\n\n'),
      sources: [],
      jira: false,
      source: WORDLE_SOURCE,
      puzzleDate: date,
      available: false,
      diagnostic: (error instanceof Error ? `${error.name}: ${error.message}` : 'Unknown Wordle lookup error').slice(0, 200),
    };
  }
}

export function askEmbed(result, links) {
  const kind = result.kind ?? 'project';
  const embed = {
    title: kind === 'wordle' ? 'NYT Wordle' : kind === 'general' ? 'Carbon assistant' : 'carbonmine AI',
    description: result.answer.slice(0, 4096),
    color: 0x0f62fe,
    fields: [],
    footer: {
      text:
        kind === 'wordle'
          ? 'NYT Wordle · official direct lookup · no AI'
          : kind === 'general'
            ? 'Carbon assistant · general answer · no live sources'
            : 'carbonmine AI · answers from project docs',
    },
  };

  if (kind === 'project' && result.sources.length) {
    embed.fields.push({
      name: 'Sources',
      value: result.sources.map((source) => `\`${source}\``).join('\n').slice(0, 1024),
    });
  }
  if (kind === 'project') {
    embed.fields.push({ name: 'Docs', value: `${links.website} · ${links.docs}`, inline: false });
  }
  if (kind === 'wordle' && result.source) {
    embed.fields.push({ name: 'Source', value: `[${result.source.label}](${result.source.url})`, inline: false });
  }
  return embed;
}

export function mentionFooter(result, docsUrl) {
  const kind = result.kind ?? 'project';
  if (kind === 'wordle') {
    return `Source: New York Times Wordle · direct official lookup, no AI · <${WORDLE_GAME_URL}>`;
  }
  if (kind === 'general') return 'Carbon assistant · general answer · no live sources';
  return `Source: carbonmine project docs · Docs: <${docsUrl}>`;
}
