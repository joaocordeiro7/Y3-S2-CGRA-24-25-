#ifdef GL_ES
precision highp float;
#endif

varying vec2 vTextureCoord;

uniform sampler2D uSampler;
uniform float timeFactor;
uniform float randomOffset;

void main() {
    vec2 texCoord = vTextureCoord;

    // Animate texture coordinates
    texCoord.y += timeFactor * 0.5 + sin(randomOffset) * 0.2;
    texCoord.x += sin(timeFactor * 2.0 + randomOffset) * 0.1;

    vec4 color = texture2D(uSampler, texCoord);

    gl_FragColor = color;
}