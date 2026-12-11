# Project profiles

Select one primary profile at project start, then add only the cross-cutting skills the project actually needs.
Profiles are activation bundles, not rigid technology prescriptions.

| Profile | Typical skills to activate | Typical concerns |
|---|---|---|
| Web application | project-architect, api-design, database-design, routing, ui-standards, security-review, testing, seo when public-facing | browser security, accessibility, performance, SEO, tenant isolation |
| Mobile application | mobile-architect, mobile-security, mobile-offline-first, api-design, testing | lifecycle, permissions, offline sync, battery, platform distribution |
| AI application | ai-application-architect, llm-integration, ai-security, api-design, testing | model uncertainty, prompt injection, privacy, evaluation, cost |
| AI automation | automation-architect, ai-agent-architecture, mcp-integration, ai-security, devops-observability | least privilege, idempotency, retries, approval, auditability |
| Software systems | software-systems-architect, api-design, database-design, devops-observability, thinking-like-a-hacker | consistency, partial failure, backpressure, observability |
| DevOps/infrastructure | devops-observability, thinking-like-a-hacker, security-review, testing | secrets, supply chain, rollback, backups, monitoring |
| Desktop | desktop-application-architect, security-review, testing | IPC boundaries, OS permissions, packaging, updates |
| Embedded/IoT | embedded-iot-architect, thinking-like-a-hacker, testing | power, connectivity, device identity, physical safety |
| Data engineering | data-engineering, database-design, security-review, testing | lineage, quality, privacy, replay, schema evolution |
| Game development | game-development, testing, software-systems-architect where multiplayer applies | frame budgets, deterministic rules, networking, save migration |

## Profile selection rules

1. Ask what is being built and who will operate it.
2. Select the narrowest primary profile that fits.
3. Add cross-cutting skills only when relevant: security, testing, architecture, documentation, observability.
4. Do not activate web-only skills for native/mobile/backend work unless the project includes a web surface.
5. Record the selected profile and any deviations in `docs/design/`.
6. Revisit the profile when project scope changes.


## Interactive graphics and motion profile

For immersive websites, product configurators or motion-heavy landing pages, combine:
- `3d-web-graphics` for browser 3D scenes;
- `3d-asset-pipeline` for supplied or AI-generated meshes;
- `scroll-driven-animation` for scroll-linked and scroll-triggered motion;
- `scroll-video-scrubbing` for scroll-controlled video;
- `pointer-interactive-motion` for mouse, touch and drag interactions;
- `cinematic-web-storytelling` for scene planning and narrative pacing;
- `web-motion-performance` for performance and accessibility.

Activate only the skills needed. A simple page reveal does not need the full 3D and video stack.
