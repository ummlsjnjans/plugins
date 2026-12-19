# Relight Lite Studio 1.0.0

A compact KeyflawX/Eureka API 1 plugin for a fast, single-pass 2.5D relighting treatment on image and video layers.

## Install

1. Download `Relight_Lite_Studio_1.0.0.kfplug`.
2. In KeyflawX/Eureka, open **Settings → Plugins → Install from file**.
3. Select the `.kfplug` package.
4. Add **Relight Lite** from the Plugin shelf in the effect library.

The effect has 13 controls and three starting looks: Soft Studio, Dramatic and Warm Window.

## What the effect does

It estimates a local pseudo-normal from four neighbouring luminance samples, then applies a directional diffuse contribution with ambient fill, specular and rim controls. The shader runs in one GPU pass, with no neural inference or extra blur pyramid. It keeps premultiplied alpha intact and is intended for both still-image and video layers.

## Important quality boundary

This is a clean-room 2.5D luminance-based relight, not a depth-aware reconstruction of true scene geometry and not a pixel-identical port of the proprietary Lazer Relight product. Its shape cues come from image luminance, so flat or low-contrast subjects may not respond like a real depth/normal map.

## Performance boundary

The effect uses one pass and five texture reads per output pixel (centre + four neighbours). That is intentionally small, but actual frame time depends on resolution, other active effects, thermal state and GPU. The phone's Mali-G52 has not yet been benchmarked. The app's plugin installer itself test-renders shaders and warns about expensive effects; measure playback/export on the target device before treating it as real-time at every resolution.

## Source layout

- `manifest.json` — plugin metadata
- `effects/relight_lite/effect.json` — UI controls and presets
- `effects/relight_lite/pass0.frag` — GLSL ES 1.00 fragment shader
- `LICENSE.txt` — MIT license
- `build_plugin.py` — reproducible package builder and schema checks
- `validate_gl.py` — headless GLES2 compile/link check
