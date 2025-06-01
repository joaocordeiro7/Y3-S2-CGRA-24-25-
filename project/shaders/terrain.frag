#ifdef GL_ES
precision mediump float;
#endif

varying vec2 vTextureCoord;

uniform sampler2D uGrassTexture;
uniform sampler2D uWaterTexture;
uniform sampler2D uMaskTexture;

void main() {
    float maskValue = texture2D(uMaskTexture, vTextureCoord).r;

    if(maskValue > 0.05) {
        // Preto puro: água
        gl_FragColor = texture2D(uWaterTexture, vTextureCoord);
    } else {
        // Qualquer outro valor: relva
        gl_FragColor = texture2D(uGrassTexture, vTextureCoord);
    }
}