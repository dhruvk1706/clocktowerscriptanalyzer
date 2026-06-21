# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Directory

```
C:\Users\dkdel\Desktop\playground\botc project
```

## Commands

```bash
# Full dev (frontend + backend together)
npm run dev

# Frontend only (Vite on port 5173)
npm run dev:client

# Backend only (Express on port 3001)
npm run dev:server

# Production build
npm run build
```

No test suite is configured.

## Environment

Create `.env.local` in the project root with:
```
GEMINI_API_KEY=your_key_here
```

The backend reads this via `dotenv` on startup. For Vercel deployment, set `GEMINI_API_KEY` as an environment variable in the Vercel dashboard.

## Architecture

This is a React + Vite SPA with a thin Express backend, built for the Blood on the Clocktower board game's "Trouble Brewing" edition.

**Frontend** (`src/`):
- `App.jsx` — root component; owns `script` state (the user's selected roles) and `analysis`/`analysisError` state. Passes handlers down to `CataloguePanel`, `ScriptPanel`, and `BottomBar`.
- `hooks/useRoles.js` — fetches the full Trouble Brewing role list from the bra1n/townsquare GitHub CDN at runtime, filters to `edition === 'tb'` and valid teams.
- `utils/constants.js` — `TEAM_CONFIG` map (townsfolk/outsider/minion/demon) with display labels, colors, and CSS class names. `getTokenUrl(id)` builds character icon URLs from the same CDN.
- `utils/exportPDF.js` — jsPDF-based PDF export of the current script.

**Backend** (two environments):
- **Local dev**: `server/index.js` — Express app on port 3001, exposes `POST /api/analyse`.
- **Production (Vercel)**: `api/analyse.js` — Vercel serverless function at the same route path. Both delegate to `server/analyseScript.js`.
- `server/analyseScript.js` — calls Gemini 2.5 Flash via `@google/generative-ai` with a BotC balance-analysis system prompt. Caps input at 40 characters.

**Styling**: Tailwind CSS + CSS custom properties (`--color-*` variables defined in `src/index.css`). Character images are fetched live from the bra1n/townsquare CDN — no local assets.

**Deployment**: `vercel.json` configures Vite as the framework with SPA rewrites. The `api/` directory is auto-detected by Vercel as serverless functions.
