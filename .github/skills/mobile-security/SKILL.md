---
name: mobile-security
description: Use when designing, implementing or reviewing mobile app security, permissions, local data, authentication or platform integrations.
---

# Mobile security

Use a defence-in-depth approach and consult the current OWASP MASVS and platform security guidance relevant to the target OS.

- Store tokens and secrets using platform-backed secure storage; never hardcode credentials in the app.
- Assume the client can be inspected and modified. Enforce authorisation and business rules on trusted servers.
- Minimise permissions; request them only when needed and handle denial gracefully.
- Protect sensitive local data, backups, logs, screenshots and notifications according to risk.
- Use TLS with platform validation; do not disable certificate checks to make development easier.
- Validate deep links, intents, exported components, URL schemes and inter-app input.
- Avoid leaking sensitive data through analytics, crash reports or debug logs.
- Define session expiry, token rotation, logout and device-loss behaviour.
- Assess dependency provenance, signing, build secrets and release pipeline.

Record applicable MASVS control areas, findings, evidence and residual risk. A checklist is not proof of security; test on representative devices and configurations.
