import assert from 'node:assert/strict';
import test from 'node:test';

import { createSearch, extractSnippet, parseKnowledge } from '../src/knowledge.js';

const raw = `# carbonmine knowledge

# Source: docs/install.md - Install

Run the installer with docker compose.

# Source: docs/backup.md - Backups

Backups are stored next to the server world.

# Source: docs/proxmox.md - Proxmox

Create an LXC container, then run the helper script.
`;

test('parseKnowledge returns one chunk per source section', () => {
  const chunks = parseKnowledge(raw);
  assert.equal(chunks.length, 3);
  assert.deepEqual(
    chunks.map((chunk) => chunk.source),
    ['docs/install.md - Install', 'docs/backup.md - Backups', 'docs/proxmox.md - Proxmox'],
  );
  assert.match(chunks[0].text, /docker compose/);
});

test('createSearch ranks the matching document first', () => {
  const search = createSearch(parseKnowledge(raw));
  const results = search('where are backups stored');
  assert.ok(results.length > 0);
  assert.match(results[0].source, /backup/);
});

test('createSearch returns nothing for unrelated questions', () => {
  const search = createSearch(parseKnowledge(raw));
  assert.deepEqual(search('quantum chromodynamics lattice'), []);
});

test('extractSnippet returns short text unchanged', () => {
  assert.equal(extractSnippet('short text', 'text'), 'short text');
});

test('extractSnippet centres the window on the first match', () => {
  const text = `${'a'.repeat(500)}needle${'b'.repeat(500)}`;
  const snippet = extractSnippet(text, 'needle', 120);
  assert.ok(snippet.includes('needle'));
  assert.ok(snippet.length <= 122);
  assert.ok(snippet.startsWith('…'));
  assert.ok(snippet.endsWith('…'));
});

test('extractSnippet falls back to the start without a match', () => {
  const text = `${'a'.repeat(500)}`;
  const snippet = extractSnippet(text, 'missing', 80);
  assert.equal(snippet, `${'a'.repeat(80)}…`);
});
