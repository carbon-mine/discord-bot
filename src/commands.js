export const commands = [
  { name: 'carbonmine', description: 'Overview of the carbonmine project' },
  { name: 'panel', description: 'About Carbon Panel' },
  { name: 'desktop', description: 'About Carbon Desktop' },
  { name: 'registry', description: 'About Carbon Mod Registry' },
  { name: 'docs', description: 'Links to carbonmine documentation' },
  { name: 'links', description: 'All carbonmine links' },
  { name: 'releases', description: 'Latest releases across carbonmine projects' },
  { name: 'roadmap', description: 'Current carbonmine roadmap' },
  { name: 'status', description: 'Current focus and known work across carbonmine projects' },
  {
    name: 'search',
    description: 'Search the public web with Tavily; only your query is sent',
    options: [
      {
        type: 3,
        name: 'query',
        description: 'Public web query; no links, credentials, or private details',
        required: true,
      },
    ],
  },
  {
    name: 'ask',
    description: 'Ask the carbonmine AI a question about the products and projects',
    options: [
      {
        type: 3,
        name: 'question',
        description: 'Your question',
        required: true,
      },
    ],
  },
];

function matches(existing, desired) {
  if (Array.isArray(desired)) {
    return Array.isArray(existing)
      && existing.length === desired.length
      && desired.every((item, index) => matches(existing[index], item));
  }
  if (desired && typeof desired === 'object') {
    return existing && typeof existing === 'object'
      && Object.entries(desired).every(([key, value]) => matches(existing[key], value));
  }
  return existing === desired;
}

function registrationUrl(applicationId, guildId) {
  if (!/^\d+$/.test(applicationId) || (guildId && !/^\d+$/.test(guildId))) {
    throw new Error('Valid Discord application and guild IDs are required');
  }
  return guildId
    ? `https://discord.com/api/v10/applications/${applicationId}/guilds/${guildId}/commands`
    : `https://discord.com/api/v10/applications/${applicationId}/commands`;
}

async function requestDiscord(fetchImpl, url, token, init = {}) {
  const response = await fetchImpl(url, {
    ...init,
    headers: {
      Authorization: `Bot ${token}`,
      'Content-Type': 'application/json',
    },
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(`Discord command API returned HTTP ${response.status}`);
  return data;
}

async function listCommands(fetchImpl, url, token) {
  const data = await requestDiscord(fetchImpl, url, token);
  if (!Array.isArray(data)) throw new Error('Discord command API returned an invalid command list');
  return data;
}

// Write only missing or changed local commands. Unknown registrations stay
// untouched, and a final GET proves what Discord actually stored.
export async function registerCommands({
  token,
  applicationId,
  guildId,
  fetchImpl = fetch,
}) {
  if (!token || !applicationId) throw new Error('Discord token and application ID are required');
  const url = registrationUrl(applicationId, guildId);
  const existing = await listCommands(fetchImpl, url, token);
  let changed = false;

  for (const desired of commands) {
    const registered = existing.find((command) => command.name === desired.name);
    if (registered && matches(registered, desired)) continue;
    if (registered && !/^\d+$/.test(registered.id)) throw new Error(`/${desired.name} has no valid registration ID`);
    await requestDiscord(fetchImpl, registered ? `${url}/${registered.id}` : url, token, {
      method: registered ? 'PATCH' : 'POST',
      body: JSON.stringify(desired),
    });
    changed = true;
  }

  const verified = await listCommands(fetchImpl, url, token);
  if (!commands.every((desired) => {
    const registered = verified.find((command) => command.name === desired.name);
    return registered && matches(registered, desired);
  })) {
    throw new Error('Discord command verification did not match the local definitions');
  }
  return { changed, commands: verified.map((command) => command.name) };
}
