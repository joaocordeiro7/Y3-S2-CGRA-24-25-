#ifdef GL_ES
precision mediump float;
#endif

varying vec2 vTextureCoord;
uniform sampler2D uGrassTexture;
uniform sampler2D uWaterTexture;
uniform sampler2D uMaskTexture;
uniform float uTime;

void main() {
    float maskValue = texture2D(uMaskTexture, vTextureCoord).r;
    
    // Se for água (branco na máscara = maskValue > 0.5)
    if(maskValue > 0.5) {
        vec2 animCoord1 = vTextureCoord + vec2(sin(uTime * 0.0005) * 0.01, cos(uTime * 0.0003) * 0.01);
        
        // SOLUÇÃO 2: Normalizar coordenadas para evitar wrapping nos cantos
        vec2 baseCoord = vTextureCoord * 1.5; // Reduzido de 2.0 para 1.5
        vec2 animCoord2 = mod(baseCoord + vec2(uTime * 0.0002, uTime * 0.0004), 1.0);
        
        vec4 water1 = texture2D(uWaterTexture, animCoord1);
        vec4 water2 = texture2D(uWaterTexture, animCoord2);
        
        gl_FragColor = mix(water1, water2, sin(uTime * 0.001) * 0.3 + 0.7);
        gl_FragColor.a = 0.8; // Ligeira transparência
    } else {
        // Relva normal
        gl_FragColor = texture2D(uGrassTexture, vTextureCoord);
    }
}