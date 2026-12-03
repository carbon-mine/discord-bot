import { RELEASE_REPOS } from './data.js';

export const RELEASE_STATE_PREFIX = 'release-announcements:';

const PRIVATE_REPO_DENYLIST = new Set(['athndev/carboncloud', 'carbon-mine/carboncloud']);

export function configuredReleaseRepos(env) {
  return (RELEASE_REPOS || [])
    .map((project) => ({
      name: project.name,
      repo: String(env?.[project.env] || project.repo || '').trim(),
      channelEnv: project.channelEnv,
      channelId: project.channelEnv
        ? String(env?.[project.channelEnv] || '').trim() || null
        : null,
    }))
    .filter((item) => item.repo && isSafeRepo(item.repo) && !isPrivateRepo(item.repo));
}

function isPrivateRepo(repo) {
  return PRIVATE_REPO_DENYLIST.has(String(repo).toLowerCase());
}

function isSafeRepo(repo) {
  return /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo);
}

export function safeHttpUrl(value) {
  try {
    const url = new URL(String(value || ''));
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : null;
  } catch {
    return null;
  }
}

export function releaseId(release) {
  if (!release) return '';
  if (release.id !== undefined && release.id !== null && release.id !== '') {
    return `id:${release.id}`;
  }
  return `tag:${release.tag_name ?? release.tag ?? ''}`;
}

