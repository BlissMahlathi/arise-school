---
name: ui-standards
description: Use for any user interface work: mobile-first full-width layouts, icons instead of emojis, accessible states.
---

# UI standards

- **No emojis anywhere** in code, UI text, comments or commit messages. Use icons (`lucide-react`). `gate.py` blocks emojis in code, HTML and CSS.
- **Mobile first:** unprefixed Tailwind classes are the phone layout; add `sm:`, `md:`, `lg:` for larger screens.
- **Full width:** pages use `w-full` and `min-h-dvh`; no fixed-width or narrow centred page container. Limit line length only inside long reading text.
- No horizontal scroll at 360 px. Check about 360, 768 and 1440 px.
- Touch targets at least 44 px.
- Icon-only buttons need an `aria-label`; decorative icons get `aria-hidden`.
- Handle loading, empty, error and success states.
- Semantic HTML, keyboard access, visible focus, readable contrast.
