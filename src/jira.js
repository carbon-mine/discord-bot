const STATUS_KEYWORDS =
  /\b(status|progress|planned|planning|roadmap|priority|priorities|known|bug|issue|fix|fixed|resolved|release|shipping|working on|in progress|backlog|blocked|support|problem|broken|crash|error)\b/i;

const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by', 'can', 'do', 'does', 'for', 'from',
  'has', 'have', 'how', 'i', 'if', 'in', 'into', 'is', 'it', 'its', 'me', 'my', 'no', 'not',
  'of', 'on', 'or', 'our', 'so', 'that', 'the', 'their', 'them', 'then', 'there', 'these',
  'they', 'this', 'to', 'was', 'we', 'were', 'what', 'when', 'where', 'which', 'who', 'why',
  'will', 'with', 'you', 'your',
  'current', 'status', 'work', 'working', 'team', 'project', 'carbon', 'panel', 'mine',
  'roadmap', 'planned', 'planning', 'known', 'issue', 'issues', 'bug', 'bugs', 'problem',
  'problems', 'support', 'release', 'releases',
]);

export function jiraConfigured(env) {
  return Boolean(env.JIRA_URL && env.JIRA_USERNAME && env.JIRA_API_TOKEN);
}

function authHeader(env) {
  return `Basic ${btoa(`${env.JIRA_USERNAME}:${env.JIRA_API_TOKEN}`)}`;
}

function projectJql(env) {
  const projects = (env.JIRA_PROJECTS || 'OSS,CLOU,CDESK')
    .split(',')
    .map((project) => project.trim())
    .filter(Boolean);
  return `project in (${projects.map((project) => `"${project}"`).join(', ')})`;
}

export function sanitizeInternal(text) {
  return String(text ?? '')
    .replace(/\b[A-Z][A-Z0-9]{1,9}-\d+\b/g, '')
    .replace(/\b(Jira|Atlassian)\b/gi, 'the team')
    .replace(/\bissue tracker\b/gi, 'the team')
    .replace(/\bticket\b/gi, 'item')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function cleanText(value) {
  return sanitizeInternal(String(value ?? ''))
    .replace(/^(\[[^\]]+\]\s*)+/, '')
    .trim();
}

function keywords(question) {
  return [...new Set(question.toLowerCase().match(/[a-z0-9][a-z0-9-]{2,}/g) ?? [])]
    .filter((term) => !STOPWORDS.has(term))
    .slice(0, 6);
}

const SYNONYMS = {
  qualification: ['qualify', 'qualified', 'qualifying'],
  deployment: ['deploy', 'deployed', 'deploying'],
  testing: ['test', 'tested'],
  documentation: ['document', 'docs'],
  configuration: ['config', 'configure'],
  installation: ['install', 'installed'],
  migration: ['migrate', 'migrated'],
  authentication: ['auth', 'authenticate'],
  authorization: ['auth', 'authorize'],
  performance: ['perf'],
  reliability: ['reliable'],
};

function termGroup(term) {
  const variants = [term, ...(SYNONYMS[term] ?? [])];
  return `(${variants.map((variant) => `text ~ "${variant}"`).join(' OR ')})`;
}

function bases(env) {
  const values = [];
  if (env.JIRA_CLOUD_ID) values.push(`https://api.atlassian.com/ex/jira/${env.JIRA_CLOUD_ID}`);
  if (env.JIRA_URL) values.push(env.JIRA_URL.replace(/\/$/, ''));
  return values;
}

async function searchOnce(env, base, path, jql, maxResults) {
  const url = new URL(`${base}${path}`);
  url.searchParams.set('jql', jql);
  url.searchParams.set('maxResults', String(maxResults));
  url.searchParams.set('fields', 'summary,status,issuetype,priority,updated');

  const response = await fetch(url, {
    headers: {
      Authorization: authHeader(env),
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    const detail = await response.text();
    return { ok: false, status: response.status, detail: detail.slice(0, 200) };
  }

  const data = await response.json();
  return { ok: true, issues: data.issues ?? [] };
}

export async function jiraSearch(env, jql, maxResults = 8) {
  for (const base of bases(env)) {
    for (const path of ['/rest/api/3/search/jql', '/rest/api/3/search']) {
      try {
        const result = await searchOnce(env, base, path, jql, maxResults);
        if (result.ok) {
          return result.issues.map((issue) => ({
            summary: cleanText(issue.fields?.summary),
            status: cleanText(issue.fields?.status?.name),
            type: cleanText(issue.fields?.issuetype?.name),
            priority: cleanText(issue.fields?.priority?.name),
            updated: issue.fields?.updated ?? null,
          })).filter((issue) => issue.summary);
        }
        if (result.status !== 401 && result.status !== 403 && result.status !== 404) {
          console.warn(`Jira search failed ${result.status}: ${result.detail}`);
          return [];
        }
      } catch (error) {
        console.warn(`Jira search error: ${String(error)}`);
      }
    }
  }
  return [];
}

export async function jiraContext(env, question) {
  if (!jiraConfigured(env) || !STATUS_KEYWORDS.test(question)) return null;

  const terms = keywords(question);
  if (!terms.length) return null;

  const termGroups = terms
    .slice(0, 4)
    .map((term) => termGroup(term.replace(/["\\]/g, '')));
  const summaryGroups = terms
    .slice(0, 4)
    .map((term) => `summary ~ "${term.replace(/["\\]/g, '')}"`);
  const includeDone = /\b(fixed|resolved|done|released|completed)\b/i.test(question);
  const stateClause = includeDone ? '' : ' AND statusCategory != Done';

  // Prefer concise summary matches, then all-term text matches, then any term.
  let issues = await jiraSearch(
    env,
    `${projectJql(env)} AND (${summaryGroups.join(' OR ')})${stateClause} ORDER BY updated DESC`,
    6,
  );
  if (!issues.length) {
    issues = await jiraSearch(
      env,
      `${projectJql(env)} AND (${termGroups.join(' AND ')})${stateClause} ORDER BY updated DESC`,
      6,
    );
  }
  if (!issues.length) {
    issues = await jiraSearch(
      env,
      `${projectJql(env)} AND (${termGroups.join(' OR ')})${stateClause} ORDER BY updated DESC`,
      6,
    );
  }
  if (!issues.length) return null;

  const lines = issues.map((issue, index) => {
    const details = [issue.status, issue.type, issue.priority ? `priority ${issue.priority}` : null]
      .filter(Boolean)
      .join(', ');
    return `[${index + 1}] ${issue.summary}${details ? ` — ${details}` : ''}`;
  });

  return `CURRENT INTERNAL STATUS (top matches for this question; authoritative for status questions):\n${lines.join('\n')}\n\nNever name the source, tracker, system, or any item numbers. Refer to work by product area.`;
}

export async function jiraStatusSummary(env) {
  if (!jiraConfigured(env)) return null;
  const jql = `${projectJql(env)} AND statusCategory != Done ORDER BY priority DESC, updated DESC`;
  return jiraSearch(env, jql, 12);
}
