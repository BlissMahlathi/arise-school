---
name: animations
description: Use when adding animation or transitions with Motion (formerly Framer Motion) or GSAP.
---

# Animations

| Need | Use |
|---|---|
| Component enter and exit, hover, layout, page transitions | Motion: `npm install motion`, import from `motion/react` |
| Timelines, scroll-driven sequences, complex SVG | GSAP: `npm install gsap @gsap/react`, use `useGSAP` |

- Never animate the same property of one element with both libraries.
- Respect reduced motion: `<MotionConfig reducedMotion="user">`; for GSAP use `gsap.matchMedia()`.
- Scope GSAP to a ref in `useGSAP` so it cleans up on unmount.
- Prefer `transform` and `opacity`; test on a low-end phone.
- Content must be readable and usable if animation never runs.
- Short UI transitions: about 150 to 300 ms.
