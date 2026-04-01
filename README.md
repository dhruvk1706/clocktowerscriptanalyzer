# 🩸 Blood on the Clocktower — Script Builder

A web app for building custom **Blood on the Clocktower** scripts using the **Trouble Brewing** character set, with AI-powered balance analysis and PDF export.

---

## ✨ Features

- 📖 **Full Trouble Brewing catalogue** — all characters fetched live from the official [townsquare](https://github.com/bra1n/townsquare) repo, filtered to `edition: "tb"`
- 🔍 **Search & filter** — search by name or ability, filter by type (Townsfolk / Outsiders / Minions / Demons)
- 📜 **Script builder** — click to add/remove characters; live count updates per type
- 🔮 **AI balance analysis** — powered by Gemini 1.5 Flash; gives specific, actionable feedback on your script's balance
- 📄 **PDF export** — exports your script as a formatted, dark-themed PDF via jsPDF
- 🚀 **Vercel-ready** — includes `vercel.json` for one-command deployment

---

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| AI | Gemini 1.5 Flash via `@google/generative-ai` |
| PDF | jsPDF |
| Data | [bra1n/townsquare roles.json](https://raw.githubusercontent.com/bra1n/townsquare/main/src/roles.json) |
| Deploy | Vercel |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & run

```bash
# Clone or open the project folder, then:
npm install

# Start the dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for production

```bash
npm run build
```

Output goes to `dist/`.

---

## 🔑 Gemini API Key (for Balance Analysis)

1. Go to [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Create a free API key
3. Paste it into the **API Key** field at the bottom of the app
4. Click **Analyse Balance**

> The key is never stored — it lives only in component state for the session.

---

## 📁 Project Structure

```
botc-script-builder/
├── index.html                  # HTML entry point
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json                 # Vercel deployment config
└── src/
    ├── main.jsx                # React root
    ├── App.jsx                 # Root component, shared state
    ├── index.css               # Global styles + Tailwind
    ├── hooks/
    │   └── useRoles.js         # Fetches & filters TB characters
    ├── utils/
    │   ├── constants.js        # Team config, colours, icon URLs
    │   └── exportPDF.js        # jsPDF export logic
    └── components/
        ├── CharacterCard.jsx   # Individual character tile
        ├── CataloguePanel.jsx  # Left panel: catalogue + search + tabs
        ├── ScriptPanel.jsx     # Right panel: script list + live counts
        ├── AnalysisPanel.jsx   # Gemini analysis result display
        └── BottomBar.jsx       # API key input + action buttons
```

---

## 🌐 Deploy to Vercel

```bash
# Install Vercel CLI (if you haven't)
npm i -g vercel

# Deploy from the project root
vercel
```

The included `vercel.json` sets the build command, output directory, and SPA rewrites automatically.

---

## 📖 Character Data

Characters are fetched at runtime from:

```
https://raw.githubusercontent.com/bra1n/townsquare/main/src/roles.json
```

Only characters matching **`"edition": "tb"`** (Trouble Brewing) and a core team (`townsfolk`, `outsider`, `minion`, `demon`) are shown. Travellers are excluded.

---

## 🧠 AI Balance Prompt

The Gemini model receives this system context:

> *You are a Blood on the Clocktower script design expert. Analyse the following custom script for game balance. Consider: ratio of Townsfolk to Outsiders, Minion count and ability types, Demon strength relative to script size, information vs disruption balance, and any character synergies or conflicts that could make the game unfun. Give specific, actionable feedback.*

---

## 📄 License

MIT — do whatever you like with it.
