# Website setup

The **Arise Independent English Medium** (DBE registered: **Arise English Medium**) website lives in `frontend/`.

## Requirements

- Node.js 22.22 or newer
- npm

## Run locally

```sh
cd frontend
npm install
npm run dev
```

Vite prints the local URL after startup. Stop the development server with `Ctrl+C`.

## Checks

Run these commands from `frontend/`:

```sh
npm test
npm run lint
npm run build
npm audit
```

From the repository root, run the project quality and SEO checks:

```sh
python3 scripts/gate.py
python3 scripts/seo_check.py frontend/dist
```

## Notes

- The current site is a client-rendered SPA built with React 19, TypeScript, React Router 8, Tailwind CSS v4, and Motion (`motion/react`).
- There is no database, server-side form handling, or live authentication; `/auth` and `/portal` serve an informational preview with synthetic sample data only, and the `/admissions` checklist runs strictly in browser memory.
- Hosting platforms must configure SPA fallback routing to `index.html` so direct refreshes on `/academics`, `/admissions`, `/about`, `/contact`, `/auth`, and `/portal` resolve cleanly.
