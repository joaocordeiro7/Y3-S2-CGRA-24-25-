#ifdef GL_ES
precision mediump float;
#endif

attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform float uTime;
uniform sampler2D uMaskTexture;

varying vec2 vTextureCoord;

void main() {
    vTextureCoord = aTextureCoord;
    float maskValue = texture2D(uMaskTexture, aTextureCoord).r;

    vec3 pos = aVertexPosition;

    if(maskValue > 0.5) {
        float wave = (sin(pos.x * 0.1 + uTime * 2.0) * 3.0 +
                      cos(pos.z * 0.1 + uTime * 1.5) * 2.0);
        pos.y -= 5.0 + wave;
    } else {
        pos.y += 2.0;
    }

    gl_Position = uPMatrix * uMVMatrix * vec4(pos, 1.0);
}