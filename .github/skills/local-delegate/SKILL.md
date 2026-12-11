---
name: local-delegate
description: Use for small low-risk chores such as commit messages, summaries, docstrings or naming, to run them on the local Ollama model and save cloud tokens.
---

# Local delegate (qwen3.5:2b)

```
python scripts/local_llm.py "Write a one-line commit message" --file /tmp/diff.txt
```

Good: commit messages, short summaries, docstring drafts, test-case ideas, naming, glossary drafts.
Never: architecture, security decisions, database migrations, auth code, large refactors.

- Send only the needed snippet (script caps input at 6000 characters).
- Treat output as a draft; check it before use.
- If Ollama is unreachable, say so and ask before spending cloud tokens on it.
