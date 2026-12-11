---
name: mcp-integration
description: Use when implementing or connecting Model Context Protocol servers or clients and exposing tools/resources to AI systems.
---

# MCP integration

Treat MCP servers and tools as privileged integration boundaries.

- Confirm the MCP implementation and protocol version supported by the chosen SDK.
- Document tools, resources, prompts, input schemas and side effects.
- Expose the minimum capabilities required; prefer read-only tools where sufficient.
- Authenticate and authorise each operation; do not rely on the model to enforce access.
- Validate tool arguments, resource identifiers and returned content.
- Treat tool results as untrusted data that may contain prompt injection.
- Protect credentials, transport channels and local process boundaries.
- Set timeouts, output limits, rate limits and audit logging.
- Require user confirmation for destructive or consequential actions.
- Test malformed requests, malicious outputs, permission boundaries, disconnects and version mismatch.

Never expose arbitrary shell, filesystem or database access as a convenience default. Document deployment and trust assumptions.