export function sanitizeReleaseText(text) {
  return String(text ?? '')
    .replace(/\b[A-Z][A-Z0-9]{1,9}-\d+\b/g, '')
    .replace(/\b(Jira|Atlassian)\b/gi, 'the team')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function truncateText(text, limit = 1500) {
  const value = String(text ?? '').trim();
  if (value.length <= limit) return value;
  return `${value.slice(0, Math.max(0, limit - 1)).trimEnd()}…`;
}

export function formatReleaseAnnouncement(projectName, release) {
  const tag = release?.tag_name || release?.tag || 'release';
  const title = `${projectName} ${tag}`.slice(0, 256);
  const body = truncateText(sanitizeReleaseText(release?.body || ''), 1500);
  const descriptionParts = [];
  if (release?.name && String(release.name).trim() && String(release.name).trim() !== tag) {
    descriptionParts.push(`**${String(release.name).trim()}**`);
  }
  if (body) descriptionParts.push(body);
  if (!descriptionParts.length) descriptionParts.push('No release notes.');
  const embed = {
    title,
    description: descriptionParts.join('\n\n').slice(0, 4096),
    color: 0x0f62fe,
    footer: { text: 'carbonmine — release update' },
  };
  const url = safeHttpUrl(release?.html_url);
  if (url) embed.url = url;
  if (release?.published_at) {
    const timestamp = new Date(release.published_at);
    if (!Number.isNaN(timestamp.getTime())) embed.timestamp = timestamp.toISOString();
  }
  return { embeds: [embed], allowed_mentions: { parse: [] } };
}

function stateKey(repo) {
  return `${RELEASE_STATE_PREFIX}${repo}`;
}

function parseState(raw) {
  let value = raw;
  if (typeof value === 'string') {
    try {
      value = JSON.parse(value);
    } catch {
      return null;
    }
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  if (!Array.isArray(value.seen)) return null;
  return {
    seen: value.seen.map((item) => String(item)),
    baselinedAt: value.baselinedAt || null,
    updatedAt: value.updatedAt || null,
  };
}

async function fetchWithTimeout(fetchImpl, url, init, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchImpl(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function isAnnounceableRelease(repo, release) {
  if (!release || release.draft) return false;
  if (!release.published_at) return false;
  if (repo === 'athNdev/carbonpanel') {
    return /^carbonpanel-v/i.test(String(release.tag_name || ''));
  }
  return true;
}

async function fetchReleases(env, repo, fetchImpl, timeoutMs) {
  try {
    const response = await fetchWithTimeout(
      fetchImpl,
      `https://api.github.com/repos/${repo}/releases?per_page=100`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'carbonmine-discord-worker',
        },
      },
      timeoutMs,
    );
    if (!response || !response.ok) return null;
    const data = await response.json();
    return Array.isArray(data)
      ? data.filter((item) => isAnnounceableRelease(repo, item))
      : null;
  } catch {
    return null;
  }
}

async function sendAnnouncement(env, channelId, payload, fetchImpl, timeoutMs) {
  try {
    const response = await fetchWithTimeout(
      fetchImpl,
      `https://discord.com/api/v10/channels/${channelId}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bot ${env.DISCORD_BOT_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...payload, allowed_mentions: { parse: [] } }),
      },
      timeoutMs,
    );
    return Boolean(response && response.ok);
  } catch {
    return false;
  }
}

export async function pollReleaseUpdates(options = {}) {
  const env = options.env || {};
  const fetchImpl = options.fetch || fetch;
  const now = typeof options.now === 'function' ? options.now : () => Date.now();
  const storage = options.kv || options.storage || env.HISTORY || null;
  const timeoutMs = Number(options.timeoutMs || options.fetchTimeoutMs || 10000) || 10000;

  const result = {
    ok: true,
    configured: Boolean(env.DISCORD_BOT_TOKEN && storage),
    announced: [],
    baselined: false,
    baselinedRepos: [],
    errors: [],
    repos: [],
  };

  if (!env.DISCORD_BOT_TOKEN || !storage) {
    result.ok = false;
    result.reason = 'not-configured';
    return result;
  }

  const repos = configuredReleaseRepos(env);
  for (const project of repos) {
    const repo = project.repo;
    const channelId = project.channelId;
    const repoResult = {
      repo,
      name: project.name,
      channelId: channelId || null,
      baselined: false,
      announced: [],
      error: null,
    };

    if (!channelId) {
      repoResult.error = 'channel-not-configured';
      result.repos.push(repoResult);
      continue;
    }

    const releases = await fetchReleases(env, repo, fetchImpl, timeoutMs);
    if (!Array.isArray(releases)) {
      repoResult.error = 'release-fetch-failed';
      result.errors.push({ repo, error: repoResult.error });
      result.repos.push(repoResult);
      continue;
    }

    const key = stateKey(repo);
    let rawState = null;
    try {
      rawState = await storage.get(key);
    } catch {
      rawState = null;
    }
    const state = parseState(rawState);

    if (!state) {
      const seen = releases.map((release) => releaseId(release));
      try {
        await storage.put(
          key,
          JSON.stringify({
            seen,
            baselinedAt: new Date(now()).toISOString(),
            updatedAt: new Date(now()).toISOString(),
          }),
        );
      } catch {
        repoResult.error = 'state-write-failed';
        result.errors.push({ repo, error: repoResult.error });
      }
      repoResult.baselined = true;
      result.baselined = true;
      result.baselinedRepos.push(repo);
      result.repos.push(repoResult);
      continue;
    }

    const seen = new Set(state.seen);
    const ordered = [...releases].sort((left, right) => {
      const leftTime = Date.parse(left?.published_at || 0) || 0;
      const rightTime = Date.parse(right?.published_at || 0) || 0;
      if (leftTime !== rightTime) return leftTime - rightTime;
      return String(left?.id ?? left?.tag_name ?? '').localeCompare(String(right?.id ?? right?.tag_name ?? ''));
    });

    let stateChanged = false;
    for (const release of ordered) {
      const id = releaseId(release);
      if (!id || seen.has(id)) continue;
      if (!release.published_at) continue;

      const payload = formatReleaseAnnouncement(project.name, release);
      payload.nonce = `${repo}:${id}`;
      const ok = await sendAnnouncement(env, channelId, payload, fetchImpl, timeoutMs);
      if (ok) {
        seen.add(id);
        stateChanged = true;
        const announcedItem = {
          repo,
          project: project.name,
          id,
          tag: release.tag_name || release.tag || null,
          url: safeHttpUrl(release?.html_url),
          channelId,
        };
        repoResult.announced.push(announcedItem);
        result.announced.push(announcedItem);
      } else {
        repoResult.error = repoResult.error || 'announcement-send-failed';
        result.errors.push({ repo, id, error: 'announcement-send-failed' });
      }
    }

    if (stateChanged) {
      try {
        await storage.put(
          key,
          JSON.stringify({
            seen: [...seen],
            baselinedAt: state.baselinedAt,
            updatedAt: new Date(now()).toISOString(),
          }),
        );
      } catch {
        repoResult.error = 'state-write-failed';
        result.errors.push({ repo, error: repoResult.error });
      }
    }

    result.repos.push(repoResult);
  }

  return result;
}

export async function releaseAnnouncementStatus(env) {
  let storage = env?.HISTORY || null;
  if (env?.RELEASE_ANNOUNCEMENTS?.get) {
    const stub = env.RELEASE_ANNOUNCEMENTS.get(env.RELEASE_ANNOUNCEMENTS.idFromName('global'));
    storage = {
      async get(key) {
        return stub.get(key);
      },
      async put(key, value) {
        return stub.put(key, value);
      },
    };
  }
  const state = {};
  if (storage) {
    for (const project of configuredReleaseRepos(env)) {
      try {
        const raw = await storage.get(`${RELEASE_STATE_PREFIX}${project.repo}`);
        state[project.repo] = parseState(raw);
      } catch {
        state[project.repo] = null;
      }
    }
  }
  return {
    configured: Boolean(env?.DISCORD_BOT_TOKEN && storage),
    repos: configuredReleaseRepos(env).map((item) => ({
      name: item.name,
      repo: item.repo,
      channelId: item.channelId,
    })),
    state,
  };
}

export default pollReleaseUpdates;
