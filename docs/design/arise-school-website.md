# Arise Independent English Medium website

## Problem and intended outcomes

Families in Petanenge Village, Nkowankowa, and the wider Greater Tzaneen area need accurate, trustworthy information about **Arise Independent English Medium** (registered with the Department of Basic Education as **Arise English Medium**): what grades and curriculum the school teaches, how independent fees and admissions work, what supporting documents to bring, when the school office is open, and how to reach the school. Parents and administrators also need an unmistakable status page for the future online portal.

This release is complete when:
- All public routes (`/`, `/home`, `/academics`, `/admissions`, `/about`, `/contact`, `/auth`, plus catch-all `*`) render cleanly on mobile (`360px`), tablet (`768px`), and desktop (`1440px`) without horizontal overflow.
- Official DBE/EMIS, academic, location, office hour, fee policy, and admission document facts are presented accurately without fabricated claims.
- Interactive elements (mobile navigation drawer and the client-side Admissions document preparation checklist) work accessibly by keyboard and screen reader without collecting personal data.
- `npm test`, `npm run lint`, `npm run build`, `python3 scripts/gate.py`, `python3 scripts/seo_check.py frontend/dist`, and `npm audit` pass.

## Stakeholders, users and journeys

- **Prospective parents and guardians:** Discover the school's Grades R–7 CAPS programme, check independent fee policy, prepare certified application documents using the `/admissions` checklist, and visit Stand No. 104 during office hours (`Monday to Friday, 07:00 – 16:00`) or call `+27 79 444 9380`.
- **Current families and community members:** Navigate between Academics, Admissions, About, and Contact; note nearby **Arise Pre-School** for early childhood learners; check office/postal contact details and general Facebook announcement guidance.
- **School office administrators:** Receive properly prepared, in-person applicants with the required certified documents instead of missing paperwork; point visitors to `/auth` for current portal status.

## Requirements and acceptance criteria

- **Routes:** Provide `/`, `/home`, `/academics`, `/admissions`, `/about`, `/contact`, `/auth`, and `*` (`NotFoundPage`) with `RouteErrorPage` configured as the error boundary.
- **School identity & registration facts:**
  - Name: `Arise Independent English Medium` (DBE registered name: `Arise English Medium`).
  - Phase & curriculum: Independent, fee-charging primary school offering **Grades R–7** following the South African **CAPS curriculum**, with **no boarding facilities**.
  - Registration & district: National EMIS number **995503206**, **Mopani West** education district, **Greater Tzaneen Local Municipality**, **Limpopo**.
  - Size & staffing (DBE EMIS data): approximately **239 learners** and **10 educators** (~**24:1** learner-to-educator ratio).
  - Associated early childhood centre: nearby **Arise Pre-School** in Petanenge.
- **Location, hours & contact:**
  - Physical address: `Stand No. 104, Petanenge Village, Nkowankowa / Tzaneen, 0850`.
  - Postal address: `P.O. Box 2765, Tzaneen, 0850`.
  - Office hours: `Monday to Friday, 07:00 – 16:00 (closed on weekends)`.
  - Phone: `+27 79 444 9380` (`tel:+27794449380`).
  - Email: `blissmahlathi37@gmail.com` (`mailto:blissmahlathi37@gmail.com`).
