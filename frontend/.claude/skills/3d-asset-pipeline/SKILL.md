---
name: 3d-asset-pipeline
description: Use when importing, preparing, generating, converting or optimising 3D meshes and related assets for an application or website.
---

# 3D asset pipeline

Treat meshes and textures as production assets with measurable technical requirements.

## Intake

For each asset, record:
- Source, author, licence and permitted use.
- File format and intended target engine.
- Units, scale, orientation and pivot/origin.
- Polygon/vertex count, materials, UV maps and texture dimensions.
- Rig, skeleton and animation clips, if present.
- Required variants, level of detail and target devices.

## When assets are supplied

Inspect before modifying. Preserve an untouched source copy. Check missing textures, broken materials, normals, non-manifold geometry, excessive geometry, bad pivots, unsupported features and animation compatibility.

## When assets may be AI-generated

- Identify a suitable image-to-3D, text-to-3D or 3D-generation tool that is actually available.
- Establish reference images, shape requirements, style, scale and output format.
- Generate a draft, then inspect and clean it in a suitable 3D tool.
- Do not assume generated topology, UVs, rigging, textures or dimensions are production-ready.
- Keep provenance and licensing information with the asset.
- If no generation tool is available, offer procedural geometry or an asset-generation brief rather than claiming to have produced a mesh.

## Optimisation and delivery

Prefer glTF/GLB for web delivery when supported. Consider mesh compression, texture compression, mipmaps, texture atlases, LODs and separate loading of optional assets. Preserve a high-quality source and export optimised runtime variants.

Document expected dimensions, file size, texture budget, polygon budget, dependencies and validation results. Test the exported asset in the actual target runtime.
