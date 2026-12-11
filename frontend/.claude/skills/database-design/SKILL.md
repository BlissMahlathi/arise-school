---
name: database-design
description: Use when choosing a database, designing or changing a schema, or giving any client access to data.
---

# Database design

| Scope | Choose |
|---|---|
| Local, single user, prototype, offline | SQLite |
| Web or mobile app needing auth, storage, realtime quickly | Supabase (Postgres) |
| Own backend, relational data, transactions | PostgreSQL |
| Document-shaped data with varying structure | MongoDB |
| Existing system or client requires another SQL engine | That engine; record why |

Default to relational. Explain the choice and ask the owner before adopting it.

`docs/DATABASE.md` must hold: choice and reason, mermaid `erDiagram`, every table and column with plain-language meaning, relationships, indexes, access matrix (role x table x action).

**Strict client access**
- Deny by default.
- Clients reach data through the backend. Direct Supabase access is allowed only with Row Level Security on every exposed table and tested policies.
- The Supabase service-role or secret key stays on the server only.
- Postgres/SQL: the app uses a least-privilege role, never the superuser.
- MongoDB: authentication on, schema validation, per-user filters set on the server.
- SQLite: never shipped to or served from a public web folder.
- Return only needed fields.

Changes go through versioned migrations with a rollback note. Back up before destructive changes and get approval. Test that user A cannot read or change user B's rows.
