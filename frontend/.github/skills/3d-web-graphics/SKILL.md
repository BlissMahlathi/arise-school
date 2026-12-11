---
name: 3d-web-graphics
description: Use when creating browser-based 3D scenes, interactive product visualisations, immersive environments or WebGL experiences.
---

# 3D web graphics

Build 3D experiences deliberately, with a clear purpose, graceful fallback and performance budget.

## Choose the right approach

- Use CSS 3D for simple perspective, card flips and lightweight transforms.
- Use Three.js or React Three Fiber for interactive WebGL scenes in React.
- Consider Babylon.js where its engine features and tooling fit the project.
- Avoid a 3D engine when a normal DOM/CSS implementation is simpler and more accessible.

## Asset workflow

First inspect supplied assets: format, dimensions, polygon count, materials, texture sizes, animation clips, licensing and intended use. Common web formats include glTF/GLB. Do not assume an asset is optimised because it loads successfully.

If no asset is supplied:
1. Decide whether procedural geometry, code-generated shapes or an external 3D-generation tool is appropriate.
2. Check whether an available connected model/tool can generate a mesh. Do not claim that the coding model itself generated a mesh unless it actually did.
3. If generation is unavailable, create a clearly labelled procedural placeholder or provide a precise asset brief for a 3D artist/tool.
4. Validate generated geometry, topology, scale, UVs, normals, materials, rigging and licensing before production use.

## Scene engineering

- Define camera, lighting, environment, coordinate conventions and interaction model.
- Load assets asynchronously and show loading/error states.
- Dispose geometries, materials, textures and renderers when no longer needed.
- Avoid unnecessary draw calls, excessive lights, large textures and high polygon counts.
- Use instancing, level of detail, compressed textures and mesh compression where appropriate.
- Consider reduced motion, keyboard access, touch interaction and non-WebGL fallbacks.
- Pause or reduce rendering when the scene is offscreen or the page is hidden.

## Verification

Test on representative mobile and desktop hardware. Measure frame rate, memory, load time and interaction latency. Check WebGL failure, context loss, slow networks, reduced-motion settings and fallback rendering. Never make a decorative 3D scene block access to core content.
