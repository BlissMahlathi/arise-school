---
name: automation-architect
description: Use when designing scripts, scheduled jobs, event-driven workflows, integrations or business process automation.
---

# Automation architecture

Design automations to be safe, observable and recoverable.

- Define trigger, inputs, outputs, owner, expected frequency and business impact.
- Choose event-driven, scheduled, polling or manual execution deliberately.
- Make operations idempotent where possible; use deduplication keys for repeated events.
- Define retries, backoff, dead-letter handling and manual recovery.
- Protect credentials and use least-privilege service accounts.
- Validate incoming webhooks, signatures, schemas and replay windows.
- Set timeouts, concurrency limits, quotas and cost ceilings.
- Record execution IDs, state transitions and actionable errors without logging secrets.
- Separate test and production credentials and destinations.
- Require approval for high-impact actions such as payments, deletion or external communication.

Test duplicate events, out-of-order delivery, partial failure, expired credentials, provider downtime and recovery after interruption.
