# Depth & Cutout Studio 1.0.0

An importable Eureka / KeyflawX effect suite for depth-map finishing and foreground cutout workflows.

## Install

Import `Depth_Cutout_Studio_1.0.0.kfpack` using Eureka's Effect Suites importer.

## Included effects

1. **Depth Map Polish** — near/far inversion, levels, gamma, contrast, edge-aware smoothing and detail recovery.
2. **Depth Range Matte** — isolate a depth interval and soften/invert the matte.
3. **Depth False-Color Preview** — grayscale, ocean, ember and thermal diagnostic palettes.
4. **Chroma Key Pro** — remove a consistent green/blue (or custom RGB) screen with tolerance, softness, edge choke/smoothing and despill.
5. **AI Matte Refine** — refine the alpha produced by Eureka's existing Roto/subject-selection workflow; contract/expand, feather, smooth, fine detail and despill.

## Correct workflow

- **Depth:** run Eureka's built-in Depth tool first, then apply Depth Map Polish / Depth Range Matte / Depth False-Color Preview to its depth result.
- **Natural background removal:** run Eureka's built-in Roto / subject-selection tool first to create an alpha matte, then apply AI Matte Refine.
- **Green/blue screen:** apply Chroma Key Pro directly to the image/video layer.

## Important limits

The `.kfpack` format provides effect metadata and GLSL fragment shaders. It does not itself execute TFLite/ONNX inference or generate an AI segmentation mask. This package deliberately reuses the editor's existing depth/Roto inference systems, so it adds no extra AI model or runtime download. AI Matte Refine expects a real input alpha; it will not invent a subject mask from a fully opaque layer.

Effects run on host image/video layers, so both still images and video clips can use them. Shader passes are lightweight, but total AI processing/export time depends on clip duration, frame rate, resolution and phone performance. No universal under-one-minute guarantee has been measured.

## Validation

The source project was checked for suite JSON/package structure, ZIP CRC, GLSL ES shader compile/link in headless Mesa GLES, and numeric depth/matte smoke tests. Eureka import and visual quality still need verification on the target phone.

## SHA-256

`da852abc978609e19edc760c2137f061fa0efc4c35dec16ca288b27688e71b71`

