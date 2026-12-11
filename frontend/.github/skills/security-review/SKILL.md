---
name: security-review
description: Use after every implementation and before every PR, to check for human error on the client side and for attacks.
---

# Security review

Run `python scripts/gate.py` and the dependency audit (`npm audit`, `pip-audit`, `cargo audit`), then check by reading the diff:

**Human error (client side)**
- Validation and clear messages on every input; the server validates again.
- Double submit blocked; destructive actions confirmed or reversible.
- Safe defaults; errors never expose stack traces or internals.

**Attacks**
- Authentication on every protected route; authorisation checks ownership, not just login.
- Parameterised queries; no user input in SQL strings, shell commands or Mongo operators.
- No unsanitised HTML (`dangerouslySetInnerHTML`); CSRF protection where cookies authenticate.
- Rate limits on login, OTP and costly endpoints.
- Strict CORS, security headers, upload type and size limits.
- No secrets in code, logs, git or client bundles (anything prefixed `VITE_` or `NEXT_PUBLIC_` is public).
- Personal data collected only when needed (consider POPIA).

Write `docs/security/<date>-<feature>.md`: each item as pass, fail or not applicable, with file and line for findings.
Critical or high findings block the PR. A clean review lowers risk; it does not prove the code is secure.
