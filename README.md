# Chat Animations

Animated AI chat website — bring your own Anthropic API key.

## Features

- Real-time AI chat powered by Anthropic (Claude 3 Haiku / Sonnet / Opus)
- Beautiful animated message bubbles (pop-in, typing indicator, sparkles, hearts)
- Fully mobile-responsive dark-theme UI
- Your API key stays in your browser session — never stored on the server
- Thin Node.js/Express proxy to Anthropic's API

## Quick start

```bash
# Install dependencies
npm install

# Start the server
npm start

# Open http://localhost:3000
```

Enter your Anthropic API key at `http://localhost:3000` to start chatting. Get a key at [console.anthropic.com](https://console.anthropic.com/).

## Deploy

Deploy the `server.js` app to any Node.js host (Render, Railway, Fly, etc.). The frontend proxies `/api/chat` to your backend, which forwards requests to Anthropic using the key you type in.

## Project structure

```
server.js       # Express server + Anthropic proxy
public/index.html  # Animated AI chat frontend
package.json    # Dependencies
```

Built by Raedmhamed.
