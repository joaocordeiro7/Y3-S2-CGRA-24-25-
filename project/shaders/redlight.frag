#ifdef GL_ES
precision mediump float;
#endif

uniform sampler2D uSampler;
uniform float time;

varying vec2 vTextureCoord;
varying vec3 vLightWeighting;

void main() {
    vec4 texColor = texture2D(uSampler, vTextureCoord);
    
    float pulse = step(0.5, sin(time * 6.28)); // 2π = pisca 2x por segundo    
    vec3 finalColor = texColor.rgb * vLightWeighting * (0.2 + 0.8 * pulse);
    gl_FragColor = vec4(finalColor, texColor.a);
}