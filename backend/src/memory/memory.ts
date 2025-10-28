import db from '../db';
import { DenseRow, MemoryRow } from '../types';
import { murmur64 } from '../utils/hash';
import { compressIntent, compressAnswer, extractEntities, tagTopics, scoreImportance } from '../utils/compress';
import { embed, quantize, dequantize, cosineSimilarity } from '../utils/embeddings';
import { ChatMessage } from '../types';

/**
 * Store a conversation turn as a dense memory row
 */
export async function writeDenseRow(
  userText: string,
  fullAnswer: string,
  twoWords: string
): Promise<void> {
  const q_compact = compressIntent(userText);
  const a_compact = compressAnswer(fullAnswer);
  const entities = extractEntities(q_compact + ' ' + a_compact);
  const topics = tagTopics(q_compact + ' ' + a_compact);
  const importance = scoreImportance(q_compact, a_compact);
  const q_hash = murmur64(userText);
  
  // Generate embedding
  const vec = await embed(q_compact + ' ' + a_compact);
  const vec_q = quantize(vec);
  
  const meta = { temp: 0.4 };
  
  // Insert into database
  const stmt = db.prepare(`
    INSERT INTO oreb_memory (
      two_words, q_compact, a_compact, entities, topics,
      importance, recency_decay, usage_count, q_hash, vec, meta
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  stmt.run(
    twoWords,
    q_compact,
    a_compact,
    entities,
    topics,
    importance,
    1.0, // recency_decay
    0,   // usage_count
    q_hash,
    JSON.stringify(vec_q), // Store quantized vec as JSON string
    JSON.stringify(meta)
  );
}

/**
 * Retrieve relevant context memories
 */
export async function recallContext(
  query: string,
  limit: number = 5
): Promise<MemoryRow[]> {
  // Generate query embedding
  const q_compact = compressIntent(query);
  const queryVec = await embed(q_compact);
  const entities = extractEntities(query);
  
  // Get recent memories
  const allMemories = db.prepare(`
    SELECT * FROM oreb_memory 
    ORDER BY ts DESC 
    LIMIT 100
  `).all() as MemoryRow[];
  
  // Score each memory
  const scored = allMemories.map(mem => {
    const memVec = dequantize(JSON.parse(mem.vec));
    
    // Vector similarity
    const vecScore = (cosineSimilarity(queryVec, memVec) + 1) / 2; // Normalize to 0-1
    
    // Entity overlap (Jaccard)
    const memEntities = new Set((mem.entities || '').split(',').filter(Boolean));
    const queryEntities = new Set(entities.split(',').filter(Boolean));
    const intersection = new Set([...memEntities].filter(x => queryEntities.has(x)));
    const union = new Set([...memEntities, ...queryEntities]);
    const jaccard = union.size > 0 ? intersection.size / union.size : 0;
    
    // Importance and recency
    const importanceScore = mem.importance / 3;
    const recencyScore = Math.min(1, (Date.now() / 1000 - mem.ts) / (60 * 60 * 24 * 7)); // Last week = 1.0
    
    // Hybrid score
    const score = 0.55 * vecScore + 0.20 * jaccard + 0.10 * importanceScore + 0.15 * recencyScore;
    
    return { ...mem, score };
  });
  
  // Sort by score and return top results
  const top = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
  
  // Increment usage count for retrieved memories
  const updateStmt = db.prepare('UPDATE oreb_memory SET usage_count = usage_count + 1 WHERE id = ?');
  for (const mem of top) {
    updateStmt.run(mem.id);
  }
  
  return top;
}

/**
 * Get conversation history
 */
export function getHistory(limit: number = 50): Array<{ id: number; timestamp: number; user: string; oreb: string }> {
  const rows = db.prepare(`
    SELECT id, ts as timestamp, q_compact as user, two_words as oreb
    FROM oreb_memory
    ORDER BY ts DESC
    LIMIT ?
  `).all(limit) as Array<{ id: number; timestamp: number; user: string; oreb: string }>;
  
  return rows.reverse(); // Oldest first
}

