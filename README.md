# Chat Animations

Animated AI chat website — bring your own Anthropic API key.
Live at: https://raedmhamed.github.io/chat-animations/

## Features

- Real-time AI chat powered by Anthropic (Claude 3 Haiku / Sonnet / Opus)
- Fully static — runs on GitHub Pages, no server needed
- Your API key stays in your browser session — never stored anywhere
- Beautiful animated message bubbles (pop-in, typing indicator, sparkles, hearts)
- Fully mobile-responsive dark-theme UI
- Direct browser-to-Anthropic API calls

## How it works

1. Open https://raedmhamed.github.io/chat-animations/
2. Enter your Anthropic API key (gets one at [console.anthropic.com](https://console.anthropic.com/))
3. The key is kept only in your browser session and calls `api.anthropic.com` directly
4. Choose a model and start chatting

## Project structure

```
index.html   # Single-file static AI chat app (CSS + JS embedded)
.nojekyll    # GitHub Pages flag
.gitignore
README.md
```

## Deploy on GitHub Pages

Push to the `main` branch of `Raedmhamed/chat-animations`, enable GitHub Pages in repo settings (source: main branch / root folder), and the site goes live at `https://raedmhamed.github.io/chat-animations/`.

Built by Raedmhamed.
