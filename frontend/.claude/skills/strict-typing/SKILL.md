---
name: strict-typing
description: Use whenever writing or reviewing code, to enforce strict explicit types with no any or other escape hatches.
---

# Strict typing

TypeScript: apply `templates/tsconfig.strict.json` (in Vite projects, to `tsconfig.app.json`). Vite React apps lint with oxlint using `templates/react/oxlintrc.json`. Use `templates/eslint.config.mjs` only where the installed TypeScript is supported by typescript-eslint (below 6.1 as of December 2026).

Banned: `any`, `as any`, `@ts-ignore`, `@ts-nocheck`, non-null `!`, `Function`, `{}` as a type, unchecked `as` casts, disabling lint rules to pass.

Required:
- Explicit parameter and return types on exported functions.
- `unknown` for outside data, then validate (for example with zod) and infer the type.
- Discriminated unions for states; exhaustive `switch` with a `never` check.
- Distinct ID types where mixing them up is dangerous.
- Database types generated from the schema (Supabase: `npx supabase gen types typescript --local`).

Other languages: Python uses full hints and `mypy --strict`, no `Any`. Rust has no `unwrap()` outside tests.

If a third-party library forces a loose type, contain it in one adapter file, validate at runtime, and document it in the PR.

Proof: the type check and lint pass (`npm run build` and `npm run lint` in Vite projects).
