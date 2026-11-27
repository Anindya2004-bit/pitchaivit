# PitchCraft AI

Vite-powered, browser-only pitch and Q&A builder. No API keys or backend are required.

## Requirements
- Node.js 20.19+ (Node.js 22 recommended)
- npm

## Local development
Run these commands from the folder containing `package.json`:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Deploy to Vercel
1. Push the contents of this folder to a GitHub repository.
2. In Vercel, import that repository.
3. Set the project Root Directory to `./` (the folder containing package.json).
4. Framework Preset: Vite.
5. Build Command: `npm run build`.
6. Output Directory: `dist`.
7. Deploy.

Important: commit and push `main.js`, `index.html`, `app.js`, `styles.css`, and `package.json`. The entry point is the root-level `main.js`; `index.html` references it as `./main.js`.
