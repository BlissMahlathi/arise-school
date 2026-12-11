---
name: stack-selector
description: Use before scaffolding any new project or website to gauge true project scope and select the lightest appropriate stack (vanilla HTML/CSS/JS or TS vs Vite vs React/Next.js vs Python/Flet) instead of defaulting to heavy frameworks.
---

# Stack selector

Default to the **lightest stack that satisfies the real requirements**. Never reach for React, Next.js, or a bundler out of habit when static HTML, CSS, and vanilla JS/TS will ship faster, load instantaneously on low-bandwidth mobile connections, and require zero build maintenance.

## Step 1 — Gauge the project scope (5-question check)

Score each signal honestly before picking a stack:
1. **Page & route count:** Is it 1–5 brochure/landing pages, or 6+ dynamic views with shared authenticated layouts?
2. **Client state complexity:** Is interactivity limited to forms, calculators, modals, accordions, tabs, and WhatsApp links—or does it have multi-step state machines, live filtering across hundreds of records, or real-time collaboration?
3. **Data & auth:** Does it read static content / call a simple webhook, or does it require user accounts, role-based access, database writes, and protected APIs?
4. **Offline / hardware / SEO needs:** Does it need server-rendered dynamic SEO per database record, offline sync, or native device APIs?
5. **Handover & hosting target:** Will a small business host it on simple static hosting (Hostinger, Netlify, Vercel static) with minimal maintenance?

## Step 2 — Match scope to the right stack

| Scope tier | When to use | Recommended stack | Why (and what you skip) |
|---|---|---|---|
| **Tier 0: Static Site** | 1–5 informational pages, local business brochure, digital invite, simple calculator or WhatsApp lead form, no auth | **Semantic HTML5 + CSS (or Tailwind CLI) + Vanilla JS / TS** | Zero framework runtime, instant load on 3G/4G mobile data, trivial static hosting, zero `node_modules` bloat |
| **Tier 1: Lightweight Multi-File Web** | 3–10 pages or interactive widgets (calculators, estimators, galleries) that benefit from TypeScript modules and asset bundling, still no auth/DB | **Vite + Vanilla TypeScript + CSS / Tailwind** (no React) | Strict typing and ES modules without virtual DOM overhead or React dependency churn |
| **Tier 2: Stateful SPA / App** | Complex client state, dashboards, multi-step wizards, role-based views, rich component reuse, or API-driven UI | **React + TypeScript + Vite** (or **Next.js** if SSR/dynamic SEO routes are required) | Justifies component trees, routing, and state hooks |
| **Tier 3: Full-Stack / Backend-Heavy** | Auth, relational DB, payments, scheduled jobs, webhooks, or multi-tenant logic | **React / Next.js + Supabase / Node.js / Python API** | Needed when server trust boundaries and persistence are core |
| **Tier 4: Cross-Platform / Internal Tool** | Desktop/mobile utility or rapid Python operational tool | **Python + Flet + SQLite** (or **Expo / React Native** for native mobile) | Single-language execution without web-stack overhead |

## Step 3 — Anti-overkill rules

- **Single-page & brochure rule:** If a site has no login, no database, and fewer than 3 interactive widgets, **do not use React**. Use `vanilla-web` (HTML + CSS + JS/TS).
- **Upgrade path rule:** If starting with HTML/CSS/TS and scope grows later, keep business logic in pure `.ts`/`.js` functions separated from DOM manipulation so migrating to a framework is painless.
- **Document the decision:** Record the chosen tier, rejected heavier alternatives, and reason in `DEVKIT_PROJECT.md` (or `docs/ARCHITECTURE.md`) before scaffolding.
