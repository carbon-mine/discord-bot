import assert from 'node:assert/strict';
import test from 'node:test';

import { askLine, cleanMention, replyChain } from '../src/reply-context.js';

const BOT_ID = '900';
const CHANNEL = '30';
const GUILD = '1';

function message(id, extra = {}) {
  return { id, channel_id: CHANNEL, guild_id: GUILD, author: { id: '42' }, content: id, ...extra };
}

test('cleanMention removes the bot mention and trims', () => {
  assert.equal(cleanMention('<@900> how do I install', BOT_ID), 'how do I install');
  assert.equal(cleanMention('<@!900>  backups?  ', BOT_ID), 'backups?');
  assert.equal(cleanMention(undefined, BOT_ID), '');
});

test('cleanMention leaves other mentions alone', () => {
  assert.equal(cleanMention('<@901> hello', BOT_ID), '<@901> hello');
});

test('askLine keeps the question and the asker in the reply', () => {
  assert.equal(
    askLine('athNdev', 'how do I install on proxmox'),
    '**athNdev asked:** how do I install on proxmox',
  );
});

test('askLine falls back when the asker is unknown', () => {
  assert.equal(askLine('', 'what is carbon panel'), '**Asked:** what is carbon panel');
  assert.equal(askLine(undefined, 'what is carbon panel'), '**Asked:** what is carbon panel');
});

test('askLine is empty without a question', () => {
  assert.equal(askLine('athNdev', ''), '');
  assert.equal(askLine('athNdev', '   '), '');
});

test('askLine collapses whitespace in names and caps the question', () => {
  assert.equal(askLine('  a\n b  ', 'q'), '**a b asked:** q');
  const long = 'x'.repeat(2000);
  assert.ok(askLine('n', long).length <= '**n asked:** '.length + 1500);
});

test('replyChain follows references through the provided fetch', async () => {
  const fetched = [];
  const fetchMessage = async (id) => {
    fetched.push(id);
    return message(id, id === '2' ? { message_reference: { message_id: '1' } } : {});
  };

  const chain = await replyChain(message('3', { message_reference: { message_id: '2' } }), fetchMessage);
  assert.deepEqual(chain.map((item) => item.id), ['2', '1']);
  assert.deepEqual(fetched, ['2', '1']);
});

test('replyChain stops at a reference in another channel', async () => {
  const fetchMessage = async () => message('2', { channel_id: '99' });
  const chain = await replyChain(message('3', { message_reference: { message_id: '2' } }), fetchMessage);
  assert.deepEqual(chain, []);
});

test('replyChain stops on a cycle', async () => {
  const fetchMessage = async (id) => message(id, { message_reference: { message_id: '3' } });
  const chain = await replyChain(message('3', { message_reference: { message_id: '2' } }), fetchMessage);
  assert.deepEqual(chain.map((item) => item.id), ['2']);
});

test('replyChain is bounded', async () => {
  const fetchMessage = async (id) => {
    const next = Number(id) - 1;
    return message(id, next > 0 ? { message_reference: { message_id: String(next) } } : {});
  };

  const chain = await replyChain(message('50', { message_reference: { message_id: '49' } }), fetchMessage);
  assert.equal(chain.length, 5);
});

test('replyChain ignores non-default reference types', async () => {
  const fetchMessage = async () => {
    throw new Error('should not fetch');
  };
  const chain = await replyChain(
    message('3', { message_reference: { message_id: '2', type: 1 } }),
    fetchMessage,
  );
  assert.deepEqual(chain, []);
});

test('replyChain uses the inline referenced message before fetching', async () => {
  let calls = 0;
  const fetchMessage = async () => {
    calls += 1;
    return null;
  };

  const chain = await replyChain(
    message('3', {
      message_reference: { message_id: '2' },
      referenced_message: message('2'),
    }),
    fetchMessage,
  );
  assert.deepEqual(chain.map((item) => item.id), ['2']);
  assert.equal(calls, 0);
});
