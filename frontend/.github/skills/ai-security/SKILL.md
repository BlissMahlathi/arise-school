---
name: ai-security
description: Use when a system uses LLMs, retrieval, agents, model tools, plugins or AI-generated content.
---

# AI security

Use current OWASP guidance for LLM applications and agentic systems as a reference, alongside the general security-review skill.

Assess:
- Direct and indirect prompt injection, including instructions embedded in retrieved files and webpages.
- Sensitive information disclosure through prompts, logs, memory, retrieval and model providers.
- Insecure output handling, including generated SQL, HTML, shell commands or code.
- Excessive agency: tools with broad permissions, unbounded actions or missing confirmation.
- Broken access control in retrieval and tool execution.
- Poisoned or stale knowledge sources and embedding/index access controls.
- Model denial of service, cost exhaustion and uncontrolled recursion.
- Supply-chain risks in models, datasets, plugins and dependencies.
- Inadequate evaluation, monitoring and incident response.

Controls:
- Treat model output and retrieved content as untrusted.
- Enforce authorisation at each data and tool boundary.
- Minimise tool permissions and scope retrieval to the current user's access.
- Require approval for external, financial, destructive or irreversible actions.
- Validate and encode output for its destination context.
- Apply quotas, timeouts, budgets and audit logging.
- Build adversarial evaluation cases and review changes to prompts/models/tools.

Document residual risks. Prompt wording alone is not a security boundary.
