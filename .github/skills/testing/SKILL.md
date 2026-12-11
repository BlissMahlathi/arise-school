---
name: testing
description: Use after implementing or changing any function, to write and run tests for each one.
---

# Testing

Every function added or changed gets a test. No exceptions without the owner's approval.

For each: normal case, edge case (empty, boundary), failure case (invalid input, rejected call).

- TypeScript: Vitest (`npm i -D vitest`), React Testing Library for components.
- Python: pytest. Rust: `cargo test`.
- Backend routes: also test unauthenticated and wrong-user requests.
- Mock only boundaries (network, clock, database). Test database access rules against a real local database.
- A bug fix starts with a test that fails.
- Never weaken, skip or delete a test to get green.

Report the command run and the real pass/fail counts. If you could not run tests, say so; never claim they passed.
