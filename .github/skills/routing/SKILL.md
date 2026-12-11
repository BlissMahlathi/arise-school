---
name: routing
description: Use when adding pages, navigation or React Router to a React app.
---

# Routing (React Router)

- Version 8: `npm install react-router`. `react-router-dom` was removed. Needs Node 22.22+ and React 19.2.7+.
- `RouterProvider` comes from `react-router/dom`; other APIs from `react-router`.
- Define routes in `src/app/routes.tsx`; one page component per feature folder.
- Always include a catch-all not-found route and an error element.
- Treat URL params and search params as untrusted: validate and type them.
- Lazy-load large pages.
- A hidden route is not security; the server must authorise.
- Test routes with `createMemoryRouter`.
- In an existing older project, check the installed version before changing imports.
