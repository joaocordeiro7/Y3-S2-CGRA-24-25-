#ifdef GL_ES
precision mediump float;
#endif

uniform sampler2D textureH;
uniform sampler2D textureAlt;
uniform float blink; // 0.0 = H, 1.0 = UP ou DOWN

varying vec2 vTextureCoord;

void main() {
    vec4 colorH = texture2D(textureH, vTextureCoord);
    vec4 colorAlt = texture2D(textureAlt, vTextureCoord);
    gl_FragColor = mix(colorH, colorAlt, blink);
}