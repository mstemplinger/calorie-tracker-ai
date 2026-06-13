# CaloAI — Calorie Tracker

A production-ready, AI-powered calorie tracker built with React + Vite + TypeScript + Tailwind CSS. Describe what you ate in plain English and Claude analyzes the macros instantly.

## Features

- **AI food analysis** — type any food description, get calories + macros in seconds
- **Daily summary** — progress bars and a CSS macro pie chart
- **7-day history** — bar chart of daily calories vs. your goal
- **Configurable goals** — set calorie target and macro % splits
- **Zero backend** — all data stored in `localStorage`

## Setup

### Prerequisites

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/)

### Install & run

```bash
cp .env.example .env
# edit .env and paste your Anthropic API key

npm install
npm run dev
```

Open http://localhost:5173.

### Environment variables

| Variable | Description |
|----------|-------------|
| `VITE_ANTHROPIC_API_KEY` | Your Anthropic API key (required) |

> **Note:** The API key is used client-side. For a production deployment, proxy the Claude API through your own backend to keep the key secret.

## Tech stack

- React 18 + Vite + TypeScript
- Tailwind CSS v4
- Anthropic Claude API (`claude-sonnet-4-6`)
- `localStorage` for persistence
