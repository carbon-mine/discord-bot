import { registerCommands } from '../src/commands.js';

const token = process.env.DISCORD_TOKEN;
const applicationId = process.env.DISCORD_APPLICATION_ID;
const guildId = process.env.GUILD_ID;

if (!token || !applicationId) {
  console.error('DISCORD_TOKEN and DISCORD_APPLICATION_ID are required.');
  process.exit(1);
}

try {
  const result = await registerCommands({ token, applicationId, guildId });
  console.log(result.changed ? 'Command definitions updated.' : 'Command definitions already current; no writes needed.');
  console.log(`Verified ${result.commands.length} commands${guildId ? ` in guild ${guildId}` : ' globally'} with Discord REST GET:`);
  for (const name of result.commands) console.log(`- /${name}`);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
