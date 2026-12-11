---
name: modularity
description: Use when writing or refactoring code, to split work into small modules and components instead of large files.
---

# Modularity

- One responsibility per file; name the file after it.
- Aim under 150 lines; 250 is the hard limit checked by `scripts/gate.py` (generated files excepted).
- Functions around 40 lines or less.
- UI: separate presentation (components), state (hooks) and data access (services).
- Backend: route -> controller -> service -> repository.
- Export a small public surface; no circular imports.
- Move code to `shared/` or `lib/` on the second real use.
- Do not split into meaningless fragments: each module must make sense alone.
