---
name: web-motion-performance
description: Use when implementing or reviewing animation-heavy websites, 3D scenes, video interactions or complex scroll experiences.
---

# Web motion performance

Motion must remain smooth without compromising content, battery, accessibility or responsiveness.

- Prefer transform and opacity for frequently animated DOM elements.
- Avoid animating layout-heavy properties such as width, height, top and left when a transform can achieve the same result.
- Use `will-change` sparingly and remove it when no longer needed.
- Avoid long-running animation loops when scenes are offscreen or the document is hidden.
- Lazy-load below-the-fold models, textures and video; show stable placeholders.
- Compress and right-size images, textures, meshes and video.
- Use Intersection Observer to pause or activate offscreen work.
- Keep event handlers lightweight and batch visual updates with requestAnimationFrame when needed.
- Avoid excessive simultaneous pinned sections, filters, blur effects and large transparent layers.
- Profile with browser performance tools on representative low-end mobile hardware.

Measure real outcomes: Largest Contentful Paint, Interaction to Next Paint, Cumulative Layout Shift, frame pacing, memory and media load behaviour. Do not claim performance improvements without measurements.
