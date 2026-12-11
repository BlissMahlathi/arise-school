---
name: progress-ledger
description: Use after each implementation and at session start, to record which lines and files hold each feature and to find code without searching the workspace.
---

# Progress ledger

The script reads git, so line numbers cost no tokens and are not guessed. Requires a git repository.

After tests and security review, **before committing**:

```
python scripts/ledger.py record --feature "Login form" --why "Users need accounts" --tests "vitest 6/6" --next "Password reset"
python scripts/ledger.py verify
```

Before new work:

```
python scripts/ledger.py find login
```

- `docs/progress/ledger.jsonl`: full history (append only, never hand-edit).
- `docs/progress/PROGRESS.md`: generated index of features, files and line ranges.
- Record one feature at a time; commit before starting the next so ranges do not mix.
- Line ranges are correct at the time of recording. `find` marks files that changed since as STALE.
- For a branch check: `python scripts/ledger.py verify --base main`.
