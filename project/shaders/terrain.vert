#ifdef GL_ES
precision mediump float;
#endif

attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;
uniform float uTime;

varying vec2 vTextureCoord;
varying vec3 vNormal;

void main() {
    vTextureCoord = aTextureCoord;
    vNormal = vec3(uNMatrix * vec4(aVertexNormal, 0.0));
    
    vec3 position = aVertexPosition;
    
    // Ondulações para a água
    float waveHeight = sin(position.x * 0.05 + uTime * 0.001) * 0.8 + 
                      cos(position.z * 0.08 + uTime * 0.0015) * 0.6;
    
    position.y += waveHeight * 0.15;
    
    gl_Position = uPMatrix * uMVMatrix * vec4(position, 1.0);
}