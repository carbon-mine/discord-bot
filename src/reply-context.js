const MAX_REPLY_DEPTH = 5;

// Reply chains are context, not instructions. Only follow references within the
// current guild and channel, and bound both the number and size of messages.
export async function replyChain(message, fetchMessage, first) {
  const channelId = message.channel_id;
  const guildId = message.guild_id;
  const seen = new Set([message.id]);
  const chain = [];
  let current = message;

  for (let depth = 0; depth < MAX_REPLY_DEPTH; depth += 1) {
    const reference = current.message_reference;
    if (
      !reference?.message_id ||
      (reference.type != null && reference.type !== 0) ||
      (reference.channel_id && reference.channel_id !== channelId) ||
      (reference.guild_id && reference.guild_id !== guildId) ||
      seen.has(reference.message_id)
    ) break;
    seen.add(reference.message_id);

    let parent;
    if (depth === 0 && first !== undefined) {
      parent = first;
    } else if (current.referenced_message !== undefined) {
      parent = current.referenced_message;
    } else {
      parent = await fetchMessage(reference.message_id);
    }
    if (
      !parent ||
      parent.id !== reference.message_id ||
      (parent.channel_id && parent.channel_id !== channelId) ||
      (parent.guild_id && parent.guild_id !== guildId)
    ) break;

    chain.push(parent);
    current = parent;
  }
  return chain;
}

export function cleanMention(content, botId) {
  return String(content ?? '')
    .replace(new RegExp(`<@!?${botId}>`, 'g'), '')
    .trim()
    .slice(0, 2000);
}

// Slash-command invocations only show "user used /ask" to the channel, so the
// reply carries the question to keep it visible and quotable in history.
export function askLine(user, question) {
  const name = String(user ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
  const text = String(question ?? '').trim().slice(0, 1500);
  if (!text) return '';
  const prefix = name ? `**${name} asked:**` : '**Asked:**';
  return `${prefix} ${text}`;
}
