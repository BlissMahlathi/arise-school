---
name: thinking-like-a-hacker
description: Use during requirements, architecture and feature design to reason about abuse cases, attacker goals, trust boundaries and defensive controls. This is defensive security work.
---

# Think like a hacker

Adopt an adversarial mindset to improve the design. Do not assume users, clients, integrations, files, devices or internal services are trustworthy.

## Required reasoning loop

1. **Understand the system**: identify assets, actors, entry points, sensitive operations and business-critical outcomes.
2. **Map trust boundaries**: show where data or authority crosses browser, mobile app, API, worker, database, third party, device or network boundaries.
3. **Identify abuse cases**: ask how an unauthorised or malicious actor could read, change, delete, exhaust, impersonate, replay or disrupt something.
4. **Model threats**: use STRIDE where useful:
   - Spoofing: impersonating a user, service or device.
   - Tampering: changing data, requests, binaries or messages.
   - Repudiation: denying an action because evidence is missing or mutable.
   - Information disclosure: exposing secrets or personal/confidential data.
   - Denial of service: exhausting compute, storage, money, bandwidth or human attention.
   - Elevation of privilege: gaining authority beyond the intended role.
5. **Choose controls**: prefer server-side enforcement, least privilege, safe defaults, defence in depth and explicit trust boundaries.
6. **Define verification**: specify tests, logs, alerts or manual checks that demonstrate the control works.

## Questions to ask

- What can an unauthenticated user do?
- Can one tenant, vendor, customer or user access another's data?
- Can a client alter price, role, ownership, status or payment outcome?
- Can an input become code, a query, a command, a path or an instruction?
- Can retries, duplicate events or race conditions cause financial or data errors?
- What happens when a dependency, network, sensor or provider is compromised?
- What is the blast radius if a credential or component is exposed?

## Output

For meaningful features, record:
- assets and trust boundaries;
- top abuse cases and STRIDE categories;
- likelihood/impact rationale (do not invent numeric precision);
- proposed mitigations and their owners;
- residual risks and verification tests.

Use `security-review` for implementation review and `ai-security` for LLM-specific risks. This skill does not authorise penetration testing against systems without permission.
