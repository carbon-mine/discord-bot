import { existsSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const botDir = join(here, '..');
const workspace = join(botDir, '..');
const panelRoot = process.env.CARBONPANEL_ROOT || join(workspace, 'carbonpanel');
const knowledgeFile = join(botDir, 'knowledge.md');
const moduleFile = join(botDir, 'src', 'knowledge-text.js');

if (!existsSync(panelRoot)) {
  console.error(`CARBONPANEL_ROOT not found: ${panelRoot}`);
  console.error('Set CARBONPANEL_ROOT to a carbonpanel checkout, or place carbonpanel next to this repo.');
  process.exit(1);
}

const extraRoots = [
  'README.md',
  'DESIGN.md',
  'docker-compose.yml',
  'config.example.yaml',
  'docs/design-system/README.md',
  'docs/adr/0008-carbon-panel-brand-identity.md',
  'docs/adr/0009-shared-design-system.md',
  'docs/research/carbon-desktop-requirements-and-development-plan.md',
  'docs/research/carbon-mine-registry-and-client-feasibility.md',
  'docs/research/carbon-mine-desktop-launcher-reuse.md',
  'docs/research/staged-update-application.md',
  'docs/research/minecraft-sleep-deep-sleep.md',
  'docs/plans/carbon-mine-modpack-registry.md',
  'docs/plans/carbon-mine-client-isolation.md',
  'docs/runbook-server-operations.md',
  'docs/runbook-sleep-baseline.md',
  'docs/runbook-panel-db-restore.md',
  'docs/deep-sleep-tier-b.md',
];

function walk(dir, acc) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, acc);
    else if (/\.(md|mdx)$/i.test(name)) acc.push(full);
  }
  return acc;
}

function splitSections(text) {
  const lines = text.trim().split(/\r?\n/);
  const sections = [];
  let current = { heading: 'intro', lines: [] };

  for (const line of lines) {
    if (/^##\s+/.test(line) || /^###\s+/.test(line)) {
      if (current.lines.some((value) => value.trim())) sections.push(current);
      current = { heading: line.replace(/^#+\s+/, '').trim(), lines: [line] };
    } else {
      current.lines.push(line);
    }
  }
  if (current.lines.some((value) => value.trim())) sections.push(current);

  return sections
    .map((section) => ({
      heading: section.heading,
      text: section.lines.join('\n').trim(),
    }))
    .filter((section) => section.text.length > 40);
}

const docs = walk(join(panelRoot, 'docs/carbon-panel/src/content/docs'), []);
const all = [...extraRoots.map((path) => join(panelRoot, path)), ...docs];

// Include the public Desktop README when a checkout is available.
const desktopReadme =
  process.env.CARBON_DESKTOP_README || join(workspace, 'carbon-desktop-public', 'README.md');
if (existsSync(desktopReadme)) all.push(desktopReadme);

const chunks = [];
let skipped = 0;
for (const file of all) {
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch {
    skipped += 1;
    continue;
  }
  const rel = relative(panelRoot, file).replaceAll('\\', '/');
  for (const section of splitSections(text)) {
    const label = section.heading === 'intro' ? rel : `${rel} — ${section.heading}`;
    chunks.push(`\n\n---\n\n# Source: ${label}\n\n${section.text}\n`);
  }
}

const header = `# carbonmine knowledge base\n\nThis file is a generated, section-split snapshot of the carbonmine product documentation. It covers carbonmine, carbon-panel, carbon-desktop, and carbon-mod-registry. The Discord worker uses it for /ask retrieval.\n\nGenerated from the repository. Do not edit by hand; run \`npm run build:knowledge\`.\n`;
const content = header + chunks.join('');

writeFileSync(knowledgeFile, content, 'utf8');
writeFileSync(moduleFile, `export const knowledgeText = ${JSON.stringify(content)};\n`, 'utf8');

console.log(
  `wrote ${knowledgeFile} (${(statSync(knowledgeFile).size / 1024).toFixed(1)} KiB) and ${moduleFile} (${chunks.length} chunks, ${skipped} missing sources)`,
);
