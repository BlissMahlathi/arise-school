---
name: project-architect
description: Use before implementing any feature or project, to reason about design, trade-offs, future growth and maintenance.
---

# Project architect

Think in concepts before code. Write `docs/design/<feature>.md` with:

1. **Problem**: who needs it and what "done" means (testable statements).
2. **Concepts**: the entities, their states and rules, in plain words.
3. **Flow**: a mermaid diagram.
4. **Options**: at least two approaches, the one chosen, and why.
5. **Types and boundaries**: the main types and which module owns each.
6. **Failure cases**: bad input, no network, duplicate requests, partial writes.
7. **Future**: likely next changes, what breaks at 10x users or data, what is deliberately not built.
8. **Maintenance**: dependencies added (and why), configuration, migrations, how to roll back.

Rules:
- Build the smallest design that meets "done". Leave clear extension points, not speculative code.
- Do not add a dependency for something a few typed lines can do.
- Ask the owner before decisions that are costly to reverse (stack, database, auth, deleting data).
- For small fixes, three lines in the PR replace the design file.
