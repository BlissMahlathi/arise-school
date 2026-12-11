---
name: tailwind-setup
description: Use when installing or configuring Tailwind CSS in Vite, Next.js, TanStack Start, Angular or plain HTML projects.
---

# Tailwind CSS setup (v4)

Pick one method. Confirm against the current official docs if a command fails.

## Vite (React, SvelteKit, React Router, Nuxt, SolidJS, Laravel)
`npm install tailwindcss @tailwindcss/vite`
```ts
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({ plugins: [tailwindcss()] });
```
Keep the plugins the generator already added (for React, `react()`).
CSS: `@import "tailwindcss";`

## Next.js, Angular (PostCSS)
New Next.js app: `npx create-next-app@latest ./ --typescript --eslint --app`
`npm install tailwindcss @tailwindcss/postcss postcss`
`postcss.config.mjs`:
```js
const config = { plugins: { "@tailwindcss/postcss": {} } };
export default config;
```
CSS (`app/globals.css` in Next.js): `@import "tailwindcss";`
Angular reads `.postcssrc.json` instead; check its Tailwind guide.

## TanStack Start
`npm create start-app@latest`, then install as for Vite.
```ts
plugins: [tailwindcss(), tanstackStart(), tsConfigPaths()],
```
CSS in `src/styles.css`; in `src/routes/__root.tsx` import `../styles.css?url` and add it to `head().links` as a stylesheet.

## No framework (CLI)
`npm install tailwindcss @tailwindcss/cli`
`npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch`
Link `output.css` in the HTML head.

After any method: build, and check one utility class actually applies.
