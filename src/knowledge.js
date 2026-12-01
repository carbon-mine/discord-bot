const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by', 'for', 'from', 'has', 'have',
  'how', 'i', 'if', 'in', 'into', 'is', 'it', 'its', 'me', 'my', 'no', 'not', 'of', 'on',
  'or', 'our', 'so', 'that', 'the', 'their', 'them', 'then', 'there', 'these', 'they',
  'this', 'to', 'was', 'we', 'were', 'what', 'when', 'where', 'which', 'who', 'why',
  'will', 'with', 'you', 'your',
]);

export function parseKnowledge(raw) {
  const parts = raw.split(/\n# Source: /).slice(1);
  return parts
    .map((part) => {
      const newline = part.indexOf('\n');
      const source = newline === -1 ? part.trim() : part.slice(0, newline).trim();
      const text = newline === -1 ? '' : part.slice(newline + 1).trim();
      return { source, text };
    })
    .filter((chunk) => chunk.text.length > 0);
}

function tokenize(text) {
  return (
    text
      .toLowerCase()
      .match(/[a-z0-9][a-z0-9_-]{1,}/g)
      ?.filter((term) => !STOPWORDS.has(term)) ?? []
  );
}

export function createSearch(chunks) {
  const docs = chunks.map((chunk, index) => {
    const tokens = tokenize(chunk.text);
    const tf = new Map();
    for (const term of tokens) tf.set(term, (tf.get(term) ?? 0) + 1);
    return { ...chunk, tf, length: tokens.length, order: index };
  });

  const df = new Map();
  for (const doc of docs) {
    for (const term of doc.tf.keys()) df.set(term, (df.get(term) ?? 0) + 1);
  }

  const avgLength = docs.reduce((sum, doc) => sum + doc.length, 0) / Math.max(docs.length, 1);
  const k1 = 1.5;
  const b = 0.75;

  return function search(query, limit = 5) {
    const terms = [...new Set(tokenize(query))];
    const scored = docs.map((doc) => {
      let score = 0;
      for (const term of terms) {
        const frequency = doc.tf.get(term) ?? 0;
        if (!frequency) continue;
        const documentsWithTerm = df.get(term) ?? 0;
        const idf = Math.log(1 + (docs.length - documentsWithTerm + 0.5) / (documentsWithTerm + 0.5));
        score += (idf * frequency * (k1 + 1)) / (frequency + k1 * (1 - b + b * (doc.length / avgLength)));
      }
      return { source: doc.source, text: doc.text, score, order: doc.order };
    });

    return scored
      .filter((result) => result.score > 0)
      .sort((left, right) => right.score - left.score)
      .slice(0, limit);
  };
}

export function extractSnippet(text, query, maxLength = 2200) {
  if (text.length <= maxLength) return text;

  const terms = [...new Set(tokenize(query))];
  const lower = text.toLowerCase();
  let firstMatch = -1;
  for (const term of terms) {
    const index = lower.indexOf(term);
    if (index !== -1 && (firstMatch === -1 || index < firstMatch)) firstMatch = index;
  }

  const start = Math.max(0, firstMatch === -1 ? 0 : firstMatch - Math.floor(maxLength / 3));
  const end = Math.min(text.length, start + maxLength);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < text.length ? '…' : '';
  return `${prefix}${text.slice(start, end)}${suffix}`;
}
