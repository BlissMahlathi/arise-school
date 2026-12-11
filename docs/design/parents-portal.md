# Parents Portal (Preview Release & Verification Blueprint)

## Problem and intended outcomes

Parents and guardians at **Arise Independent English Medium** (DBE registered as **Arise English Medium**) need a dedicated portal experience to review **independent tuition and registration fee statements** and **Grades R–7 CAPS term reports and attendance summaries**. Because the project currently runs without a live backend, database, or SMS/email OTP provider, Release 1 delivers an interactive, clearly labelled **demo preview UI** (`/auth` and `/portal`) alongside the security and database blueprint for Phase 2 live integration.

Release 1 is complete when:
- `/auth` explains the planned **office-verified Email Magic Link / Phone OTP** login model without collecting real credentials, phone numbers, emails, or OTP codes.
- `/portal` renders a clearly marked **Sample Preview** with learner switching, interactive fee statement filtering and balance totals, CAPS Grades R–7 term reports (including an unpublished-term empty state), and attendance percentages.
- Both `/auth` and `/portal` carry `<meta name="robots" content="noindex, nofollow" />` and remain accessible at `360px`, `768px`, and `1440px` without horizontal overflow.
- Tests cover pure fee/attendance/CAPS helpers, `/auth` verification channel preview tabs, and `/portal` learner/filter/term interactions.

## Stakeholders and user journeys

- **Verified Parents & Guardians (Phase 2 target) / Reviewers (Release 1):**
  1. Open `/auth` from the header or landing quick card.
  2. Review how office-verified **Email Magic Link** or **Phone OTP** access works (`Stand No. 104` pre-registration boundary).
  3. Enter `/portal` to preview **Fee Statements** (tuition, registration, payments, remaining balance) and **CAPS Term Reports & Attendance**.
- **School Office Administrators:**
  - Verify parent/guardian identities and contact details in person at Stand No. 104 before enabling live portal access in Phase 2.

## Constraints, assumptions and open questions

- **No live backend or persistence in Release 1:** All learner profiles, ZAR fee ledger figures, attendance counts, and CAPS scores shown on `/portal` are synthetic sample data labelled `(Sample)` so no real child records are exposed or implied.
- **Independent school fees:** Sample fee entries illustrate independent tuition and registration billing rather than public school quintile exemptions; real fee schedules are obtained directly from the school office.
- **Costly-to-reverse choices deferred until Phase 2:** Choosing the live provider (e.g., Supabase Auth + Postgres RLS vs custom API + PostgreSQL + SMS OTP gateway) remains explicitly open until the school office is ready to onboard parent records.

## Options and decision rationale

1. **Client-side fake password login vs honest preview + office-verified OTP blueprint (chosen):**
   - *Rejected:* Rendering an active email/OTP input form that appears to authenticate or saves fake tokens in `localStorage`. That violates POPIA data minimization and creates a spoofing risk.
   - *Chosen:* `/auth` presents read-only channel preview tabs (Email Magic Link vs Phone OTP) with zero PII inputs and links directly to the labelled `/portal` preview.
2. **Sample data design:**
   - *Chosen:* Synthetic labels (`Sample Learner 1`, `Sample Learner 2`) in static readonly TypeScript data (`src/lib/portal.ts`), paired with pure integer-cent fee helpers to eliminate floating-point rounding drift.

## Main concepts, types and boundaries

- `src/lib/portal.ts`: Owns `AuthChannel`, `FeeCategory`, `FeeFilter`, `FeeEntryStatus`, `CapsAchievementLevel`, `PortalLearnerProfile`, `samplePortalLearners`, `filterFeeEntries`, `calculateFeeSummary`, `formatZarFromCents`, `calculateAttendanceRate`, and `describeCapsLevel`.
- `src/features/auth/AuthPage.tsx`: Owns the `/auth` verification preview tabs and entry link into `/portal`.
- `src/features/portal/`:
  - `PortalPage.tsx`: Owns `/portal` learner selection, `noindex` metadata, and layout orchestration.
  - `PortalBanner.tsx`: Unmistakable sample-data disclaimer banner.
  - `FeeStatementPanel.tsx`: Independent fee summary cards, category filters, and mobile/desktop ledger views.
  - `AcademicReportPanel.tsx`: Term switcher, CAPS subject levels/notes, attendance summary, and unpublished-term empty state.

Architecture, verification flow, and Phase 2 relational ERD live in [parents-portal-architecture.md](../diagrams/parents-portal-architecture.md).

## Threat model and failure cases

- **Spoofing / accidental PII entry on preview:** Mitigated by eliminating real text/email/phone/OTP `<input>` controls on `/auth` and displaying an explicit non-production banner on every portal view.
- **Search indexing of private portal UI (`seo`):** Mitigated by emitting `<meta name="robots" content="noindex, nofollow" />` on `/auth` and `/portal` and omitting both routes from any future public `sitemap.xml`.
- **Phase 2 unauthorized cross-family data access (Elevation of Privilege / Information Disclosure):** In Phase 2, magic link / phone OTP must only issue sessions to pre-registered guardian contacts linked via `guardian_learner_links`, enforced server-side with Row-Level Security (`auth.uid()` ownership check) or API middleware — never via client route guards.
- **Empty / edge data cases:** Handled explicitly via empty term reports (`Term 4` unpublished state), `0` school-day guard in `calculateAttendanceRate`, empty filter state in `FeeStatementPanel`, and integer-cent math in `calculateFeeSummary`.

## Phases and maintenance

1. **Release 1 (current):** Interactive UI preview (`/auth` and `/portal`), pure helpers, strict typing, and Vitest coverage.
2. **Phase 2 (future, requires backend & owner approval):** Provision relational schema (Supabase Postgres or Node + PostgreSQL), enable office-verified guardian allowlist + Email Magic Link / Phone OTP rate-limited auth, replace `samplePortalLearners` calls with authenticated server endpoints, and record `docs/DATABASE.md`.

Rollback of Release 1 is reverting the `/portal`, `/auth`, and `src/lib/portal.ts` source edits; no database state exists.
