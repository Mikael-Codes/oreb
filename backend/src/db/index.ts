import Database from 'better-sqlite3';
import path from 'path';

const dbPath = process.env.DATABASE_PATH || './oreb.db';
const db = new Database(dbPath);

// Enable WAL mode for better concurrency
db.pragma('journal_mode = WAL');

// Create the memory table
db.exec(`
  CREATE TABLE IF NOT EXISTS oreb_memory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts INTEGER NOT NULL DEFAULT (unixepoch('now')),
    two_words TEXT NOT NULL,
    q_compact TEXT NOT NULL,
    a_compact TEXT NOT NULL,
    entities TEXT,
    topics TEXT,
    importance INTEGER DEFAULT 0,
    recency_decay REAL DEFAULT 1.0,
    usage_count INTEGER DEFAULT 0,
    q_hash INTEGER NOT NULL,
    vec TEXT NOT NULL,
    meta TEXT
  );

  CREATE INDEX IF NOT EXISTS idx_q_hash ON oreb_memory(q_hash);
  CREATE INDEX IF NOT EXISTS idx_ts ON oreb_memory(ts DESC);
`);

export default db;

