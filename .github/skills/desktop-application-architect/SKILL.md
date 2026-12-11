---
name: desktop-application-architect
description: Use when designing desktop software using native toolkits, Electron, Tauri or similar frameworks.
---

# Desktop application architecture

Assess target operating systems, packaging, auto-updates, filesystem access, offline behaviour, accessibility and native integration needs.

- Keep UI and domain logic separate.
- Minimise privileged bridges between web views and operating-system APIs.
- Validate all IPC messages and restrict exposed capabilities.
- Apply least privilege to filesystem, process, clipboard and network access.
- Store credentials using platform facilities.
- Plan signing, notarisation or platform-specific distribution requirements.
- Handle application updates safely, including rollback and interrupted downloads.
- Test supported OS versions, screen scaling, keyboard navigation and restricted permissions.

For webview-based apps, treat rendered content as untrusted and prevent arbitrary script execution or unrestricted command access.
