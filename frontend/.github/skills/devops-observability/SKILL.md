---
name: devops-observability
description: Use when preparing deployment, CI/CD, monitoring, operations, backups or production readiness.
---

# DevOps and observability

- Make builds reproducible and configuration environment-specific.
- Keep secrets out of source, images, logs and client bundles.
- Use least-privilege CI/CD identities and pin or verify dependencies appropriately.
- Add health/readiness checks that reflect real dependencies.
- Use structured logs, useful metrics and distributed traces where justified.
- Define alert thresholds around user impact, not noisy raw events.
- Document deployment, rollback, migration and incident procedures.
- Verify backups through restore tests; a successful backup job alone is insufficient.
- Define resource limits, scaling signals and cost monitoring.
- Separate development, staging and production environments.

Before release, verify build, tests, security checks, migrations, observability, rollback and ownership. Do not claim production readiness without evidence.
