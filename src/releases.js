import { RELEASE_REPOS } from './data.js';
import { sanitizeInternal } from './jira.js';

export const RELEASE_STATE_PREFIX = 'release-announcements:';

const DEFAULT_TIMEOUT_MS = 10_000;
const MAX_TIMEOUT_MS = 30_000;

export function configuredReleaseRepos(env) {
  return RELEASE_REPOS.map((project) => ({
    ...project,
    channelId: String(env?.[project.channelEnv] || '').trim() || null,
  }));
}

export function safeGithubReleaseUrl(value, repo) {
  try {
    const url = new URL(String(value || ''));
    const releasePath = `/${String(repo).toLowerCase()}/releases/`;
    if (
      url.origin !== 'https://github.com'
      || url.username
      || url.password
      || !url.pathname.toLowerCase().startsWith(releasePath)
    ) return null;
    return url.toString();
  } catch {
    return null;
  }
}

// Discord accepts a numeric nonce of at most 25 characters. GitHub release IDs
// are also the durable dedup key, so malformed API items are never announced.
export function releaseId(release) {
  const id = String(release?.id ?? '');
  return /^\d{1,25}$/.test(id) ? id : '';
}

function truncateText(text, limit = 1500) {
  const value = String(text ?? '').trim();
  if (value.length <= limit) return value;
  return `${value.slice(0, Math.max(0, limit - 1)).trimEnd()}…`;
}

export function formatReleaseAnnouncement(project, release) {
  const tag = sanitizeInternal(release?.tag_name || 'release');
  const title = `${project.name} ${tag}`.slice(0, 256);
  const body = truncateText(sanitizeInternal(release?.body || ''), 1500);
  const name = sanitizeInternal(release?.name || '');
  const descriptionParts = [];
  if (name && name !== tag) descriptionParts.push(`**${name}**`);
  if (body) descriptionParts.push(body);
  if (!descriptionParts.length) descriptionParts.push('No release notes.');

  const embed = {
    title,
    description: descriptionParts.join('\n\n').slice(0, 4096),
    color: 0x0f62fe,
    footer: { text: 'carbonmine — release update' },
  };
  const url = safeGithubReleaseUrl(release?.html_url, project.repo);
  if (url) embed.url = url;
  embed.timestamp = new Date(release.published_at).toISOString();
  return { embeds: [embed], allowed_mentions: { parse: [] } };
}

function timeoutDuration(value) {
  const timeout = Number(value);
  if (!Number.isFinite(timeout) || timeout <= 0) return DEFAULT_TIMEOUT_MS;
  return Math.min(MAX_TIMEOUT_MS, Math.max(1, Math.trunc(timeout)));
}

async function requestJson(fetchImpl, url, init, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutDuration(timeoutMs));
  try {
    const response = await fetchImpl(url, { ...init, signal: controller.signal });
    const data = await response.json().catch(() => null);
    return { response, data };
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error(`request timed out after ${timeoutDuration(timeoutMs)}ms`);
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

function isPublishedRelease(project, release) {
  if (!release || release.draft || !releaseId(release)) return false;
  if (!release.published_at || Number.isNaN(Date.parse(release.published_at))) return false;
  if (project.repo === 'athNdev/carbonpanel') {
    return String(release.tag_name || '').startsWith('carbonpanel-v');
  }
  return true;
}

// Both the slash command and the announcer use only public, unauthenticated
// GitHub metadata. Drafts and unqualified Panel tags never enter either path.
export async function fetchPublishedReleases(project, options = {}) {
  const fetchImpl = options.fetch || globalThis.fetch;
  const repo = project.repo;
  let result;
  try {
    result = await requestJson(
      fetchImpl,
      `https://api.github.com/repos/${repo}/releases?per_page=100`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'carbonmine-discord-worker',
          'X-GitHub-Api-Version': '2022-11-28',
        },
      },
      options.timeoutMs,
    );
  } catch (error) {
    throw new Error(`GitHub request failed for ${repo}: ${error.message}`);
  }

  if (!result.response?.ok) {
    throw new Error(`GitHub HTTP ${result.response?.status ?? 'unknown'} for ${repo}`);
  }
  if (!Array.isArray(result.data)) {
    throw new Error(`GitHub returned an invalid release list for ${repo}`);
  }
  return result.data
    .filter((release) => isPublishedRelease(project, release))
    .sort((left, right) => {
      const timeDifference = Date.parse(right.published_at) - Date.parse(left.published_at);
      if (timeDifference) return timeDifference;
      return releaseId(right).localeCompare(releaseId(left), undefined, { numeric: true });
    });
}