- **Admissions & fees:**
  - Explain clearly that as an independent school, Arise sets its own tuition and registration fees rather than following public school quintile exemptions, and that current fee schedules are obtained directly from the school office.
  - Explain that applications are handled directly through the school office at Stand No. 104 during office hours (and general announcements appear via the school's Facebook page).
  - List all five standard supporting documents and provide an interactive client-only preparation checklist (certified copy of learner's birth certificate, certified copies of parents'/guardians' IDs, proof of residence, learner's latest school report, and immunisation/Road-to-Health card for Grade R or Grade 1 entry).
- **UI, motion & technical standards:**
  - Project profile: **Web application** (public school website) + targeted motion skills (`scroll-driven-animation`, `pointer-interactive-motion`, `cinematic-web-storytelling`, `web-motion-performance`; 3D and scroll-video skills intentionally excluded as unneeded).
  - Stack: React 19, TypeScript (strict), React Router 8, Tailwind CSS v4 (`@tailwindcss/vite`), Motion (`motion/react` with `<MotionConfig reducedMotion="user">`), `lucide-react` icons (zero emojis).
  - Visual palette preserved: baby-blue (`#a9d8e8`, `#207d98`), baby-pink (`#f5d3dc`, `#a85670`), warm paper (`#fffefa`), cream (`#f9f4e9`), and ink (`#17262d`), full-width mobile-first sections, 44px+ touch targets.
  - Security & privacy: Informational `/auth` portal collects zero credentials; `/admissions` checklist keeps only boolean document IDs in transient memory (no PII, no persistence, no server form).

## Storyboard, motion specification & performance budget

Landing page scene sequence (`cinematic-web-storytelling`, `scroll-driven-animation`, `pointer-interactive-motion`, `web-motion-performance`):

| Scene | Communication Goal | Visual & Motion Behaviour | Reduced Motion & Fallback |
|---|---|---|---|
| Top scroll cue (`ScrollProgressBar`) | Show reading progression across pages | Scroll-linked `scaleX` bar (`useScroll` + `useSpring`) pinned at top | Hidden automatically via `useReducedMotion` |
| 1. Hero & `HeroStage` (`/`) | Introduce Arise identity, Grades R–7 CAPS, and primary CTAs | Above-the-fold hero renders immediately (`y: 0`); pastel book illustration applies clamped (`±10px`) spring pointer parallax on desktop pointers and resets on leave | Static illustration on touch/reduced motion; immediate full visibility |
| 2. Snapshot strip (`#school-snapshot`) | Surface Grades R–7, EMIS 995503206, 239 learners / 10 educators, hours | Static 4-column grid with zero layout shift | Full visibility without JS animation |
| 3. Community welcome (`RevealSection`) | Connect school district role and nearby `Arise Pre-School` | Viewport-triggered `y: 12 -> 0` (`240ms`, transform-only) via `IntersectionObserver` | `opacity: 1` at all times; immediate fallback if `IntersectionObserver` unavailable |
| 4. Quick journeys strip | Direct families to Academics, Admissions, Contact, and Portal | 4 pastel cards with hover arrow translate (`transform` only) | Immediate clickable links |

Performance budget: transform/opacity-only animations (`<= 240ms`), zero pinned scroll-hijacking, zero offscreen `requestAnimationFrame` loops, zero external video/3D payloads.

## Constraints, assumptions and open questions

- **No backend or database:** Applications and fee schedules remain offline/in-person at Stand No. 104 as specified.
- **Contact reconciliation (owner-confirmed):** Primary office phone updated to `+27 79 444 9380`; `blissmahlathi37@gmail.com` retained; legacy `0715231720` removed.
- **Unprovided items (deliberately not invented):**
  - Facebook page URL is not yet supplied, so copy references the school's Facebook page for general announcements without linking to a guessed URL.
  - Production domain is not yet supplied, so `sitemap.xml` and `<link rel="canonical">` await deployment configuration.
  - Exact tuition/registration Rand amounts, school crest artwork, term calendar, and educator names are not invented.

## Options and decision rationale

1. **Styling & animation approach:**
   - *Option A (rejected):* Keep hand-authored monolithic CSS file (`index.css`) without Tailwind or Motion.
   - *Option B (chosen, owner-approved):* Install Tailwind CSS v4 (`@tailwindcss/vite`) and `motion` (`motion/react`), preserving the existing baby-blue/pink/cream/ink palette tokens in `@theme` while adhering to `tailwind-setup`, `ui-standards`, and `animations`.
2. **Information architecture:**
   - *Option A (rejected):* Fold Academics and Admissions into `/about` and `/contact` only.
   - *Option B (chosen, owner-approved):* Add dedicated `/academics` and `/admissions` routes while keeping `/`, `/home`, `/about`, `/contact`, and `/auth` so parents can reach fees, CAPS phase details, and document checklists directly.
3. **Rendering mode (SEO trade-off):**
   - *Option A (chosen):* Keep the Vite React client-rendered SPA with static `index.html` metadata and `School` JSON-LD matching visible facts, plus per-route React 19 `<title>` tags.
   - *Option B (deferred):* Migrate to React Router framework mode or Next.js for per-route server-rendered HTML/OG tags once a production domain and hosting target are chosen.

## Concepts, types and boundaries

- `src/lib/school.ts`: Canonical readonly `schoolInfo` facts and `SchoolFact` typed entries.
- `src/lib/academics.ts`: `AcademicPhase` and `SchoolStat` readonly data for Grades R–7, CAPS curriculum, EMIS stats, and Arise Pre-School connection.
- `src/lib/admissions.ts`: `AdmissionDocument`, `AdmissionStep`, `FeePolicyPoint`, and pure helper `countCheckedDocuments(checkedIds, documents)`.
- `src/components/`: Shared layout (`SiteLayout`, `SiteHeader`, `SiteFooter`, `PageHero`, `RevealSection`, `RouteErrorPage`).
- `src/features/`: Route-owned page modules (`landing`, `home`, `academics`, `admissions`, `about`, `contact`, `auth`, `not-found`).
- `src/app/routes.tsx`: Owns URL-to-component mapping (`RouteObject[]`).

Architecture and trust-boundary diagrams live in [arise-website-architecture.md](../diagrams/arise-website-architecture.md).

## Threat model and failure cases

- **Spoofing / credential phishing:** Mitigated by keeping `/auth` strictly informational with zero inputs or password fields, and displaying an explicit notice that online sign-in is not live.
- **POPIA / accidental PII collection:** Mitigated by keeping the `/admissions` document checklist strictly boolean in-memory preparation state with an explicit notice that applications are submitted only in person at Stand No. 104.
- **XSS / untrusted URLs:** Mitigated by static JSX rendering (no `dangerouslySetInnerHTML`), strict typed constants, hardcoded `tel:`/`mailto:` links, and React Router catch-all `NotFoundPage` + `RouteErrorPage`.
- **Direct route refresh 404s:** Mitigated at hosting deployment time via SPA fallback configuration to `index.html` (documented in `docs/SETUP.md`).
- **Low-end mobile / reduced motion:** Mitigated via lightweight Tailwind CSS, transform/opacity-only motion, `<MotionConfig reducedMotion="user">`, and full readability if animation never runs.

## Phases, dependencies and maintenance

1. Update design, threat model, and architecture diagrams (`docs/design/`, `docs/diagrams/`).
2. Configure Tailwind CSS v4, Motion, strict TypeScript compiler flags, and SEO metadata/share card.
3. Implement domain modules (`src/lib/`), shared layout/UI components (`src/components/`), and all feature pages (`src/features/`).
4. Write unit and route integration tests (`src/app/routes.test.tsx`, `src/lib/admissions.test.ts`), then run `vitest`, `oxlint`, `tsc -b && vite build`, `scripts/gate.py`, `scripts/seo_check.py`, and `npm audit`.
5. Future phase (out of scope now): Configure domain `sitemap.xml` / canonical URLs, add verified Facebook page link, or migrate to prerendered SSR / authenticated parent portal once hosting and auth providers are selected.

Runtime dependencies: `react`, `react-dom`, `react-router`, `lucide-react`, `motion`, `tailwindcss`, `@tailwindcss/vite`. No database or server migrations exist; rollback is a source revision revert.
