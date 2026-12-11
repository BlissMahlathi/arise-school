---
name: api-design
description: Use when designing or changing HTTP, RPC, event or public integration contracts.
---

# API design

- Define consumers, use cases, resource ownership and compatibility expectations.
- Choose protocol and interaction style based on the use case.
- Specify schemas, validation, errors, pagination, filtering and versioning.
- Define authentication, authorisation, tenant isolation and rate limits.
- Make mutation semantics explicit; use idempotency keys where retries could duplicate effects.
- Avoid leaking internal database structure or sensitive fields.
- Document timeouts, retry guidance, quotas and deprecation policy.
- Validate contracts with automated tests and generated documentation where appropriate.

For HTTP APIs, use consistent status codes and machine-readable error shapes. Never rely on hidden frontend checks for access control.