async function sendAnnouncement(env, project, release, fetchImpl, timeoutMs) {
  const nonce = releaseId(release);
  if (!nonce || nonce.length > 25) return { ok: false, error: 'invalid numeric release ID' };
  const payload = {
    ...formatReleaseAnnouncement(project, release),
    nonce,
    allowed_mentions: { parse: [] },
  };

  try {
    const { response } = await requestJson(
      fetchImpl,
      `https://discord.com/api/v10/channels/${project.channelId}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bot ${env.DISCORD_BOT_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      },
      timeoutMs,
    );
    if (!response?.ok) {
      return { ok: false, error: `Discord HTTP ${response?.status ?? 'unknown'}` };
    }
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error.message };
  }
}

function stateKey(repo) {
  return `${RELEASE_STATE_PREFIX}${repo}`;
}

function parseState(raw) {
  if (typeof raw !== 'string') return null;
  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!value || typeof value !== 'object' || !Array.isArray(value.seen)) return null;
  const seen = value.seen.map((item) => {
    const text = String(item);
    return /^id:\d{1,25}$/.test(text) ? text.slice(3) : text;
  }).filter((item) => /^\d{1,25}$/.test(item));
  return {
    seen,
    baselinedAt: value.baselinedAt || null,
    updatedAt: value.updatedAt || null,
  };
}

function serializedState(state, now) {
  return JSON.stringify({
    seen: [...state.seen],
    baselinedAt: state.baselinedAt,
    updatedAt: new Date(now()).toISOString(),
  });
}

function recordError(result, repoResult, error, details = {}) {
  repoResult.error = error;
  result.errors.push({ repo: repoResult.repo, error, ...details });
}

export async function pollReleaseUpdates(options = {}) {
  const env = options.env || {};
  const storage = options.storage;
  const fetchImpl = options.fetch || globalThis.fetch;
  const now = typeof options.now === 'function' ? options.now : () => Date.now();
  const result = {
    ok: Boolean(env.DISCORD_BOT_TOKEN && storage),
    configured: Boolean(env.DISCORD_BOT_TOKEN && storage),
    announced: [],
    baselined: false,
    baselinedRepos: [],
    errors: [],
    repos: [],
  };
  if (!result.configured) {
    result.reason = 'not-configured';
    return result;
  }

  for (const project of configuredReleaseRepos(env)) {
    const repoResult = {
      repo: project.repo,
      name: project.name,
      channelId: project.channelId,
      baselined: false,
      announced: [],
      error: null,
    };
    result.repos.push(repoResult);

    if (!project.channelId) {
      recordError(result, repoResult, 'channel-not-configured');
      console.error(`release-announcements: ${project.channelEnv} is missing for ${project.repo}`);
      continue;
    }

    let releases;
    try {
      releases = await fetchPublishedReleases(project, {
        fetch: fetchImpl,
        timeoutMs: options.timeoutMs,
      });
    } catch (error) {
      recordError(result, repoResult, 'release-fetch-failed');
      console.error(`release-announcements: ${error.message}`);
      continue;
    }

    const key = stateKey(project.repo);
    let rawState;
    try {
      rawState = await storage.get(key);
    } catch (error) {
      recordError(result, repoResult, 'state-read-failed');
      console.error(`release-announcements: state read failed for ${project.repo}: ${error.message}`);
      continue;
    }

    if (rawState === null || rawState === undefined) {
      const timestamp = new Date(now()).toISOString();
      const state = {
        seen: new Set(releases.map((release) => releaseId(release))),
        baselinedAt: timestamp,
      };
      try {
        await storage.put(key, serializedState(state, now));
      } catch (error) {
        recordError(result, repoResult, 'state-write-failed');
        console.error(`release-announcements: baseline write failed for ${project.repo}: ${error.message}`);
        continue;
      }
      repoResult.baselined = true;
      result.baselined = true;
      result.baselinedRepos.push(project.repo);
      console.log(`release-announcements: baselined ${project.repo} with ${releases.length} published releases`);
      continue;
    }

    const stored = parseState(rawState);
    if (!stored) {
      recordError(result, repoResult, 'state-invalid');
      console.error(`release-announcements: stored state is invalid for ${project.repo}`);
      continue;
    }
    const state = {
      seen: new Set(stored.seen),
      baselinedAt: stored.baselinedAt,
    };

    for (const release of [...releases].reverse()) {
      const id = releaseId(release);
      if (state.seen.has(id)) continue;

      const sent = await sendAnnouncement(env, project, release, fetchImpl, options.timeoutMs);
      if (!sent.ok) {
        recordError(result, repoResult, 'announcement-send-failed', { id });
        console.error(`release-announcements: send failed for ${project.repo} release ${id}: ${sent.error}`);
        break;
      }

      state.seen.add(id);
      const announced = {
        repo: project.repo,
        project: project.name,
        id,
        tag: release.tag_name || null,
        url: safeGithubReleaseUrl(release.html_url, project.repo),
        channelId: project.channelId,
      };
      repoResult.announced.push(announced);
      result.announced.push(announced);

      // Persist each success before attempting the next send. If this write
      // fails, the next poll retries with the same Discord nonce.
      try {
        await storage.put(key, serializedState(state, now));
      } catch (error) {
        recordError(result, repoResult, 'state-write-failed', { id });
        console.error(`release-announcements: dedup write failed for ${project.repo} release ${id}: ${error.message}`);
        break;
      }
      console.log(`release-announcements: announced ${project.repo} release ${id}`);
    }
  }

  result.ok = result.errors.length === 0;
  return result;
}

export async function releaseAnnouncementStatus(env, storage) {
  const repos = configuredReleaseRepos(env);
  const state = {};
  for (const project of repos) {
    if (!storage) {
      state[project.repo] = null;
      continue;
    }
    try {
      const raw = await storage.get(stateKey(project.repo));
      state[project.repo] = raw === null || raw === undefined ? null : parseState(raw);
    } catch {
      state[project.repo] = null;
    }
  }
  return {
    configured: Boolean(env?.DISCORD_BOT_TOKEN && storage && repos.every((project) => project.channelId)),
    repos: repos.map((project) => ({
      name: project.name,
      repo: project.repo,
      channelId: project.channelId,
    })),
    state,
  };
}
