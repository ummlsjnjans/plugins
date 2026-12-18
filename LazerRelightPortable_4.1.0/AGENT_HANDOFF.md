# Agent handoff — Eureka Relight integration

## Goal
Integrate the clean-room Lazer Relight Portable 4.1.0 engine directly into Eureka / KeyflawX as an in-editor effect. Do not create a separate editor app.

## Inspect first
- Repository: https://github.com/ummlsjnjans/eureka
- Examine the actual .kfpack suite importer, suite.json schema, shader.glsl execution model, effect catalogue, render lifecycle and keyframe parameter binding.
- Determine whether a suite can execute multiple passes, access depth textures, use model inference, call JNI/native code and retain cached frame maps.
- Confirm target APK version and package/signature compatibility before patching.

## Integration strategy
1. First prove a minimal .kfpack effect imports and renders in Eureka.
2. Map the portable parameter model to the suite schema: five lights, type, position, height, intensity, tint, colour amount, range, spread, blend, Realistic/Anime, map selection, relief/detail/smooth, black/white/gamma/flatten, specular/gloss, ambient, cast shadows/softness, AO/radius, bounce, rim/width/colour, matte controls and mix.
3. Implement the light overlay UI and keyframe-compatible parameter serialization using the host's real APIs.
4. Connect GPU render passes in the editor's GL lifecycle. Preserve source alpha, orientation, colour space and host state.
5. Connect native depth inference only through a verified host mechanism. If .kfpack cannot load native code or ONNX, build a supported companion/host integration rather than pretending shader code can run an AI model.
6. Cache prepared maps by frame ID + model revision + map-settings revision. Light/tint/shading changes must not rerun depth inference.
7. Preview may use smaller depth inputs and bounded reuse. Final export must recompute depth for every frame.
8. Add compatibility tests and benchmark on the target phone.

## Correctness and honesty
- Depth visualization must be monochrome; don't mistake false-colour model demo images for scalar depth.
- ONNX output may be NCHW or NHWC; inspect graph shape and names.
- Crop letterbox padding before normalization.
- Keep one ONNX session resident on weak phones.
- Validate GLES texture/FBO formats with fallback, and test on target hardware.
- Do not claim vendor pixel parity or 100x speedup without paired render and device benchmarks.

## Source archive
The full source archive is named LazerRelightPortable_4.1.0_AllInOne.zip in the originating conversation. This GitHub folder is the integration handoff, not a mirror of that ZIP's source tree.
