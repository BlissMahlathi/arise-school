---
name: llm-integration
description: Use when integrating a hosted or local large language model into an application or service.
---

# LLM integration

Build a replaceable, observable and bounded model integration.

- Hide provider-specific SDKs behind a small application interface.
- Keep API keys server-side or in a secret manager; never ship them to browsers or mobile clients.
- Set explicit model, timeout, token/output limits and cost budgets.
- Validate inputs and outputs against schemas; treat parsed JSON as untrusted until validated.
- Handle rate limits, provider errors, partial streams, cancellation and unavailable models.
- Avoid blind retries for non-idempotent tool actions.
- Redact sensitive data from logs and define retention before storing prompts or completions.
- Version prompts and record model/provider metadata needed for debugging.
- Use deterministic code for permissions, calculations and irreversible actions.
- Provide a graceful fallback or clear degraded mode.

Test malformed outputs, refusal responses, long inputs, timeout, rate limiting, provider outage and unexpected tool-call requests. Never assume a model response is factually correct.
