---
name: ai-application-architect
description: Use when designing applications that call or host language models, multimodal models, embedding models or AI agents.
---

# AI application architecture

Treat model output as probabilistic and untrusted. Design the surrounding system to remain correct when the model is wrong, unavailable, slow or manipulated.

## Design decisions

- Define the user problem and why an AI model is needed instead of deterministic software.
- Choose hosted or local inference based on privacy, latency, cost, hardware and operational constraints.
- Separate model/provider adapters from business logic.
- Define structured input/output schemas and validate model responses before use.
- Set timeouts, retries, rate limits, budgets and fallback behaviour.
- Keep critical business rules, permissions and financial calculations outside model discretion.
- Decide what context is sent, retained, logged and deleted.
- Version prompts, models, retrieval sources and evaluation datasets.

## Evaluation

Create representative test cases, expected properties, failure cases and human review criteria. Measure task success, groundedness, refusal behaviour, latency and cost where relevant. Evaluate regressions when prompts, models or retrieval change.

## Deliverable

Document model/provider choices, data flow, trust boundaries, failure handling, cost controls, evaluation plan and human oversight. Use `ai-security` for threat analysis and `llm-integration` for provider implementation.
