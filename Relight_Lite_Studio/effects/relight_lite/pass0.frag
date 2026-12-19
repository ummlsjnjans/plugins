#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform sampler2D uTexture;
uniform vec2 uTexelSize;
uniform float uAmount;
uniform float uRelief;
uniform float uLightX;
uniform float uLightY;
uniform float uLightZ;
uniform float uIntensity;
uniform float uAmbient;
uniform float uSpecular;
uniform float uGloss;
uniform float uRim;
uniform float uLightR;
uniform float uLightG;
uniform float uLightB;
varying vec2 vTex;

float sampleLuma(vec2 uv) {
    vec4 sampleColor = texture2D(uTexture, uv);
    float alpha = max(sampleColor.a, 0.0001);
    vec3 rgb = sampleColor.rgb / alpha;
    return dot(rgb, vec3(0.2126, 0.7152, 0.0722));
}

void main() {
    vec4 source = texture2D(uTexture, vTex);
    float alpha = source.a;
    if (alpha <= 0.0001) {
        gl_FragColor = vec4(0.0);
        return;
    }

    // The editor passes premultiplied input; do colour math in straight RGB.
    vec3 base = source.rgb / max(alpha, 0.0001);

    // Four neighbouring luminance samples create a lightweight pseudo-normal.
    // This is deliberately one pass: no neural inference, blur pyramid or extra FBO.
    vec2 texel = max(uTexelSize, vec2(0.000001));
    float leftLuma  = sampleLuma(vTex + vec2(-texel.x, 0.0));
    float rightLuma = sampleLuma(vTex + vec2( texel.x, 0.0));
    float upLuma    = sampleLuma(vTex + vec2(0.0, -texel.y));
    float downLuma  = sampleLuma(vTex + vec2(0.0,  texel.y));
    vec2 gradient = vec2(rightLuma - leftLuma, downLuma - upLuma);

    vec3 normal = normalize(vec3(-gradient * uRelief, 1.0));
    vec3 lightDirection = normalize(vec3(uLightX, uLightY, max(uLightZ, 0.05)));
    vec3 viewDirection = vec3(0.0, 0.0, 1.0);
    float diffuse = max(dot(normal, lightDirection), 0.0);
    float specPower = mix(8.0, 64.0, clamp(uGloss, 0.0, 1.0));
    float specular = pow(max(dot(reflect(-lightDirection, normal), viewDirection), 0.0), specPower) * uSpecular;
    float rim = pow(1.0 - max(dot(normal, viewDirection), 0.0), 2.0) * uRim;

    vec3 lightColor = vec3(uLightR, uLightG, uLightB);
    vec3 lit = base * (uAmbient + uIntensity * diffuse * lightColor);
    lit += lightColor * (specular + rim);

    vec3 resultRgb = mix(base, lit, clamp(uAmount, 0.0, 1.0));
    gl_FragColor = vec4(clamp(resultRgb, 0.0, 1.0) * alpha, alpha);
}
