# Oreb Architecture

## Two-Word Constraint

**Enforced at two levels:**

1. **AI Prompt Level** (`backend/src/utils/ai.ts`):
   - System prompt explicitly instructs "only TWO WORDS"
   - Temperature and max_tokens set to encourage brevity

2. **Code Level** (`backend/src/utils/ai.ts::validateTwoWords`):
   - Post-processing validates response
   - Enforces exactly 2 words
   - Fallback to template if malformed

## Dense Memory System

Each conversation turn creates a "dense row" with:

- **q_compact**: User intent compressed to ≤120 chars
- **a_compact**: Full answer compressed to ≤160 chars (never shown to user)
- **vec**: 256D embedding for semantic search
- **entities/topics**: Extracted keywords for tag matching
- **importance**: 0-3 score for long-term context
- **usage_count**: How often retrieved

**Retrieval**: Hybrid scoring using 55% vector similarity + 20% entity overlap + 15% text search + 10% importance/recency

## Frontend

- **400px width**: Side-screen companion
- **Pixel art sprite**: Pure CSS (no images)
- **Animations**: 
  - Idle: breathing, blinking, subtle wing movement
  - Speaking: wing flaps, beak animation
  - Words appear with timing delay for effect

## Database

- **Local**: SQLite (better-sqlite3)
- **Cloud-ready**: Schema supports PostgreSQL with pgvector
- **WAL mode**: Better concurrency for reads

## Tech Stack Choices

**Why gpt-4o-mini?**
- Cheapest OpenAI model with good quality
- Fast enough for real-time use
- Still enforces constraints well

**Why compressive?**
- Simple NER and keyword extraction
- No heavy dependencies
- Good enough for topic tagging

**Why hash-based embedding fallback?**
- Works without API key
- Prototype-able offline
- Semantic quality lower but functional

