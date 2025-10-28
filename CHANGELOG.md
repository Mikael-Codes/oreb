# Changelog

All notable changes to the Oreb project will be documented in this file.

## [1.0.0] - 2024

### Added
- 🎉 **Initial release** - The world's first two-word AI companion
- **Two-word constraint system** - Enforced at both AI prompt and code level
- **Dense memory system** - Compressed memory rows for context retrieval
- **Multi-provider support** - OpenAI, Claude (Anthropic), DeepSeek, and Grok
- **Pixel art sprites** - Pure CSS animated Oreb character
- **Compact UI** - 400px side-screen companion window
- **Conversation history** - View and review past conversations
- **Local-first database** - SQLite with optional cloud sync
- **Hybrid retrieval** - Vector + text + entity search
- **Speaking animations** - Wing flaps and beak animations
- **Idle animations** - Breathing and blinking

### Features
- **Memory compression**: ≤120-160 char summaries stored per turn
- **Embeddings**: 256D vectors for semantic search (with hash-based fallback)
- **Entity extraction**: Named entities and topic tagging
- **Importance scoring**: 0-3 scale for long-term context
- **Usage tracking**: Monitor retrieved memories
- **Environment-based provider switching**: Change AI with one env var

### Documentation
- [Quick Start Guide](./QUICKSTART.md)
- [Architecture Deep Dive](./ARCHITECTURE.md)
- [YouTube Tutorial Script](./Tutorial.md)
- [Deployment Guide](./DEPLOY.md)
- [Sprite Guide](./SPRITES.md)
- [Memory Structure](./memory_structure.md)

### Tech Stack
- Frontend: React + TypeScript + Vite
- Backend: Node.js + Express + TypeScript
- Database: SQLite (better-sqlite3)
- AI Providers: OpenAI, Anthropic, DeepSeek, xAI
- Embeddings: OpenAI text-embedding-3-small
- NLP: compromise.js

### Deployment
- Docker support with docker-compose
- Railway deployment ready
- Vercel serverless ready
- Nginx production config

### License
MIT - Open source and free to use!

