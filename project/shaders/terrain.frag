#ifdef GL_ES
precision mediump float;
#endif

varying vec2 vTextureCoord;

uniform sampler2D uGrassTexture;
uniform sampler2D uWaterTexture;
uniform sampler2D uMaskTexture;

void main() {
    float maskValue = texture2D(uMaskTexture, vTextureCoord).r;

    vec4 color;
    if(maskValue > 0.05) {
        color = texture2D(uWaterTexture, vTextureCoord);
    } else {
        color = texture2D(uGrassTexture, vTextureCoord);
    }
    gl_FragColor = vec4(color.rgb * 0.7, color.a);
}