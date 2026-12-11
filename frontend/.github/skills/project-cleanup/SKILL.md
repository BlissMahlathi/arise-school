---
name: project-cleanup
description: Use right after running any project generator, to remove demo code and unused starter files so the project starts clean.
---

# Project cleanup

For new React + Vite apps run `python3 scripts/new_react.py frontend`; it scaffolds, cleans and sets up in one step.

For other generators:
1. Commit the untouched scaffold first, so every deletion can be undone.
2. List candidates: demo components, sample styles, logos and images, sample tests, placeholder README text, unused dependencies.
3. Search for imports and references of each candidate.
4. Show the owner the list and get approval. Only clean a freshly generated project; never "clean" existing work.
5. Delete, replace the entry page with a minimal typed one, set the title and icon.
6. Keep configs, lockfile, `.gitignore` and type declarations unless proven unused.
7. Lint, build and test must pass. Record it in the progress ledger.
