---
name: diagram-planner
description: Use when a project or feature has meaningful flows, components, data movement, states, deployment topology or security boundaries that benefit from a diagram.
---

# Diagram planner

Choose diagrams to answer specific engineering questions. A diagram is a communication and validation artefact, not decoration.

## Select the smallest useful diagram

| Question | Diagram |
|---|---|
| What steps happen and where do decisions branch? | Flowchart |
| What are the system boundaries and dependencies? | C4 context/container/component |
| How do services or actors exchange messages over time? | Sequence diagram |
| What data entities and relationships exist? | ERD |
| Where does sensitive data travel and cross trust boundaries? | Data-flow diagram / threat model |
| What states can an object or workflow enter? | State diagram |
| Where does software run and how is it connected? | Deployment diagram |
| How are modules and dependencies organised? | Component/dependency diagram |

## Rules

1. State the question the diagram is intended to answer.
2. Use Mermaid by default when supported by the repository; use PlantUML or another established format only when justified.
3. Label actors, boundaries, protocols, data stores and failure paths.
4. Mark trust boundaries and privileged components on security-relevant diagrams.
5. Keep diagrams consistent with the written design and actual implementation.
6. Avoid putting secrets, real personal data or production credentials in diagrams.
7. Update diagrams when architecture changes; remove obsolete diagrams rather than leaving misleading documentation.

## Deliverable

Store source diagrams in `docs/diagrams/` or alongside the relevant design document. Include a short caption explaining scope and important assumptions. For complex systems, start with a C4 context/container view and add sequence, ERD or data-flow diagrams only where they answer further questions.
