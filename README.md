# NAC COFFE-Chatbox

**Team: Debug & GPT**

Project 2 — Introduction to Information Technology, HCMUS.

## Overview

An AI-assisted coffee shop website with a bilingual (Vietnamese and English) chatbot. The project uses Qwen3.5:4B, developed by the Qwen team at Alibaba Cloud, via the Ollama HTTP interface. Shop information and system prompts guide chatbot responses.

## Architecture

Browser → Node.js server (`/api/chat`) → Ollama HTTP API → AI model → streamed response to browser.

Cloudflare Tunnel can provide remote access to the locally hosted website. The host and required AI services must remain active. GitHub stores the source code; it does not run the AI backend.

## Source files

- `index.html` — coffee shop website
- `chatbot.html` — chatbot interface
- `shop-data.js` — shared shop information
- `server.js` — Node.js HTTP server and AI integration
- `start-windows.bat` — Windows launcher
- `HUONG-DAN-CHATBOT.md` — original Vietnamese setup guide

## Local setup (source defaults)

1. Install Node.js 18 or newer and Ollama.
2. Start Ollama and obtain the model: `ollama pull qwen3.5:4b`.
3. From the source directory, run `node server.js`.
4. Open `http://localhost:3000` or `http://localhost:3000/chatbot.html`.

The source defaults to `http://127.0.0.1:11434` for Ollama; `PORT`, `OLLAMA_URL`, and `OLLAMA_MODEL` are configurable environment variables. For optional Cloudflare Tunnel setup, see the original guide. The exact production/cloud settings and live demo URL have not been confirmed. Do not expose the Ollama API directly to the Internet.

## Notes

The team reports having tested the final application. This repository preparation does not include a new runtime test. Do not commit credentials or customer records. The supplied source archive does not include a verified permanent public demo URL.
