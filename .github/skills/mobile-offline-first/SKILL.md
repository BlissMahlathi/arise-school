---
name: mobile-offline-first
description: Use when a mobile feature must remain useful with intermittent, slow or unavailable connectivity.
---

# Mobile offline-first design

Treat connectivity as intermittent, not guaranteed.

1. Identify which user journeys must work offline and which require a server.
2. Define a local source of truth and what data may safely be stored on-device.
3. Queue mutations with stable IDs, timestamps/versioning and idempotency keys.
4. Define retry policy with backoff, limits and user-visible sync state.
5. Decide conflict resolution per entity; do not silently use last-write-wins for important data.
6. Handle expired authentication, deleted remote records, schema upgrades and partial sync.
7. Make pending, synced, failed and conflicted states visible and recoverable.
8. Protect queued data and clear it appropriately on logout or account change.

Test airplane mode, network switching, duplicate delivery, clock skew, app termination during sync and simultaneous edits from multiple devices.
