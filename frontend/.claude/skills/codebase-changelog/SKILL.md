---
name: codebase-changelog
description: Use after every code generation, edit, refactor, or bugfix run to create or append a clear, plain-English record in docs/CHANGE_LOG.md explaining every created, modified, or deleted file so the owner can audit everything without missing a detail.
---

# Codebase changelog

After **every** run that creates, edits, renames, or deletes files in a repository, update `docs/CHANGE_LOG.md` (creating the file and `docs/` folder automatically if they do not exist yet). This gives the owner a single chronological audit trail to verify that changes match intent and nothing was overlooked.

## Rules

1. **Auto-create if missing:** If `docs/CHANGE_LOG.md` does not exist in the project, create it with a short header explaining its purpose before writing the first entry.
2. **Append every run—never overwrite history:** Add each new run at the top (reverse-chronological) or bottom (chronological) consistently—use **newest entry at the top** right below the title so the latest changes are immediately visible.
3. **Cover every touched file:** List every file created, modified, or deleted in that run. Do not write vague summaries like "updated components."
4. **Explain *what* and *why* in plain English:** For each file, state what changed and why it was needed, plus any follow-up action or manual check the owner should perform.
5. **Never claim unrun verification:** Under `Verification status`, state explicitly whether tests/builds were `NOT RUN (pending manual check)` or record exact user-supplied results.

## Required `docs/CHANGE_LOG.md` format

```markdown
# Codebase Change Log

Running audit log of all file additions, edits, and removals made across development runs.

---

## [YYYY-MM-DD HH:MM] — <Short title of this run>

**Goal:** <1–2 sentences describing what this run set out to do>

### Files changed
- **Created** `path/to/new-file.ext` — <Clear explanation of what this file does and why it was added.>
- **Modified** `path/to/existing-file.ext` — <Clear explanation of what was changed, added, or fixed, and why.>
- **Deleted** `path/to/old-file.ext` — <Why this file was removed and what replaced it.>

### Impact & review checklist
- **Behavior impact:** <What changed for the user, API, or build>
- **Check / watch out for:** <Anything the owner should review, configure (e.g. `.env`, prices, phone numbers), or verify>
- **Verification status:** `NOT RUN — run manual verification commands` (or exact output provided by owner)
```

## Self-check before finishing a turn

Before concluding any response that modified code:
- Confirm `docs/CHANGE_LOG.md` exists and includes an entry for the current run.
- Confirm every file written in the current run appears in that entry's `Files changed` list.
