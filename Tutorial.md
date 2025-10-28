# Oreb Tutorial - YouTube Script Structure
## Building a Two-Word AI Companion

**Target Duration:** 15-20 minutes  
**Style:** Technical tutorial with code walkthrough

---

## Segment 1: Hook & Introduction (0:00 - 2:00)

### Talking Points:
- **Hook:** "What if your AI assistant could only speak in two words? Meet Oreb."
- Show Oreb in action (demo with 2-3 quick questions)
- **The problem:** Most AI bots are verbose. Oreb is intentionally minimal.
- **What we'll build:** A full-stack AI companion with memory, pixel art animations, and a two-word constraint enforced at two levels

### Visual:
- Quick demo of Oreb chatting
- Show the compact 400px side window
- Animated sprite flapping wings

---

## Segment 2: The Two-Word Constraint Architecture (2:00 - 5:00)

### Talking Points:
- **Key insight:** The constraint is enforced TWICE - at the AI prompt level AND in post-processing
- This is why Oreb can't cheat
- Show the code structure in `backend/src/utils/ai-providers.ts`

### Code to Walk Through:
```typescript
// Two-step process:
1. Generate full answer (hidden from user)
2. Transform to exactly two words
```

### Key Files:
- `backend/src/utils/ai-providers.ts` - Multi-provider abstraction
- `backend/src/utils/ai.ts` - Main response pipeline

### Visual:
- Whiteboard/commentary showing the two-level enforcement
- Highlight the `validateTwoWords` function

---

## Segment 3: The Dense Memory System (5:00 - 9:00)

### Talking Points:
- **The magic:** How Oreb remembers everything with minimal storage
- Each conversation turn = ONE dense row (~0.5-2KB)
- Not storing full conversation, but compressed essence

### What Gets Stored (Show the Schema):
```sql
CREATE TABLE oreb_memory (
  id, timestamp,
  two_words,           -- What Oreb said
  q_compact,           -- User intent (≤120 chars)
  a_compact,           -- Full answer (≤160 chars, never shown!)
  entities, topics,    -- Keywords
  importance,          -- 0-3 score
  vec,                 -- 256D embedding
  ...
)
```

### The Hybrid Retrieval System:
- 55% vector similarity (semantic search)
- 20% entity overlap (keyword matching)
- 15% BM25 text search
- 10% importance + recency boost

### Code Walkthrough:
- `backend/src/memory/memory.ts` - writeDenseRow function
- `backend/src/utils/compress.ts` - How we compress user intent

### Visual:
- Show memory row visualization
- Demonstrate retrieval scoring with example queries
- Side-by-side: full conversation vs. dense rows

---

## Segment 4: Multi-Provider Support (9:00 - 11:00)

### Talking Points:
- Supports OpenAI, Claude, DeepSeek, Grok
- Why this matters: Different providers, different costs, different speeds
- Simple environment variable switch: `AI_PROVIDER=claude`

### Code to Show:
```typescript
// backend/src/utils/ai-providers.ts
export type AIProvider = 'openai' | 'claude' | 'deepseek' | 'grok';

export function generateFullAnswerWithProvider(
  userMessage: string,
  context: Message[],
  provider: AIProvider
): Promise<string>
```

### Key Point:
- Each provider has its own implementation
- But the interface is the same
- Easy to add new providers

### Visual:
- Show switching providers in `.env`
- Side-by-side comparison of responses from different providers
- Cost comparison chart

---

## Segment 5: Frontend & Animations (11:00 - 14:00)

### Talking Points:
- **Pure CSS pixel art** - no sprite images!
- Two animation states: idle and speaking
- The wing flap between words creates meaning through timing

### Code Walkthrough:
- `frontend/src/components/OrebSprite.tsx` - The sprite structure
- `frontend/src/components/OrebSprite.css` - Animations

### Key CSS Techniques:
- CSS shapes for body, head, beak
- Keyframe animations for wing flaps
- `transform-origin` for realistic movement
- Staggered word animation

### Visual:
- Split screen showing sprite + CSS
- Slow motion of wing flap animation
- Before/after: static vs. animated

---

## Segment 6: Deployment & Local Setup (14:00 - 17:00)

### Talking Points:
- **Local-first:** SQLite works offline
- Quick start: 3 commands to get running
- Production options: Railway, Vercel, Docker

### Command Walkthrough:
```bash
# 1. Install
npm run install:all

# 2. Configure
cp backend/env.example backend/.env
# Add your API key

# 3. Run
npm run dev
```

### Free Alternatives:
- DeepSeek is very affordable
- Grok has a free tier
- Or use the hash-based fallback for prototyping

### Visual:
- Terminal commands on screen
- Show running app with live chat
- Deploy button clicks on Vercel/Railway

---

## Segment 7: Key Takeaways & Closing (17:00 - 20:00)

### Takeaways:
1. **Constraints create personality** - Two words isn't a limitation, it's a feature
2. **Memory doesn't need to be storage-heavy** - Dense compression works
3. **Multi-level enforcement** - Don't trust the AI, validate in code
4. **Pure CSS animation** - No image files needed for pixel art
5. **Open source and replicable** - Anyone can fork and build

### Project Structure Recap:
```
oreb/
├── backend/          # Node.js + Express
│   ├── src/utils/ai-providers.ts  # Multi-provider abstraction
│   ├── src/memory/   # Dense memory system
│   └── src/db/       # SQLite schema
└── frontend/         # React + TypeScript
    └── src/components/  # Oreb sprite + UI
```

### Final Demo:
- Live conversation with Oreb
- Show it remembering previous topics
- Point out the animations
- Click through history

### CTA:
- Link to GitHub repository
- Try it yourself!
- Contribute: We'd love petitioner ideas for providers
- Star if you found this interesting

---

## Production Notes

### Suggested B-roll Footage:
- Terminal typing
- Code editor with syntax highlighting
- Oreb sprite animation close-ups
- Database visualizations
- Split-screen comparisons

### On-Screen Graphics:
- "Dense Memory System" diagram
- "Two-Word Constraint Enforcement" flowchart
- Code snippets with clear highlighting
- Architecture diagram

### Time Savers:
- Pre-record some animations
- Have code snippets pre-loaded in editor
- Prepare example conversations
- Set up deployment beforehand

### Engagement Hooks:
- Start with surprising demo
- Ask: "Can an AI be helpful with only two words?"
- Pause after key concepts for reflection
- Include "try this yourself" challenges

---

## Additional Resources to Mention

- [Architecture.md](./ARCHITECTURE.md) - Deep dive into design decisions
- [Memory Structure](./memory_structure.md) - Theory behind dense rows
- [Quick Start Guide](./QUICKSTART.md) - Get running in 5 minutes
- Open source on GitHub - Fork and modify

---

**Closing thought:** "Constraints aren't limitations - they're creative fuel. Oreb proves that less can be more when you design with intent."

