attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform float timeFactor;

varying vec2 vTextureCoord;

void main() {
    vec3 offset = vec3(0.0);

    float heightFactor = (aVertexPosition.y + 1.0) / 2.0;

    offset.x += sin(timeFactor * 5.0 + aVertexPosition.y * 10.0) * 0.25 * heightFactor;
    offset.x += cos(timeFactor * 12.0 + aVertexPosition.x * 20.0) * 0.12 * heightFactor;
    offset.x += sin(timeFactor * 15.0 + aVertexPosition.z * 25.0) * 0.07;

    offset.z += cos(timeFactor * 6.0 + aVertexPosition.y * 8.0) * 0.2 * heightFactor;
    offset.z += sin(timeFactor * 9.0 + aVertexPosition.x * 14.0) * 0.1;
    offset.z += cos(timeFactor * 13.0 + aVertexPosition.z * 17.0) * 0.05;

    offset.y += sin(timeFactor * 3.0 + aVertexPosition.x * 6.0) * 0.12;
    offset.y += cos(timeFactor * 5.5 + aVertexPosition.z * 7.0) * 0.08;
    offset.y += sin(timeFactor * 11.0 + aVertexPosition.y * 9.0) * 0.05;

    float chaos = sin(aVertexPosition.y * 20.0 + timeFactor * 10.0) * 0.1;
    chaos += cos(aVertexPosition.x * 30.0 + timeFactor * 7.0) * 0.07;
    offset += vec3(chaos);

    offset.x += aVertexPosition.y * 0.2 * sin(timeFactor * 6.0);
    offset.z += aVertexPosition.y * 0.2 * cos(timeFactor * 5.0);

    vec3 position = aVertexPosition + offset;

    gl_Position = uPMatrix * uMVMatrix * vec4(position, 1.0);
    vTextureCoord = aTextureCoord;
}