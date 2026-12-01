import { commands } from '../src/commands.js';

const token = process.env.DISCORD_TOKEN;
const applicationId = process.env.DISCORD_APPLICATION_ID;
const guildId = process.env.GUILD_ID;

if (!token || !applicationId) {
  console.error('DISCORD_TOKEN and DISCORD_APPLICATION_ID are required.');
  process.exit(1);
}

const url = guildId
  ? `https://discord.com/api/v10/applications/${applicationId}/guilds/${guildId}/commands`
  : `https://discord.com/api/v10/applications/${applicationId}/commands`;

const response = await fetch(url, {
  method: 'PUT',
  headers: {
    Authorization: `Bot ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(commands),
});

const text = await response.text();
if (!response.ok) {
  console.error(`Registration failed (${response.status}): ${text}`);
  process.exit(1);
}

const registered = JSON.parse(text);
console.log(`Registered ${registered.length} commands${guildId ? ` in guild ${guildId}` : ' globally'}:`);
for (const command of registered) console.log(`- /${command.name}`);
