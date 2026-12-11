# Security review: Arise school website

Review date: 2026-12-06

## Checklist

| Status | Area | Evidence |
|---|---|---|
| PASS | User input and credentials | `/auth` (`frontend/src/features/auth/AuthPage.tsx`, lines 1-67) renders an informational notice with zero `<input>` or password fields. `/admissions` (`frontend/src/features/admissions/AdmissionChecklist.tsx`, lines 1-98) keeps only transient boolean document IDs in memory and collects no PII. |
| PASS | Client-side injection | All pages render typed React JSX from static readonly constants (`frontend/src/lib/school.ts`, `academics.ts`, `admissions.ts`); zero `dangerouslySetInnerHTML`, `eval`, or unvalidated `href` schemes. |
| PASS | Privileged data | No database, API keys, `VITE_*` secrets, or privileged credentials exist in `frontend/`. |
| PASS | Personal data minimization (POPIA) | Required admission documents (birth certificate, parent IDs, proof of residence, school report, Road-to-Health card) are handled solely in person at Stand No. 104, not uploaded or stored in the browser. |
| PASS | Project gate | `python3 scripts/gate.py` passed across 26 files (`Gate passed (26 files).`). |
| PASS | Dependency audit | `npm audit` reported `found 0 vulnerabilities` in `frontend/`. |
| N/A | Authentication and authorization | No account system or protected data exists; `/auth` is explicitly an informational status route and not a security boundary. |
| N/A | Server validation, CSRF, CORS, rate limits, database access | Client-rendered static SPA with no backend server or database. |

## Findings

No client-side security vulnerabilities were identified in the implemented frontend (`frontend/src/`). All phone (`+27 79 444 9380`) and email (`blissmahlathi37@gmail.com`) contact links are owner-confirmed public school contact details.

## Limitations

- The site must not collect learner or parent personal records, admission document scans, or portal credentials until a secure backend, authentication provider, and POPIA-compliant transport/storage controls are implemented.
- The eventual hosting platform must enforce HTTPS and configure SPA route fallback to `index.html` for `/home`, `/academics`, `/admissions`, `/about`, `/contact`, and `/auth`.
