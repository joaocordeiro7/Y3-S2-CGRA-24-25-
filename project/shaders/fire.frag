#ifdef GL_ES
precision highp float;
#endif

varying vec2 vTextureCoord;
varying float vVerticalPosition;

uniform sampler2D uSampler;
uniform float timeFactor;

void main() {
    vec2 texCoord = vTextureCoord;
    
    // Simple vertical movement
    texCoord.y += timeFactor * 0.5;
    
    // Basic distortion
    texCoord.x += sin(timeFactor * 2.0) * 0.1;
    
    vec4 color = texture2D(uSampler, texCoord);
    
    gl_FragColor = color;
}