#ifdef GL_ES
precision mediump float;
#endif

attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;

varying vec2 vTextureCoord;
varying vec3 vNormal;

void main() {
    vTextureCoord = aTextureCoord;
    vNormal = vec3(uNMatrix * vec4(aVertexNormal, 1.0));
    
    gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
}