---
name: pointer-interactive-motion
description: Use when objects, scenes, video or interface elements respond to pointer position, hover, drag or device orientation.
---

# Pointer-interactive motion

Create interactions that feel responsive without making the interface difficult to use.

## Interaction patterns

- Pointer parallax and depth response.
- Hover-based 3D object rotation or material changes.
- Cursor-following highlights and spotlight effects.
- Drag-to-rotate product previews.
- Pointer-position-driven camera or scene movement.
- Optional pointer-controlled video or animation state.

## Engineering rules

1. Define the interaction target, input range, sensitivity and reset behaviour.
2. Use pointer events and handle pointer capture for drag interactions.
3. Support touch and keyboard alternatives; hover must not be the only way to access content.
4. Clamp input values and avoid excessive movement that can cause discomfort.
5. Smooth motion with a controlled interpolation or animation loop rather than creating a new animation on every event.
6. Avoid expensive layout reads/writes in pointer handlers; prefer transforms and requestAnimationFrame-based updates where appropriate.
7. Respect `prefers-reduced-motion` and provide a static state.
8. Clean up listeners and animation loops.

Do not assume a mouse exists. Test mouse, trackpad, touch, keyboard, stylus where relevant and high-DPI screens.
