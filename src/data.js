export const LINKS = {
  website: 'https://carbonpanel.dev/',
  docs: 'https://carbonpanel.dev/docs/',
  github: 'https://github.com/athNdev/carbonpanel',
  issues: 'https://github.com/athNdev/carbonpanel/issues',
  discord: 'https://discord.gg/b2BmBHbMZK',
};

export const PRODUCTS = {
  carbonmine: {
    name: 'carbonmine',
    color: 0x0f62fe,
    description:
      'carbonmine is the overarching project behind Carbon Panel, Carbon Desktop, Carbon Mod Registry, and future Minecraft infrastructure tools.',
    fields: [
      { name: 'Carbon Panel', value: 'Self-hosted Minecraft server management.', inline: true },
      { name: 'Carbon Desktop', value: 'A protected Minecraft Java launcher.', inline: true },
      { name: 'Carbon Mod Registry', value: 'A self-hosted mod and modpack registry.', inline: true },
      { name: 'Future projects', value: 'More Minecraft infrastructure tools as the project grows.', inline: true },
    ],
    footer: 'carbonmine A� build, host, and play',
  },
  'carbon-panel': {
    name: 'Carbon Panel',
    color: 0x0f62fe,
    description:
      'Self-hosted Minecraft server management, built around the way you play. Create and share modpacks, find and add datapacks, stage updates, and let idle servers rest.',
    fields: [
      { name: 'Modpack Studio', value: 'Create, export, and share packs in .mrpack, packwiz, CurseForge, and more.', inline: true },
      { name: 'Staged updates', value: 'Prepare changes, then apply on the next restart, a scheduled time, or an idle window.', inline: true },
      { name: 'Sleep & wake', value: 'Let empty servers rest. Wake on join when a player connects.', inline: true },
      { name: 'Backups', value: 'World-aware backups with retention and S3-compatible offsite storage.', inline: true },
    ],
    footer: 'carbon-panel A� self-hosted Minecraft server management',
    url: LINKS.website,
  },
  'carbon-desktop': {
    name: 'Carbon Desktop',
    color: 0x8a3ffc,
    description:
      'A native Minecraft Java launcher in development for Windows, Linux, and macOS. Organize local instances, review what each version needs, and prepare its game files and Java runtime from one desktop workspace.',
    fields: [
      { name: 'Instances', value: 'Create, edit, and clone vanilla profiles. Search the library, set memory and window size, and open the instance folder.', inline: true },
      { name: 'Review', value: 'Review the download size first, then fetch game files from Mojang and install a matching Temurin JDK.', inline: true },
      { name: 'Import', value: 'Review a Modrinth .mrpack before creating its own instance.', inline: true },
      { name: 'Workspace', value: 'Native file pickers, keyboard navigation, and System, Light, and Dark appearance.', inline: true },
    ],
    footer: 'carbon-desktop A� in development',
  },
  'carbon-mod-registry': {
    name: 'Carbon Mod Registry',
    color: 0x24a148,
    description:
      'A self-hosted registry for mods, modpacks, and community releases. Share one link; players see exactly what to install, update, and join.',
    fields: [
      { name: 'Publish', value: 'Prepare a release, preview the player files, and mark it current.', inline: true },
      { name: 'Subscribe', value: 'Players open one link and review the community, versions, content, and download size.', inline: true },
      { name: 'Verify', value: 'Signed releases, digests, and publisher trust on first use.', inline: true },
      { name: 'Self-host', value: 'Run an independent registry without a Carbon account or game server dependency.', inline: true },
    ],
    footer: 'carbon-mod-registry A� in development',
  },
};

export const ROADMAP = {
  carbonmine: 'Active A� shared platform, design system, and community infrastructure.',
  'carbon-panel': 'Active development A� staged updates, backups, access control, and multi-node support.',
  'carbon-desktop': 'In development A� launcher core, instance lifecycle, content management, and protected instances.',
  'carbon-mod-registry': 'In development A� signed releases, publisher trust, and self-hosted registry.',
};

export const RELEASE_REPOS = [
  { name: 'Carbon Panel', repo: 'athNdev/carbonpanel', env: 'CARBONPANEL_REPO', channelEnv: 'CARBON_PANEL_RELEASE_CHANNEL_ID' },
  { name: 'Carbon Desktop', repo: 'carbon-mine/carbon-desktop', env: 'CARBON_DESKTOP_REPO', channelEnv: 'CARBON_DESKTOP_RELEASE_CHANNEL_ID' },
  { name: 'Carbon Mod Registry', repo: '', env: 'CARBON_MOD_REGISTRY_REPO', channelEnv: 'CARBON_MOD_REGISTRY_RELEASE_CHANNEL_ID' },
];
