<div align="center">

# DANIELOZA AI Hub

**A premium SaaS-style model intelligence dashboard for AI model evaluation workflows.**

Compare AI models by benchmark score, parameter size, latency, ranking position, and deployment-oriented signals through a polished product interface.

![React](https://img.shields.io/badge/React-19-20232a?style=for-the-badge&logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite&logoColor=white)
![Portfolio](https://img.shields.io/badge/Portfolio-SaaS%20UI-111111?style=for-the-badge)

</div>

![DANIELOZA AI Hub dashboard preview](docs/preview.png)

## Overview

`DANIELOZA AI Hub` is a polished portfolio prototype of a model leaderboard and evaluation platform. The product concept is aimed at AI teams that need a clearer way to compare models within similar parameter ranges instead of relying on a single generic leaderboard.

The interface is intentionally SaaS-like: navigation shell, search, model leaderboard, benchmark context, score visualization, model-size filters, usage surfaces, and organization-oriented product chrome.

## Product Surface

- Size-aware model leaderboard
- Parameter range filters: `All`, `< 3B`, `3B-7B`, `7B-13B`, `13B-34B`, `34B+`
- Benchmark score bars and score deltas
- Latency labels with fast/medium/slow states
- Top 3 model badges
- At-a-glance model and benchmark metrics
- Score vs. model size chart
- Benchmark detail panel
- SaaS sidebar, top navigation, API key, usage, settings, and plan surfaces
- Responsive layout with mobile-safe dashboard behavior

## Engineering Notes

This is a frontend-focused prototype, but it is structured as a real React application rather than a static screenshot.

- Componentized React + TypeScript implementation
- Local state for leaderboard filtering
- Reusable icon and table primitives
- CSS design system with dashboard tokens, panels, badges, chips, and table states
- SVG-based provider-style model logos
- Responsive shell for desktop and mobile viewports

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | CSS |
| Validation | TypeScript build |

## Run Locally

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Portfolio Positioning

This project demonstrates product UI quality and model-evaluation UX thinking. It is not presented as a live commercial SaaS or production leaderboard service.

The goal is to show how an AI model evaluation surface could be designed for practical decision-making: comparing models by size, score, latency, and leaderboard position in a clean operator-facing workflow.

## Possible Next Steps

- Connect a FastAPI backend for model metadata and leaderboard results
- Import model data from Hugging Face datasets or a curated benchmark CSV
- Add model detail pages with license, context length, runtime, and hardware requirements
- Add side-by-side model comparison
- Add deployment-readiness scoring for local inference, RAG, and coding-agent use cases
- Add GitHub Pages deployment

## Author

Built by [Daniel Danek](https://github.com/danieloza) as part of a practical AI/backend and product engineering portfolio.
