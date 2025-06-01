#ifdef GL_ES
precision mediump float;
#endif

varying vec2 vTextureCoord;
varying vec3 vNormal;

uniform sampler2D uGrassTexture;
uniform sampler2D uWaterTexture;
uniform sampler2D uMaskTexture;
uniform float uTime;

void main() {
    // Sample da máscara (BRANCO = água, PRETO = relva)
    vec4 maskColor = texture2D(uMaskTexture, vTextureCoord);
    float maskValue = maskColor.r;
    
    // Texturas
    vec4 grassColor = texture2D(uGrassTexture, vTextureCoord * 15.0);
    
    // Água animada
    vec2 waterCoord1 = vTextureCoord * 8.0 + vec2(uTime * 0.0008, uTime * 0.0005);
    vec2 waterCoord2 = vTextureCoord * 12.0 + vec2(-uTime * 0.0006, uTime * 0.001);
    
    vec4 waterColor1 = texture2D(uWaterTexture, waterCoord1);
    vec4 waterColor2 = texture2D(uWaterTexture, waterCoord2);
    vec4 waterColor = mix(waterColor1, waterColor2, 0.6);
    
    // Adicionar brilho à água
    waterColor.rgb += vec3(0.1, 0.2, 0.3) * 0.5;
    
    // BRANCO = água, PRETO = relva
    vec4 finalColor = mix(grassColor, waterColor, maskValue);
    
    gl_FragColor = finalColor;
}