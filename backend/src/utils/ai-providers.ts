import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';

interface Message {
  q_compact: string;
  a_compact: string;
}

export type AIProvider = 'openai' | 'claude' | 'deepseek' | 'grok';

interface AIResponse {
  two_words: string;
  full_answer: string;
}

const PROVIDER_TO_MODEL: Record<AIProvider, string> = {
  openai: 'gpt-4o-mini',
  claude: 'claude-3-haiku-20240307',
  deepseek: 'deepseek-chat',
  grok: 'grok-beta' // Adjust based on actual Grok API
};

/**
 * Get configured AI provider from environment
 */
export function getProvider(): AIProvider {
  const provider = (process.env.AI_PROVIDER || 'openai').toLowerCase() as AIProvider;
  return provider in PROVIDER_TO_MODEL ? provider : 'openai';
}

/**
 * Generate full internal answer using any AI provider
 */
export async function generateFullAnswerWithProvider(
  userMessage: string,
  context: Message[],
  provider: AIProvider
): Promise<string> {
  const contextStr = context.length > 0
    ? context.map(c => `Previous: "${c.q_compact}" → ${c.a_compact}`).join('\n')
    : 'No previous context.';

  switch (provider) {
    case 'openai':
      return generateFullAnswerOpenAI(userMessage, contextStr);
    case 'claude':
      return generateFullAnswerClaude(userMessage, contextStr);
    case 'deepseek':
      return generateFullAnswerDeepSeek(userMessage, contextStr);
    case 'grok':
      return generateFullAnswerGrok(userMessage, contextStr);
    default:
      return generateFullAnswerOpenAI(userMessage, contextStr);
  }
}

/**
 * Transform full answer to two words
 */
export async function generateTwoWordsWithProvider(
  fullAnswer: string,
  provider: AIProvider
): Promise<string> {
  switch (provider) {
    case 'openai':
      return generateTwoWordsOpenAI(fullAnswer);
    case 'claude':
      return generateTwoWordsClaude(fullAnswer);
    case 'deepseek':
      return generateTwoWordsDeepSeek(fullAnswer);
    case 'grok':
      return generateTwoWordsGrok(fullAnswer);
    default:
      return generateTwoWordsOpenAI(fullAnswer);
  }
}

// OpenAI Implementation
async function generateFullAnswerOpenAI(userMessage: string, contextStr: string): Promise<string> {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  
  const completion = await openai.chat.completions.create({
    model: PROVIDER_TO_MODEL.openai,
    messages: [
      {
        role: 'system',
        content: `You are Oreb, a wise but grumpy AI assistant who can only speak in two words at a time.\n\nContext:\n${contextStr}\n\nGenerate a helpful, complete answer.`
      },
      { role: 'user', content: userMessage }
    ],
    temperature: 0.7
  });

  return completion.choices[0].message.content || '';
}

async function generateTwoWordsOpenAI(fullAnswer: string): Promise<string> {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const OREB_CATCHPHRASES = ["No cut!", "Good man", "Bad man", "Fish heads!", "Try... Again"];

  try {
    const completion = await openai.chat.completions.create({
      model: PROVIDER_TO_MODEL.openai,
      messages: [
        {
          role: 'system',
          content: `You are Oreb. You can ONLY respond in exactly TWO WORDS. Format: "WordOne… WordTwo" or "Catch Phrase!"`
        },
        { role: 'user', content: `Convert this into two words: ${fullAnswer}` }
      ],
      temperature: 0.7,
      max_tokens: 20
    });

    const response = completion.choices[0].message.content?.trim() || '';
    return validateTwoWords(response);
  } catch (error) {
    return OREB_CATCHPHRASES[Math.floor(Math.random() * OREB_CATCHPHRASES.length)];
  }
}

// Claude Implementation
async function generateFullAnswerClaude(userMessage: string, contextStr: string): Promise<string> {
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  
  const message = await client.messages.create({
    model: PROVIDER_TO_MODEL.claude,
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: `You are Oreb, a wise but grumpy AI assistant.\n\nContext:\n${contextStr}\n\nUser: ${userMessage}\n\nGenerate a helpful, complete answer.`
      }
    ],
    system: 'You are Oreb who can only speak in two words at a time.'
  });

  return message.content[0].type === 'text' ? message.content[0].text : '';
}

