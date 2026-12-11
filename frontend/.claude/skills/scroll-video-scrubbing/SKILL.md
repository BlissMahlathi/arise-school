---
name: scroll-video-scrubbing
description: Use when a video should scrub, play, pause or change state according to page scroll progress or a defined interaction position.
---

# Scroll-controlled video

Choose the interaction precisely. Scroll-scrubbing (frame/time follows scroll progress) differs from autoplay-on-entry and play-while-visible.

## Requirements

- Identify the video source, duration, aspect ratio, codec, resolution and licensing.
- Decide whether scroll progress maps to the full clip or a selected time range.
- Define behaviour on reverse scroll, quick scroll, pause, buffering and leaving the section.
- Provide a poster and meaningful fallback content.
- Keep captions/transcript or equivalent information for meaningful spoken content.

## Implementation guidance

- Use a pinned section and a timeline library such as GSAP ScrollTrigger when precise scrub control is required.
- Use Intersection Observer for simple play/pause-when-visible behaviour, not for frame-accurate scrubbing.
- Set `muted` and `playsInline` where appropriate for autoplay policies; never assume audible autoplay will work.
- For scrubbing, preload metadata and manage seeking carefully. Avoid assigning `currentTime` on every raw scroll event without throttling or a timeline mechanism.
- Consider a sequence of optimised frames when browser video seeking is too inconsistent for the desired effect.
- Use poster imagery, loading indicators and a non-video fallback.
- Respect reduced-motion preferences and data-saving constraints.

## Performance and accessibility

Use appropriately encoded and sized video, avoid loading several large clips at once, and pause media when it is no longer needed. Do not make essential information available only in the video. Test on mobile Safari, Android browsers and desktop browsers, including low bandwidth and autoplay restrictions.
