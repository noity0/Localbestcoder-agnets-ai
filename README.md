# Local Best Coder — HMHS AI

An AI workspace built with React, Vite, Express and the Google Gemini API: chat, specialist agents, a large skills catalog, live code previews and file generation.

> **Note:** the app runs on your machine, but the AI models run on Google's cloud. An internet connection and a Gemini API key are required.

## Features

- Two chat models: **Coder** (`gemini-3.5-flash`) and **Gemini Daily** (`gemini-3.1-flash-lite`)
- 59 specialist agents and a catalog of 360 skill playbooks
- Streaming chat with live code previews
- File and full-project generation (Office documents, PDF, ZIP and more)
- File attachments (up to 10 files, 100 MB upload limit)
- Science lookups: AlphaFold DB, PubChem, Europe PMC
- Google sign-in and saved data through Firebase

### Current limitations

- The built-in **terminal is a demo**. It returns pre-written output and does not run commands on your computer.
- Video animation (`/api/animate-video`) is disabled.
- There are no automated tests.
- The API routes have no rate limiting, so do not expose the server publicly without adding protection.

## Requirements

- [Node.js](https://nodejs.org) 22.12 or newer
- Git
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

## Local setup

### 1. Clone and install

```bash
git clone https://github.com/noity0/Localbestcoder-agnets-ai.git
cd Localbestcoder-agnets-ai
npm install
```

### 2. Add your keys

Windows (PowerShell):

```powershell
Copy-Item .env.example .env
notepad .env
```

macOS, Linux or Termux:

```bash
cp .env.example .env
nano .env
```

Set these values:

```dotenv
GEMINI_API_KEY="your_gemini_api_key"
APP_URL="http://localhost:3000"
BROWSER_USE_API_KEY=""
```

`BROWSER_USE_API_KEY` is optional and only needed for the cloud browser feature. Never commit `.env`.

### 3. Run

```bash
npm run dev
```

Open <http://localhost:3000>. To use another port, add `PORT=4000` to `.env`.

## Android (Termux)

This route has not been tested on a phone yet.

```bash
pkg update && pkg install nodejs git nano
git clone https://github.com/noity0/Localbestcoder-agnets-ai.git
cd Localbestcoder-agnets-ai
npm install
cp .env.example .env
nano .env
npm run dev
```

Then open <http://localhost:3000> in the phone's browser.

## Production build

```bash
npm run build
```

macOS or Linux:

```bash
NODE_ENV=production npx tsx server.ts
```

Windows (PowerShell):

```powershell
$env:NODE_ENV="production"; npx tsx server.ts
```

## Firebase

The app reads its Firebase settings from `firebase-applet-config.json`, and database rules are in `firestore.rules`. To use your own Firebase project, replace the config, enable Google sign-in and deploy the rules.

## Project structure

| Path | Contents |
| --- | --- |
| `server.ts` | Express server and API routes |
| `server/` | Agent roster, skills catalogs, caching, attachments |
| `src/` | React frontend |
| `public/` | Static assets |

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the frontend |
| `npm run lint` | TypeScript check |

## Author

Hafiz Muhammad Huzaifa Shamim (HMHS)
