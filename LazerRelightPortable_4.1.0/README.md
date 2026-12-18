# Lazer Relight Portable 4.1.0

Clean-room portable relighting engine intended for integration into Eureka / KeyflawX as an in-editor effect suite—not as a separate editing app.

## Package contents (source archive manifest)
- C++17 CPU reference core and C ABI
- Android JNI bridge and Kotlin integration samples
- OpenGL ES 3.0 renderer orchestration and nine shader programs
- ONNX depth-provider adapters, grayscale depth visualization, adaptive preview scheduler and prepared-map cache
- Native/Kotlin tests, EGL/GLES shader validation scripts, model export helpers and handoff documentation

## Integration target
The intended host is https://github.com/ummlsjnjans/eureka. The preferred integration is a Eureka .kfpack effect suite if the host's suite importer can express the required controls and shader passes. AI inference/native model work may require a companion native module or a host-supported extension path. Do not assume a .kfpack can load native libraries or run ONNX itself; verify the importer/runtime boundary first.

## Important status
This repository currently contains the project documentation and integration handoff. The 4.1.0 ZIP binary is NOT mirrored in this repository yet because the connected GitHub write interface used here cannot upload the materialized ZIP as a binary asset. The original chat attachment remains the source archive. Do not treat this documentation folder as the complete source code.

## Fidelity boundary
This is a clean-room implementation, not the original vendor source and not guaranteed pixel-identical. Original encrypted models and exact proprietary preset values are unavailable. ZipDepth model weights are not bundled.
