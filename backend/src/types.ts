export interface DenseRow {
  two_words: string;
  q_compact: string;
  a_compact: string;
  entities: string;
  topics: string;
  importance: number;
  recency_decay: number;
  usage_count: number;
  q_hash: number;
  vec: number[];
  meta: Record<string, any>;
}

export interface MemoryRow {
  id: number;
  ts: number;
  two_words: string;
  q_compact: string;
  a_compact: string;
  entities?: string;
  topics?: string;
  importance: number;
  recency_decay: number;
  usage_count: number;
  q_hash: number;
  vec: string; // JSON string of array
  meta?: string; // JSON string
}

export interface ChatMessage {
  role: 'user' | 'oreb';
  content: string;
  timestamp: number;
}

export interface ChatResponse {
  two_words: string;
  context_used: boolean;
}

