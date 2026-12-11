---
name: git-workflow
description: Use before branching, committing, pushing or merging, to keep history small, safe and free of secrets or environments.
---

# Git workflow

- Before the first commit, check `.gitignore` covers `.venv/`, `node_modules/`, `.env`, build output.
- One branch per feature or fix: `feat/<name>`, `fix/<name>`.
- Look at `git status` and `git diff --staged` before every commit. Stage named files when unsure.
- Small commits; message says what changed and why.
- Never commit secrets. If one was committed, tell the owner: it must be revoked and replaced.
- The pre-commit hook must pass. Never use `--no-verify` without the owner's approval.
- No force push, history rewrite, branch deletion or `reset --hard` without the owner's approval.
- Merge through a pull request after tests and security review.
