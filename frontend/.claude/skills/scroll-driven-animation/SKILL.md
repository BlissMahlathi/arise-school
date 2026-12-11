---
name: scroll-driven-animation
description: Use when implementing scroll-triggered, scroll-linked, pinned, parallax or narrative animations on a website.
---

# Scroll-driven animation

Use scroll motion to communicate hierarchy, progression or spatial relationships—not merely to decorate every section.

## Select the technique

- CSS scroll-driven animations (`scroll-timeline`, `view-timeline`) for suitable progressive-enhancement effects where browser support meets requirements.
- Intersection Observer for entering/leaving viewport triggers and lazy activation.
- GSAP ScrollTrigger for complex timelines, pinning, scrubbing and coordinated sequences.
- Framer Motion / Motion for React-oriented viewport and scroll values.
- Native CSS transitions for simple state changes.

Do not add multiple animation libraries without a clear reason.

## Design and implementation

1. Define the narrative purpose and the start/end states.
2. Decide whether motion is scroll-triggered (starts on entering view) or scroll-linked (progress follows scroll position).
3. Specify trigger boundaries, duration/progress mapping, pin behaviour and reverse-scroll behaviour.
4. Keep content understandable if animation fails or is disabled.
5. Avoid hijacking normal page scrolling. Pinned sections must have a clear exit and must not trap users.
6. Avoid layout shifts; reserve media dimensions and use transforms/opacity where practical.
7. Coordinate timelines and clean up listeners, observers and animation contexts on unmount.
8. Ensure touch, trackpad, keyboard and reduced-motion behaviour are considered.

## Verification

Test fast and slow scrolling, reverse scrolling, resize, orientation changes, browser zoom, mobile touch, reduced motion and low-powered devices. Check that headings, links and essential content remain accessible and that scroll position remains predictable.
