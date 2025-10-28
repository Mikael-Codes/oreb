# API Key Setup Guide

## Format in .env File

API keys in your `backend/.env` file should be formatted as plain text with **no quotes**, **no spaces**, and on a single line:

### Correct ✅
```bash
OPENAI_API_KEY=sk-proj-abc123xyz789
ANTHROPIC_API_KEY=sk-ant-abc123xyz789
DEEPSEEK_API_KEY=sk-abc123xyz789
GROK_API_KEY=xai-abc123xyz789
```

### Incorrect ❌
```bash
OPENAI_API_KEY="sk-proj-abc123xyz789"          # Don't use quotes
OPENAI_API_KEY = sk-proj-abc123xyz789         # No spaces around =
OPENAI_API_KEY=sk-proj-abc123
              xyz789                            # No line breaks
```

## Example .env File

```bash
# API Keys - ONE KEY PER LINE
OPENAI_API_KEY=sk-proj-abc123xyz789
ANTHROPIC_API_KEY=sk-ant-abc123xyz789
DEEPSEEK_API_KEY=sk-abc123xyz789
GROK_API_KEY=xai-abc123xyz789

# Configuration
AI_PROVIDER=openai
PORT=3000
DATABASE_PATH=./oreb.db
CORS_ORIGIN=http://localhost:5173
```

## Getting API Keys

### OpenAI
1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Copy the key (starts with `sk-`)

### Anthropic (Claude)
1. Go to https://console.anthropic.com/settings/keys
2. Click "Create Key"
3. Copy the key (starts with `sk-ant-`)

### DeepSeek
1. Go to https://platform.deepseek.com/api_keys
2. Click "Create API Key"
3. Copy the key (starts with `sk-`)

### Grok (xAI)
1. Go to https://console.x.ai/api_keys
2. Click "Create API Key"
3. Copy the key (starts with `xai-`)

## Setting Up

1. Copy the example file:
   ```bash
   cp backend/env.example backend/.env
   ```

2. Edit `backend/.env` and add your keys:
   ```bash
   nano backend/.env
   # or
   code backend/.env
   ```

3. Replace the placeholder values with your actual keys

4. Make sure `.env` is in `.gitignore` (it already is)

## Testing

After setting up, run:
```bash
npm run dev
```

If you see errors about authentication, check:
- No extra spaces or quotes around the key
- Key is on a single line
- You copied the complete key (they're long!)
- The provider matches your `AI_PROVIDER` setting

## Troubleshooting

**"Invalid API Key" error:**
- Remove any quotes or spaces
- Make sure you copied the entire key
- Check for line breaks in the key

**"Provider not found" error:**
- Make sure `AI_PROVIDER` matches one of: `openai`, `claude`, `deepseek`, `grok`
- The corresponding `*_API_KEY` must be set

**No API key?**
- The app will fall back to hash-based embeddings (lower quality but works)
- You can still test the UI and memory system

