# SEO Insight Pro

**SEO and Content Marketing Analysis for Online Visibility Improvement**

A professional, modern dashboard built with React + TypeScript + Vite + TailwindCSS + Recharts. Includes keyword research, content performance analytics, competitor benchmarking, a technical SEO audit health score, and a built-in AI-style content analyzer that scores your articles for readability, keyword density, structure, and length — exportable as a PDF report.

## Features
- Real-time interactive dashboard with traffic growth and channel mix
- Keyword tracker with filtering, intent classification, and difficulty bars
- Content performance benchmarking with bar charts
- Competitor radar comparison (authority, keywords, traffic, overlap)
- Technical SEO audit with circular health score and per-check breakdown
- AI-style content analyzer with one-click PDF report export
- Beautiful dark glassmorphism UI with smooth animations

## Tech Stack
- React 18, TypeScript, Vite 5
- TailwindCSS 3, Framer Motion
- React Router v6, Recharts, Lucide Icons, jsPDF

## Run locally (VS Code)
1. **Install Node.js 18+** from https://nodejs.org
2. Open the unzipped folder in VS Code: `File → Open Folder…`
3. Open the integrated terminal: ``Ctrl+` ``
4. Install dependencies:
   ```bash
   npm install
   ```
   (Installs everything in package.json: react, react-dom, react-router-dom, recharts, lucide-react, framer-motion, jspdf, tailwindcss, vite, typescript, etc.)
5. Start the dev server:
   ```bash
   npm run dev
   ```
6. Open the URL printed in the terminal (usually http://localhost:5173).

### Recommended VS Code extensions
- ESLint
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter

## Build for production
```bash
npm run build
npm run preview
```

## Push to GitHub
1. Create a new empty repository on https://github.com/new (e.g. `seo-insight-pro`). **Do not** initialize with README.
2. In the project folder terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SEO Insight Pro"
   git branch -M main
   git remote add origin https://github.com/<your-username>/seo-insight-pro.git
   git push -u origin main
   ```
3. Refresh your GitHub repo — your code is live.

### Optional: deploy free
- **Vercel:** import the repo at https://vercel.com/new — auto-detects Vite.
- **Netlify:** `npm run build` then drag the `dist` folder to https://app.netlify.com/drop.
- **GitHub Pages:** install `gh-pages` and add a deploy script.

## Professional upgrades you can add later
- Connect Google Search Console / GA4 APIs for live data
- Add user authentication (Auth0, Clerk, or Supabase)
- Persist projects and reports to a database
- Schedule weekly email digests with the audit score
- Add OpenAI integration to the Analyzer for AI rewrite suggestions

---
Built with ❤️ — happy ranking!
