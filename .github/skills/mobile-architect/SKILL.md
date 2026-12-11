---
name: mobile-architect
description: Use when designing or significantly changing Android, iOS, React Native, Expo or other mobile applications.
---

# Mobile architecture

Design for constrained devices, platform conventions and unreliable connectivity.

## Assess first

- Target platforms, minimum OS versions, distribution channel and device range.
- Native, cross-platform or hybrid approach and the team's existing skills.
- Online/offline requirements, background work, push notifications and deep links.
- Data sensitivity, permissions, camera/location/files/Bluetooth needs.
- Accessibility, localisation, battery, memory and startup performance.

## Architecture

- Separate presentation, application/domain logic and data access.
- Keep platform-specific code behind explicit adapters.
- Define navigation, app lifecycle and state restoration.
- Treat local storage as a data boundary; classify what may be cached and encrypted.
- Design API contracts, retries, idempotency and sync conflict handling.
- Request permissions just in time and explain why they are needed.

## Verification

Plan unit, component, integration and device tests. Test slow networks, offline mode, app termination, background/resume, permission denial, small screens and supported OS versions. Do not claim cross-platform parity without testing on each target platform.
