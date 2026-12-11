# Arise Website Architecture and Trust Boundaries

Scope: Client-rendered React/Vite web application for **Arise Independent English Medium** (DBE registered as **Arise English Medium**). Assumes no backend server, database, or live authentication provider in the current release.

## Navigation and parent journey flow

Question answered: How do visitors move from entry pages to Academics, Admissions preparation, Contact, or the Portal status page, and where does the online journey hand off to the physical school office?

```mermaid
flowchart TD
  Visitor["Parent or Community Visitor"] --> Landing["/ (Landing)"]
  Landing --> Home["/home (School Overview)"]
  Landing --> Academics["/academics (Grades R-7 CAPS & EMIS)"]
  Landing --> Admissions["/admissions (Fees & Document Checklist)"]
  Landing --> About["/about (School Story & Values)"]
  Landing --> Contact["/contact (Address, Hours & Phone)"]
  Landing --> Portal["/auth (Informational Portal Notice)"]
  Landing --> Missing["* (404 NotFoundPage)"]

  Admissions --> Checklist["In-memory Document Preparation Checklist (no PII)"]
  Checklist --> Office["In-person Application at Stand No. 104 (Mon-Fri 07:00-16:00)"]
  Contact --> Phone["Call +27 79 444 9380"]
  Contact --> Email["Email blissmahlathi37@gmail.com"]
  Contact --> Office
  Portal --> Notice["No Sign-In Live / No Credentials Collected"]
```

## Trust boundaries and data flow

Question answered: Where do untrusted inputs enter the browser app, and how are static school facts isolated from user-controlled state and offline school operations?

```mermaid
flowchart LR
  subgraph UntrustedClient["Browser Runtime (Untrusted Environment)"]
    URL["Untrusted Browser URL / Route Path"] --> Router["React Router 8 (routes.tsx + RouteErrorPage)"]
    Router --> Pages["Feature Pages (Landing, Home, Academics, Admissions, About, Contact, Auth)"]
    ChecklistState["Ephemeral React State (Set of document IDs only)"] --> AdmissionsUI["AdmissionsChecklist Component"]
  end

  subgraph ImmutableBundle["Static Frontend Data Modules (No Secrets / No PII)"]
    SchoolTS["src/lib/school.ts"]
    AcademicsTS["src/lib/academics.ts"]
    AdmissionsTS["src/lib/admissions.ts"]
  end

  subgraph ExternalBoundary["External Device & Physical Office Boundaries"]
    Dialer["Device Phone / Mail Client (tel:+27794449380, mailto:)"]
    SchoolOffice["Physical School Office (Stand No. 104, Petanenge Village)"]
  end

  SchoolTS --> Pages
  AcademicsTS --> Pages
  AdmissionsTS --> Pages
  Pages -->|"Hardcoded safe schemes"| Dialer
  AdmissionsUI -.->|"No network upload; parent visits in person"| SchoolOffice
```
