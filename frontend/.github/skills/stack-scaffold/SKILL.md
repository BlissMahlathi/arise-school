---
name: stack-scaffold
description: Use when creating a project, adding a framework or installing packages; always use official CLI commands instead of hand-writing boilerplate.
---

# Stack scaffold

Never hand-write files a generator can create.

| Need | Command |
|---|---|
| React app, cleaned and set up | `python3 scripts/new_react.py frontend` |
| React + TS (Vite), plain | `npm create vite@latest ./ -- --template react-ts` (empty folder only) |
| Vanilla TS (Vite) | `npm create vite@latest ./ -- --template vanilla-ts` |
| Next.js | `npx create-next-app@latest ./ --typescript` |
| Node backend | `npm init -y && npm i -D typescript tsx @types/node vitest && npx tsc --init` |
| Express | `npm i express zod && npm i -D @types/express` |
| Python | `python3 -m venv .venv && . .venv/bin/activate && pip install pytest mypy` |
| Rust | `cargo init` |
| Supabase | `npm i -D supabase && npx supabase init` |

Procedure:
1. Check tool versions (`node -v`, etc.).
2. If unsure of a flag, check `--help` or official docs. CLIs change.
3. Run inside the correct folder (`frontend/` or `backend/`). Never overwrite a non-empty folder without asking.
4. Never use `sudo npm`, `--force` or `--legacy-peer-deps` without explaining why and getting approval.
5. Commit the lockfile.
6. Apply the strict configs from `templates/`.
7. Verify with a build and a test run, then log the commands in `docs/SETUP.md`.
