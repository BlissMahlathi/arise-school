---
name: folder-structure
description: Use when creating a project or deciding where a new file belongs, especially for apps with a backend.
---

# Folder structure

With a backend:

```
project-name/
  frontend/            # client
    src/
      components/      # reusable UI
      features/<name>/ # components, hooks, services, types, tests
      lib/
  backend/             # server
    src/
      modules/<name>/  # routes, controller, service, repository, schema, types, tests
      middleware/
      config/
    migrations/
  shared/              # types and validation schemas used by both
  docs/
  scripts/
```

Frontend only: the same `src/` layout at the root.

Rules:
- `frontend/` never imports from `backend/`. Both may import `shared/`.
- Only repositories touch the database. Controllers hold no business logic.
- Secrets live in untracked `.env` files; commit `.env.example` with empty values.
- Keep a test beside the file it tests.
