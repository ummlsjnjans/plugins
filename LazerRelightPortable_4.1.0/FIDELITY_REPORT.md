# Fidelity and verification boundary

This is a feature-contract comparison for a clean-room implementation, not pixel-perfect reverse engineering.

| Feature family | Portable project |
|---|---|
| Up to five independent Point/Sun lights | Control model implemented |
| Ten named lighting looks | Original approximate preset values |
| Realistic / Anime modes | Algorithmic approximations |
| Depth matte and diagnostic views | Implemented with approximate depth-derived maps |
| Normals, AO, shadows, bounce | Algorithmic approximations |
| Specular, gloss, rim, ambient, blend modes | Parameter/control families implemented |
| Mix and alpha preservation | Included in native renderer |
| Keyframes | Requires target editor timeline binding |
| Original vendor AI models and exact preset constants | Not included / unavailable |

## Depth-map colour
The intended depth diagnostic is black-and-white, not a rainbow heat map: each output pixel has equal R, G and B. Near is white and far is black by default. Always feed raw single-channel model output to the adapter, never a colorized preview.

## Reported checks in the 4.1.0 package
- C++ Release/Debug/static and native regression tests
- Kotlin self-tests for depth tools, scheduler, GLES upload and presets
- JNI syntax check
- Headless Mesa EGL/GLES shader compile/link and grayscale diagnostic execution

## Not verified
- Android NDK/Gradle APK build
- Actual Eureka suite import/render integration
- ONNX model inference using downloaded ZipDepth weights
- Mali/Adreno hardware behaviour
- Performance, thermals and video export on the target handset
- Pixel-identical output to the vendor plugin

The portable source ZIP has not been binary-uploaded into this GitHub repository yet. These documents are not a substitute for the source archive.
