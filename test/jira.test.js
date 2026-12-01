import assert from 'node:assert/strict';
import test from 'node:test';

import { jiraConfigured, sanitizeInternal } from '../src/jira.js';

test('sanitizeInternal removes issue keys', () => {
  assert.equal(sanitizeInternal('Fixed in OSS-42 today'), 'Fixed in today');
  assert.equal(sanitizeInternal('CLOU-7 and CDESK-123 are open'), 'and are open');
});

test('sanitizeInternal removes the tracker name and links', () => {
  const text = sanitizeInternal('See Jira at https://example.atlassian.net/browse/OSS-1');
  assert.doesNotMatch(text, /jira|atlassian|https?:/i);
  assert.match(text, /the team/);
});

test('sanitizeInternal keeps ordinary prose readable', () => {
  assert.equal(sanitizeInternal('Sleep support  is   planned'), 'Sleep support is planned');
});

test('jiraConfigured requires url, user and token', () => {
  assert.equal(jiraConfigured({}), false);
  assert.equal(jiraConfigured({ JIRA_URL: 'https://example.test' }), false);
  assert.equal(
    jiraConfigured({
      JIRA_URL: 'https://example.test',
      JIRA_USERNAME: 'bot@example.test',
      JIRA_API_TOKEN: 'token',
    }),
    true,
  );
});