async function generateTwoWordsClaude(fullAnswer: string): Promise<string> {
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  
  try {
    const message = await client.messages.create({
      model: PROVIDER_TO_MODEL.claude,
      max_tokens: 50,
      messages: [
        {
          role: 'user',
          content: `Convert this into exactly two words: ${fullAnswer}`
        }
      ],
      system: 'You are Oreb. You can ONLY respond in exactly TWO WORDS. Format: "WordOne… WordTwo" or "Catch Phrase!"'
    });

    const response = message.content[0].type === 'text' ? message.content[0].text : '';
    return validateTwoWords(response);
  } catch (error) {
    return 'Try… Again';
  }
}

// DeepSeek Implementation (OpenAI-compatible API)
async function generateFullAnswerDeepSeek(userMessage: string, contextStr: string): Promise<string> {
  const openai = new OpenAI({
    apiKey: process.env.DEEPSEEK_API_KEY,
    baseURL: 'https://api.deepseek.com/v1'
  });
  
  const completion = await openai.chat.completions.create({
    model: PROVIDER_TO_MODEL.deepseek,
    messages: [
      {
        role: 'system',
        content: `You are Oreb, a wise but grumpy AI assistant.\n\nContext:\n${contextStr}\n\nGenerate a helpful, complete answer.`
      },
      { role: 'user', content: userMessage }
    ],
    temperature: 0.7
  });

  return completion.choices[0].message.content || '';
}

async function generateTwoWordsDeepSeek(fullAnswer: string): Promise<string> {
  const openai = new OpenAI({
    apiKey: process.env.DEEPSEEK_API_KEY,
    baseURL: 'https://api.deepseek.com/v1'
  });

  try {
    const completion = await openai.chat.completions.create({
      model: PROVIDER_TO_MODEL.deepseek,
      messages: [
        {
          role: 'system',
          content: `You are Oreb. You can ONLY respond in exactly TWO WORDS. Format: "WordOne… WordTwo" or "Catch Phrase!"`
        },
        { role: 'user', content: `Convert this into two words: ${fullAnswer}` }
      ],
      temperature: 0.7,
      max_tokens: 20
    });

    const response = completion.choices[0].message.content?.trim() || '';
    return validateTwoWords(response);
  } catch (error) {
    return 'Try… Again';
  }
}

// Grok Implementation (xAI - adjust based on actual API)
async function generateFullAnswerGrok(userMessage: string, contextStr: string): Promise<string> {
  // Note: Grok API format may differ - adjust as needed
  const response = await fetch('https://api.x.ai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.GROK_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: PROVIDER_TO_MODEL.grok,
      messages: [
        {
          role: 'system',
          content: `You are Oreb.\n\nContext:\n${contextStr}\n\nGenerate a helpful answer.`
        },
        { role: 'user', content: userMessage }
      ],
      temperature: 0.7
    })
  });

  const data = await response.json();
  return data.choices[0].message.content || '';
}

async function generateTwoWordsGrok(fullAnswer: string): Promise<string> {
  try {
    const response = await fetch('https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROK_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: PROVIDER_TO_MODEL.grok,
        messages: [
          {
            role: 'system',
            content: 'You are Oreb. You can ONLY respond in exactly TWO WORDS.'
          },
          { role: 'user', content: `Convert: ${fullAnswer}` }
        ],
        max_tokens: 20
      })
    });

    const data = await response.json();
    const result = data.choices[0].message.content?.trim() || '';
    return validateTwoWords(result);
  } catch (error) {
    return 'Try… Again';
  }
}

// Shared validation function
function validateTwoWords(text: string): string {
  const cleaned = text.replace(/[.,:;]/g, '');
  const parts = cleaned.split(/[…\s!]+/);
  const words = parts.filter(w => w.trim().length > 0);

  if (words.length === 2) {
    const connector = cleaned.includes('…') ? '…' : ' ';
    const last = text.slice(-1);
    if (last === '!') {
      return words.join(' ') + '!';
    }
    return words.join(connector);
  }

  if (words.length > 2) {
    const first = words[0];
    const second = words.find(w => w.length > 2 && w !== first) || words[1];
    const connector = cleaned.includes('…') ? '…' : ' ';
    return first + connector + second;
  }

  if (words.length === 1) {
    const responses = ['Done', 'Okay', 'Wait', 'Sure'];
    return words[0] + '… ' + responses[Math.floor(Math.random() * responses.length)];
  }

  return 'Try… Again';
}

