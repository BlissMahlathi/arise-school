# Parents Portal Architecture, Auth Boundary & Phase 2 Data Model

Scope: Release 1 preview UI (`/auth`, `/portal`) and the planned Phase 2 server-enforced architecture for office-verified **Email Magic Link** and **Phone OTP** access.

## Release 1 preview flow and trust boundary

Question answered: How does a visitor preview the portal today without crossing into real authentication or submitting personal data?

```mermaid
flowchart TD
  Header["SiteHeader / Landing Card"] --> Auth["/auth (Sign-In Preview, noindex)"]
  Auth --> Tabs["Channel Preview Tabs: Email Magic Link | Phone OTP (no inputs)"]
  Auth -->|"Click Open Preview"| Portal["/portal (Parents Portal Preview, noindex)"]
  Portal --> Switcher["Sample Learner Switcher (Sample Learner 1 / 2)"]
  Switcher --> Fees["FeeStatementPanel (Static Sample ZAR Ledger)"]
  Switcher --> Academics["AcademicReportPanel (Sample CAPS Reports & Attendance)"]
  Portal -.->|"Real enquiries & guardian verification"| Office["Physical School Office (Stand No. 104, +27 79 444 9380)"]
```

## Planned Phase 2 verified-contact auth boundary (not yet implemented)

Question answered: When backend authentication is added, how are unverified strangers blocked from reading learner records?

```mermaid
sequenceDiagram
  actor Guardian as Parent / Guardian
  participant UI as Portal Client (/auth, /portal)
  participant AuthSvc as Auth Service (Rate-Limited OTP / Magic Link)
  participant DB as Postgres / RLS (Office-Verified Allowlist)

  Guardian->>UI: Request Email Magic Link or Phone OTP
  UI->>AuthSvc: Submit email or phone number
  AuthSvc->>DB: Check guardians table (registered by Stand No. 104 office)
  alt Contact not verified by school office
    DB-->>AuthSvc: No verified guardian record
    AuthSvc-->>UI: Generic safe response (no learner link granted)
  else Contact matches office-verified guardian
    AuthSvc-->>Guardian: Send one-time Magic Link or SMS OTP
    Guardian->>AuthSvc: Verify token / OTP
    AuthSvc-->>UI: Short-lived authenticated session
    UI->>DB: Fetch fees & CAPS reports (enforced by guardian_learner_links)
    DB-->>UI: Return only linked learner records
  end
```

## Planned Phase 2 relational entity model (blueprint only)

Question answered: What entities and ownership links separate one family's fee and academic records from another's?

```mermaid
erDiagram
  GUARDIANS ||--o{ GUARDIAN_LEARNER_LINKS : "verified_by_office"
  LEARNERS ||--o{ GUARDIAN_LEARNER_LINKS : "linked_to"
  LEARNERS ||--o{ FEE_LEDGER_ENTRIES : "billed_for"
  LEARNERS ||--o{ CAPS_TERM_REPORTS : "assessed_in"
  CAPS_TERM_REPORTS ||--o{ CAPS_SUBJECT_SCORES : "contains"
  LEARNERS ||--o{ ATTENDANCE_SUMMARIES : "tracks"

  GUARDIANS {
    uuid id PK
    text full_name
    text verified_email
    text verified_phone
    boolean office_verified
  }
  LEARNERS {
    uuid id PK
    text learner_code
    text grade_label
    text phase_name
    boolean active
  }
  GUARDIAN_LEARNER_LINKS {
    uuid guardian_id FK
    uuid learner_id FK
    text relationship
  }
  FEE_LEDGER_ENTRIES {
    uuid id PK
    uuid learner_id FK
    text category
    text status
    integer amount_cents
  }
  CAPS_TERM_REPORTS {
    uuid id PK
    uuid learner_id FK
    integer term_number
    integer academic_year
  }
```
