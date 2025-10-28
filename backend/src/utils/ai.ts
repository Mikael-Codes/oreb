import { MemoryRow } from '../types';
import {
  generateFullAnswerWithProvider,
  generateTwoWordsWithProvider,
  getProvider
} from './ai-providers';

/**
 * Generate full internal answer (hidden from user)
 */
export async function generateFullAnswer(
  userMessage: string,
  context: MemoryRow[]
): Promise<string> {
  const provider = getProvider();
  const contextAsMessages = context.map(c => ({
    q_compact: c.q_compact,
    a_compact: c.a_compact
  }));

  return generateFullAnswerWithProvider(userMessage, contextAsMessages, provider);
}

/**
 * Combined function to generate response with context
 */
export async function generateResponse(
  userMessage: string,
  context: MemoryRow[]
): Promise<{ two_words: string; full_answer: string }> {
  const provider = getProvider();
  
  // Step 1: Generate full internal answer
  const fullAnswer = await generateFullAnswer(userMessage, context);
  
  // Step 2: Transform to two words (ENFORCED)
  const twoWords = await generateTwoWordsWithProvider(fullAnswer, provider);
  
  return {
    two_words: twoWords,
    full_answer: fullAnswer
  };
}
