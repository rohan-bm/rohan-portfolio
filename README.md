# Rohan BM — Cosmic Purple Portfolio

A fast, zero-dependency static HTML/CSS/JS portfolio built for **Rohan BM** (AI Enthusiast · Student at Newton School of Technology), inspired by [soumyajit.vercel.app](https://soumyajit.vercel.app/).

## What's Included
- `index.html` — Multi-view portfolio (`Home`, `About`, `Projects`, `Resume`) with twinkling purple starfield, typewriter effect, custom vector artwork, skill badges, project filter, and embedded resume preview.
- `styles.css` — Deep cosmic purple theme with glassmorphic cards, electric violet accents, glowing hover states, custom purple scrollbar, and mobile responsiveness.
- `script.js` — Starfield canvas animation, typewriter cycling, smooth hash-based view routing, mobile menu, and category filtering.
- `resume.html` — Standalone printable 1-page resume.
- `Rohan_BM_Resume.pdf` — Generated single-page PDF resume linked directly from the navbar, hero, footer, and Resume tab.
- `projects/` — Self-contained copies of your HTML games and projects so every link works locally **and** on Vercel:
  - `sunbreak.html` — SUNBREAK (Solar Sanctuary Action)
  - `battle-royale-3d.html` — BATTLEGROUNDS 3D: Tactical Royale
  - `battle-royale.html` — BATTLEGROUNDS 2D: Tactical Royale
  - `tendon-robotic-hand-3d.html` (+ CAD & DOF blueprints)
  - `llm-playground.html` — LLM Playground
  - `marks_linear_regression.py` — Linear Regression Predictor
- `vercel.json` — Clean URLs, security headers, and static caching.

## Customize Your Real Links
Replace the placeholder email and social links in `index.html` and `resume.html`:
1. `rohanbm@example.com` → your email address
2. `https://github.com/` / `github.com/your-username` → your GitHub profile
3. `https://www.linkedin.com/` / `linkedin.com/in/your-profile` → your LinkedIn profile

After editing `resume.html`, you can re-export `Rohan_BM_Resume.pdf` by opening `resume.html` and clicking **Print / Save PDF**.

## Deploy to Vercel
```bash
cd rohan-portfolio
npx vercel --prod
```
Or push `rohan-portfolio/` to GitHub and import it on [vercel.com/new](https://vercel.com/new) with Framework Preset set to **Other**.
