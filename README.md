# Oreb - The Two-Word AI Companion 🦜

Oreb is a unique AI assistant inspired by the character from the Book of the Long Sun. Like Oreb, this assistant can only speak in **two words** at a time, making every response deliberate and impactful.

## Features

- 🤖 **Two-word constraint**: Enforced at both the AI prompt level and code level
- 🧠 **Dense memory system**: Remembers context through compressed memory rows
- 🎨 **Pixel art sprites**: Animated Oreb character with beak animation
- 📱 **Compact UI**: 400px side-screen companion
- 💾 **Local-first**: SQLite for offline use, optional cloud sync
- 📚 **History access**: Review past conversations
- 🪶 **Animations**: Speaking and idle animations
- 🔄 **Multi-provider**: OpenAI, Claude, DeepSeek, and Grok support

## Project Structure

```
oreb/
├── backend/          # Node.js + Express API
├── frontend/         # React + TypeScript UI
└── docs/            # Additional documentation
```

## Quick Start

```bash
# Install all dependencies
npm run install:all

# Set up environment variables
cp backend/.env.example backend/.env
# Edit backend/.env with your API keys

# Run development servers
npm run dev
```

The app will be available at `http://localhost:5173`

## How It Works

Oreb uses a "dense memory row" system where each conversation turn stores:
- Compressed summaries (≤120-160 chars)
- Vector embeddings for semantic search
- Entities and topics for keyword matching
- Importance scoring and usage tracking

This allows Oreb to appear to remember everything while using minimal storage.

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Backend**: Node.js, Express, TypeScript
- **Database**: SQLite (local) + PostgreSQL (optional cloud)
- **AI**: OpenAI, Claude (Anthropic), DeepSeek, or Grok (xAI)
- **Embeddings**: OpenAI embeddings or local hash-based fallback

## AI Provider Setup

Oreb supports multiple AI providers. In `backend/.env`, set:

```bash
AI_PROVIDER=openai    # or: claude, deepseek, grok
```

Then add the corresponding API key:
- OpenAI: `OPENAI_API_KEY=sk-...`
- Claude: `ANTHROPIC_API_KEY=sk-ant-...`
- DeepSeek: `DEEPSEEK_API_KEY=sk-...`
- Grok: `GROK_API_KEY=xai-...`

## Documentation

- [Quick Start](./QUICKSTART.md) - Get running in 5 minutes
- [Architecture](./ARCHITECTURE.md) - Deep dive into design
- [Tutorial](./Tutorial.md) - YouTube tutorial script
- [Animation System](./ANIMATION.md) - Sprite animation details
- [Sprites Guide](./SPRITES.md) - Customizing sprite images
- [Deployment](./DEPLOY.md) - Production deployment options

## License

MIT - Open source and ready to copy!

