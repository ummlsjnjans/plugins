# Start here — Relight 4.1.0

1. Obtain the full LazerRelightPortable_4.1.0_AllInOne.zip source archive from the originating ChatGPT conversation.
2. Extract it and read, in order: START_HERE.md, PORT_TO_TARGET_APP_PROMPT.md, FIDELITY_REPORT.md, BUILD_STATUS.txt, AGENT_HANDOFF.md.
3. Target editor: Eureka / KeyflawX, https://github.com/ummlsjnjans/eureka.
4. Verify Eureka's actual .kfpack importer and shader runtime. Do not assume effect suites support JNI, native libraries or AI model inference.
5. Keep the C++17 core/C ABI unless measurements justify a rewrite. Rust does not inherently speed up neural inference or GLES shaders.
6. Feed raw single-channel depth to the engine. Never feed a rainbow heat-map preview as depth. The intended diagnostic is grayscale (R=G=B; near white, far black by default).
7. Run the native and Kotlin tests, then build and test on an actual Android device. The desktop Mesa GLES check is not proof of Mali/Adreno compatibility.

The archive does not include ZipDepth model weights, an installable Eureka package, an APK, or physical-device test results.
