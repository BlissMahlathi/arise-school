# Security review: Parents Portal (preview release)

Review date: 2026-12-06

## Checklist

| Status | Area | Evidence |
|---|---|---|
| PASS | User input and credentials | `/auth` (`frontend/src/features/auth/AuthPage.tsx`) previews Email Magic Link and Phone OTP channels using read-only tabs with zero `<input>` fields, no email/phone submission, and no password/OTP collection. |
| PASS | Personal data minimization (POPIA) | `/portal` (`frontend/src/features/portal/PortalPage.tsx`, `src/lib/portalData.ts`) uses strictly synthetic sample learner labels (`Sample Learner 1`, `Sample Learner 2`) and clearly marks all balances and term reports as preview data only. |
| PASS | Client-side injection | All ledger items, attendance figures, and CAPS notes render from typed readonly TypeScript structures via React JSX without `dangerouslySetInnerHTML`. |
| PASS | Search engine privacy | Both `/auth` and `/portal` emit `<meta name="robots" content="noindex, nofollow" />`. |
| PASS | Privileged data | No database credentials, service-role keys, or SMS/auth secrets exist in `frontend/`. |
| PENDING MANUAL RUN | Verification & gate | Run `npm test`, `npm run lint`, `npm run build`, and `python3 scripts/gate.py` after adding `src/lib/portal.ts`, `src/lib/portalData.ts`, `src/features/portal/`, and updated tests. |
| N/A | Live authentication & RLS | No live backend or auth session exists in Release 1. Live deployment must enforce server-side allowlist verification (office-registered guardian email/phone) and row-level ownership checks before exposing real learner records. |

## Findings

No client-side vulnerabilities were identified in the preview implementation. Live parent sign-in and learner data queries remain deferred until a backend/database and verified-guardian allowlist are connected.
