---
name: grill
description: Use when the owner asks to be grilled on an idea, plan or feature; runs only on the local Ollama model and writes a report with flowcharts.
---

# Grill (local model only)

The cloud agent must not conduct the interview itself. Tell the owner to run this in a terminal:

```
python scripts/grill.py "Feature or project name"
python scripts/grill.py "Name" --plan docs/design/feature.md
```

The script asks core questions, the local model adds one follow-up per answer, and the report is saved to `docs/grill/` with verbatim answers, a flowchart, and the model's list of gaps. Type `skip` to skip or `quit` to stop; progress is saved.

If Ollama is down, do not fall back to a cloud model. Afterwards the agent reads only the report.
