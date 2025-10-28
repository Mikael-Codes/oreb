# Deployment Guide

## Quick Deploy with Railway (Free Tier)

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   railway login
   ```

2. **Deploy Backend**
   ```bash
   cd backend
   railway init
   railway link
   railway up
   ```

3. **Deploy Frontend**
   ```bash
   cd ../frontend
   railway init
   railway link
   railway up
   ```

4. **Set Environment Variables**
   - In Railway dashboard, add `OPENAI_API_KEY` to backend service

## Vercel Deployment

### Backend (Serverless)
```bash
cd backend
vercel
```

### Frontend
```bash
cd frontend
vercel
```

## Docker Deploy
```bash
docker-compose up -d
```

## Local Development
```bash
# Install dependencies
npm run install:all

# Copy environment file
cp backend/.env.example backend/.env

# Edit backend/.env with your OpenAI API key
# Then run:
npm run dev
```

## Free Alternatives to OpenAI

### Using Ollama (Local)
1. Install Ollama: https://ollama.ai
2. Run: `ollama pull llama2`
3. Modify backend to use Ollama API instead

### Using Hugging Face Inference API
- Free tier available
- Replace OpenAI calls with HF API
- See `backend/src/utils/ai.ts` for modification points

