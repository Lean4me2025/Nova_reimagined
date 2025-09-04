# NOVA → NAVI: One-and-Done Package

Fully integrated, static, and ready to deploy.

## Flow
1. `index.html` — Intro audio with Play/Skip, then **Start NOVA**.
2. `nova.html` — Select up to 50 traits.
3. `purpose.html` — Top matches (score by trait overlap).
4. `navi.html` — Email capture (saved as CSV download) & résumé generator (print to PDF). Includes green ProSuite buttons.

## Deploy
- **Vercel**: drag-and-drop or `vercel .`
- **Netlify**: drag-and-drop
- Any static host works.

## Data
- `data/traits.json` — 50 traits.
- `data/occupations.json` — Seed roles. Expand freely as needed (same schema).

No external libraries required.
