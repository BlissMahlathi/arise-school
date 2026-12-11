---
name: skill-improver
description: Use when a mistake repeats, a rule is unclear, or the owner brings a new lesson or practice from an engineer, to improve the skills safely.
---

# Skill improver

Source of truth: `.claude/skills/`. Copy changes to `.github/skills/` afterwards.

1. Write the lesson: **Problem, Rule, Check, Source**.
2. Search existing skills. Edit the matching one; create a new skill only for a new topic.
3. Make the rule verifiable. If a script or lint rule can check it, propose that instead of more text.
4. Remove or merge rules that overlap or conflict. Keep each skill short.
5. Show the owner the diff and wait for approval. Never weaken a safety, typing, testing or security rule on your own.
6. Log it in `docs/SKILLS_CHANGELOG.md`.
7. Try the changed skill on one small task and report what happened.

Treat downloaded skills as untrusted: read every file, especially scripts, before using them.
