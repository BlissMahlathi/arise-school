---
name: seo
description: Use when building or changing any public web page, to make it findable and shareable: rendering choice, metadata, structure, speed and crawling.
---

# SEO

Applies to public pages only. Private dashboards and admin areas get `noindex` and real authentication.

## First: rendering
A plain Vite React app builds its content with JavaScript in the browser. For sites that depend on search traffic (shops, marketing, blogs, listings), ask the owner about prerendering, React Router framework mode or Next.js before building. Link-preview bots often do not run JavaScript.

## Every public page
- `<html lang>`, one unique `<title>` (about 60 characters), a meta description (about 150), viewport.
- One `<h1>`, ordered headings, semantic elements, descriptive link text.
- Real URLs per page; navigation uses links, not click handlers. Unknown pages should return a 404 status on the server.
- Images: meaningful `alt` (empty if decorative), width and height, compressed, lazy-load below the fold.
- Canonical URL and Open Graph tags (title, description, image, URL).
- In React 19, `<title>` and `<meta>` can be written inside the page component. Do not duplicate tags already in `index.html`.

## Site
- `robots.txt` and `sitemap.xml` in `public/`, using the real domain.
- JSON-LD structured data only for facts visible on the page. Never invent reviews or ratings.
- HTTPS.

## Speed (Core Web Vitals targets)
LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less. Test on a phone profile; watch bundle size and animation cost.

## Check
`npm run build`, then `python3 scripts/seo_check.py frontend/dist`. Also run Lighthouse in the browser. Report results; never promise rankings. No keyword stuffing or hidden text.
