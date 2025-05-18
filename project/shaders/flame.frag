#ifdef GL_ES
precision highp float;
#endif

varying vec2 vTextureCoord;

uniform sampler2D uSampler;
uniform float timeFactor;

void main() {
    vec2 distortedCoords = vTextureCoord;

    // Mais distorção tipo calor
    distortedCoords.y += sin(vTextureCoord.x * 10.0 + timeFactor * 2.5) * 0.05;
    distortedCoords.x += cos(vTextureCoord.y * 8.0 + timeFactor * 1.7) * 0.04;

    vec4 color = texture2D(uSampler, distortedCoords);
    
    float intensity = 1.0 + sin(timeFactor * 5.0) * 0.25;
    color.rgb *= intensity;

    gl_FragColor = color;
}