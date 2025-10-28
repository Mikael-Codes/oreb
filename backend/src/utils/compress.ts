import nlp from 'compromise';

/**
 * Compress user intent to ≤120 chars
 */
export function compressIntent(userText: string): string {
  const doc = nlp(userText);
  
  // Extract key entities and phrases
  const entities = doc.people().out('array');
  const places = doc.places().out('array');
  const organizations = doc.organizations().out('array');
  const topics = doc.topics().out('array');
  
  // Get main verbs and subjects
  const subjects = doc.match('#Noun+').out('array'); // Fallback for subjects
  const verbs = doc.match('#Verb+').out('array'); // Fallback for verbs
  
  // Build compact representation
  const parts = [
    ...entities,
    ...places,
    ...organizations,
    ...topics,
    ...subjects,
    ...verbs
  ].filter(Boolean);
  
  let compact = parts.join(' ').substring(0, 120);
  
  // If still too long or empty, just use first sentence
  if (compact.length < 20) {
    const sentences = userText.split(/[.!?]/);
    compact = sentences[0]?.substring(0, 120) || userText.substring(0, 120);
  }
  
  return compact.trim();
}

/**
 * Compress answer to ≤160 chars
 */
export function compressAnswer(fullAnswer: string): string {
  // Take first sentence or first 160 chars
  const sentences = fullAnswer.split(/[.!?]/);
  const first = sentences[0] || fullAnswer;
  
  if (first.length > 160) {
    // Try to cut at word boundary
    return first.substring(0, 160).split(' ').slice(0, -1).join(' ') + '...';
  }
  
  return first.trim();
}

/**
 * Extract entities as comma-separated string
 */
export function extractEntities(text: string): string {
  const doc = nlp(text);
  const entities = [
    ...doc.people().out('array'),
    ...doc.places().out('array'),
    ...doc.organizations().out('array')
  ];
  
  // Add technical terms (lowercase words, capitalized acronyms)
  const terms = doc.match('#Noun+').out('array')
    .filter(t => t.length > 3 && /^[A-Z]/.test(t));
  
  return [...new Set([...entities, ...terms])]
    .slice(0, 10) // Limit to prevent bloat
    .join(',');
}

/**
 * Extract topic tags
 */
export function tagTopics(text: string): string {
  const topics: string[] = [];
  const lower = text.toLowerCase();
  
  // Simple keyword matching
  const keywordMap: Record<string, string> = {
    'code|program|function|class|api|database': 'coding',
    'database|sql|postgres|mysql': 'database',
    'deploy|server|host|cloud': 'devops',
    'design|ui|interface|layout': 'design',
    'debug|error|issue|problem': 'debugging',
    'learn|tutorial|example|how': 'learning',
    'test|testing|spec|unit': 'testing',
    'ai|ml|model|neural|llm': 'ai'
  };
  
  for (const [pattern, tag] of Object.entries(keywordMap)) {
    if (new RegExp(pattern).test(lower)) {
      topics.push(tag);
    }
  }
  
  return topics.join(',');
}

/**
 * Score importance 0-3 based on content
 */
export function scoreImportance(q_compact: string, a_compact: string): number {
  let score = 0;
  
  // Personal preferences/goals
  if (/prefer|favorite|like|want|need|goals/i.test(a_compact)) score += 1;
  
  // Technical decisions
  if (/should|recommend|best practice|important/i.test(a_compact)) score += 1;
  
  // Long-term context
  if (/always|never|remember|keep|future/i.test(a_compact)) score += 1;
  
  return Math.min(score, 3);
}

