---
name: design-time-thinking
description: Use before coding a new project, feature, integration or significant change to clarify the problem, constraints, requirements and trade-offs.
---

# Design-time thinking

Do not jump directly from a request to code. First establish what problem must be solved and what constraints shape a good solution.

## Process

1. Restate the problem without assuming the proposed solution is correct.
2. Identify users, stakeholders, operating environment and success criteria.
3. Separate functional requirements from non-functional requirements.
4. Record constraints: budget, skills, hardware, connectivity, latency, privacy, regulation, deployment and maintenance.
5. Identify unknowns and assumptions. Ask about decisions that materially change cost, risk or architecture.
6. Explore at least two viable approaches for consequential decisions.
7. Compare trade-offs: complexity, reliability, security, performance, accessibility, cost and reversibility.
8. Define a smallest useful release and explicitly list what is out of scope.
9. Define acceptance criteria and how each will be verified.

## Non-functional concerns

Consider availability, recoverability, observability, scalability, portability, accessibility, maintainability, data retention, offline behaviour, energy use and operational support where relevant.

## Deliverable

For substantial work, create a concise design brief in `docs/design/` containing:
- problem and intended outcomes;
- stakeholders and user journeys;
- requirements and acceptance criteria;
- constraints, assumptions and open questions;
- options and decision rationale;
- risks, dependencies and failure modes;
- phased implementation plan.

Never invent requirements to fill gaps. Mark assumptions clearly and ask before costly-to-reverse choices such as data model, authentication, hosting, platform or destructive migration.
