import OpenAI from 'openai';

let openai: OpenAI;

function getOpenAI() {
  if (!openai) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }
  return openai;
}

/**
 * Generate embedding for text
 * Falls back to simple hash-based embedding if API key not available
 */
export async function embed(text: string): Promise<number[]> {
  try {
    const response = await getOpenAI().embeddings.create({
      model: 'text-embedding-3-small', // Smallest/cheapest embedding model
      input: text
    });
    
    return response.data[0].embedding;
  } catch (error) {
    console.warn('OpenAI embedding failed, using hash-based fallback:', error);
    return hashBasedEmbedding(text);
  }
}

/**
 * Simple hash-based embedding fallback (not as good but works offline)
 */
function hashBasedEmbedding(text: string): number[] {
  const vec: number[] = [];
  const words = text.toLowerCase().split(/\s+/);
  
  // 256 dimensions
  for (let i = 0; i < 256; i++) {
    let hash = 0;
    for (const word of words) {
      for (let j = 0; j < word.length; j++) {
        hash = ((hash << 5) - hash + word.charCodeAt(j) * (i + 1)) % 1000000;
      }
    }
    vec[i] = hash / 1000000 - 0.5; // Normalize to -0.5 to 0.5
  }
  
  return vec;
}

/**
 * Quantize embedding to reduce storage
 */
export function quantize(vec: number[]): number[] {
  // Simple int8 quantization: map -1 to 1 range into -128 to 127
  return vec.map(v => Math.max(-128, Math.min(127, Math.round(v * 127))));
}

/**
 * Dequantize embedding
 */
export function dequantize(vec: number[]): number[] {
  return vec.map(v => v / 127);
}

/**
 * Cosine similarity between two vectors
 */
export function cosineSimilarity(a: number[], b: number[]): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

