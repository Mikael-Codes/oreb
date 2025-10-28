import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables FIRST, before any other imports
dotenv.config();

import { writeDenseRow, recallContext, getHistory } from './memory/memory';
import { generateResponse } from './utils/ai';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173'
}));
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Send message to Oreb
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message required' });
    }
    
    // Retrieve relevant context
    const context = await recallContext(message);
    
    // Generate response
    const { two_words, full_answer } = await generateResponse(message, context);
    
    // Store in memory
    await writeDenseRow(message, full_answer, two_words);
    
    res.json({
      two_words,
      context_used: context.length > 0,
      timestamp: Date.now()
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to generate response' });
  }
});

// Get conversation history
app.get('/api/history', (req, res) => {
  try {
    const limit = parseInt(req.query.limit as string) || 50;
    const history = getHistory(limit);
    
    res.json({ history });
  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// Clear history (optional)
app.delete('/api/history', (req, res) => {
  try {
    const db = require('./db').default;
    db.exec('DELETE FROM oreb_memory');
    res.json({ success: true });
  } catch (error) {
    console.error('Clear error:', error);
    res.status(500).json({ error: 'Failed to clear history' });
  }
});

app.listen(PORT, () => {
  console.log(`🦜 Oreb backend listening on port ${PORT}`);
});

