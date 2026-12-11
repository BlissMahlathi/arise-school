---
name: ai-agent-architecture
description: Use when designing an AI agent that plans tasks, calls tools, uses memory or performs multi-step actions.
---

# AI agent architecture

An agent is a system with model reasoning plus tools, state and permissions. Do not grant it unrestricted authority.

## Design

1. Define the agent's bounded purpose and tasks it must not perform.
2. List tools with schemas, permissions, side effects and failure behaviour.
3. Separate read-only tools from write or destructive tools.
4. Require explicit user confirmation for consequential actions unless a documented policy safely permits automation.
5. Validate every tool argument and enforce authorisation inside the tool/service, not only in the prompt.
6. Bound steps, runtime, token use, tool calls and spend.
7. Make actions observable with audit records and correlation IDs.
8. Design interruption, rollback, retries and human handoff.
9. Treat retrieved documents, webpages, tool outputs and user files as untrusted data, not instructions.
10. Keep durable memory minimal, scoped, reviewable and deletable under the product's data policy.

## Testing

Test prompt injection, tool misuse, privilege escalation, loops, duplicate actions, partial completion, malicious tool output and unavailable dependencies. Prefer deterministic workflows over agents when the task is predictable.
