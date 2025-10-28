# Quick Start Guide

Welcome to **Oreb** - The two-word AI companion! 🦜

## What is Oreb?

Oreb can only speak in two words at a time, but he remembers everything you've discussed. Each response is deliberately brief but contextually aware.

## Get Started in 3 Steps

### 1. Install Dependencies

```bash
# From the project root
npm run install:all
```

### 2. Configure API Keys

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add your AI provider key:

**Option 1: OpenAI (default)**
```
AI_PROVIDER=openai
OPENAI_API_KEY=sk-your-key-here
```

**Option 2: Claude**
```
AI_PROVIDER=claude
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

**Option 3: DeepSeek (affordable)**
```
AI_PROVIDER=deepseek
DEEPSEEK_API_KEY=sk-your-key-here
```

**Option 4: Grok (xAI)**
```
AI_PROVIDER=grok
GROK_API_KEY=xai-your-key-here
```

**No API key?** The app has a hash-based fallback for prototyping!

### 3. Run Oreb

```bash
# From project root
npm run dev
```

This starts both frontend (http://localhost:5173) and backend (http://localhost:3000)

## First Conversation

Try asking Oreb questions like:

- "How do I deploy a Node app?"
- "What's the best way to learn TypeScript?"
- "Can you help me debug my code?"
- "Should I use React or Vue?"

Notice how Oreb remembers previous topics in his responses!

## Features

✅ **Two-word constraint**: Enforced at AI prompt and code level
✅ **Dense memory**: Remembers context through compressed embeddings
✅ **Pixel art**: Animated Oreb sprite (speaking and idle animations)
✅ **Compact UI**: 400px side screen companion
✅ **History**: View past conversations
✅ **Local-first**: SQLite database (works offline after first setup)

## Tips

- Oreb has catchphrases: "No cut!", "Good man", "Bad man", "Fish heads!"
- Click "History" to review past conversations
- The sprite animates when speaking (wing flaps!)
- Keep conversations going - Oreb remembers across sessions

## Troubleshooting

**"Failed to generate response"**
- Check OpenAI API key in `backend/.env`
- Network connection working?
- Try refresh

**Database errors**
- Delete `oreb.db` and restart
- Check file permissions

**Port already in use**
- Change PORT in backend/.env
- Update CORS_ORIGIN if changing ports

## Production Deploy

See [DEPLOY.md](./DEPLOY.md) for deployment options including:
- Railway (free tier)
- Vercel
- Docker
- Local with Ollama

## Learn More

- [Architecture](./ARCHITECTURE.md) - How the two-word constraint works
- [Memory Structure](./memory_structure.md) - Dense row system explained
- [Original Spec](./spec.md) - Project requirements

Enjoy chatting with Oreb! 🦜

