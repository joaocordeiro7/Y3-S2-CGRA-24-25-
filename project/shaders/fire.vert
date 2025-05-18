attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform float timeFactor;
uniform float randomOffset;

varying vec2 vTextureCoord;
varying float vVerticalPosition;

void main() {
    // Base position calculation
    vec3 offset = vec3(0.0);
    float heightFactor = aVertexPosition.y;  // Use Y directly for height
    
    // Simple side-to-side movement
    offset.x = sin(timeFactor * 2.0 + heightFactor * 3.0) * 0.2;
    offset.z = cos(timeFactor * 1.5 + heightFactor * 2.0) * 0.2;
    
    vec3 position = aVertexPosition + offset;
    
    gl_Position = uPMatrix * uMVMatrix * vec4(position, 1.0);
    vTextureCoord = aTextureCoord;
    vVerticalPosition = heightFactor;
}