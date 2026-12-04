/*
 * Chat Animations — AI Chat Server
 * Node.js + Express
 *
 * Thin proxy that forwards chat messages to Anthropic's API
 * using an API key the user provides. No keys are stored permanently.
 */
const express = require('express');
const path = require('path');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;
const ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages';

app.use(cors({ origin: true }));
app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'chat-animations-ai' });
});

// AI chat endpoint — client sends { apiKey, messages, model, maxTokens }
app.post('/api/chat', async (req, res) => {
  try {
    const { apiKey, messages, model = 'claude-3-haiku-20240307', maxTokens = 1024 } = req.body;

    if (!apiKey) {
      return res.status(401).json({ error: 'API key required' });
    }
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages required' });
    }

    const systemMsg = messages.find(m => m.role === 'system');
    const userMessages = messages.filter(m => m.role !== 'system');

    const response = await fetch(ANTHROPIC_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model,
        max_tokens: maxTokens,
        system: systemMsg ? systemMsg.content : undefined,
        messages: userMessages
      })
    });

    const data = await response.json();

    if (!response.ok) {
      let message = 'AI request failed';
      if (response.status === 401) message = 'Invalid API key';
      else if (response.status === 429) message = 'Rate limited — try again later';
      else if (data && data.error && data.error.message) message = data.error.message;
      return res.status(response.status).json({ error: message });
    }

    const reply = (data.content || [])
      .filter(c => c.type === 'text')
      .map(c => c.text)
      .join('\n');

    res.json({ reply, model: data.model || model, usage: data.usage });
  } catch (err) {
    console.error('AI chat error:', err.message);
    res.status(500).json({ error: 'AI request failed', detail: err.message });
  }
});

// Serve the SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Chat Animations AI server running on http://localhost:${PORT}`);
});
