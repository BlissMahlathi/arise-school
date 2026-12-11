---
name: software-systems-architect
description: Use when designing multi-service, distributed, event-driven, concurrent or networked software systems.
---

# Software systems architecture

Start with system behaviour and operational constraints, not a fashionable architecture pattern.

Assess:
- System boundaries, ownership and dependency direction.
- Synchronous versus asynchronous communication.
- Consistency, ordering, idempotency and transaction boundaries.
- Failure domains, retries, backpressure and graceful degradation.
- State ownership, data partitioning and migration strategy.
- Authentication between services and network trust.
- Observability: logs, metrics, traces, health and service-level objectives.
- Deployment, rollback, disaster recovery and operational ownership.

Prefer a modular monolith until independent deployment, scaling or ownership justifies service separation. For distributed workflows, document partial failure and recovery explicitly. Avoid promising exactly-once delivery; design for duplicates and idempotent processing.
