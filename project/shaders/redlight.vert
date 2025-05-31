attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;

varying vec2 vTextureCoord;
varying vec3 vLightWeighting;

void main() {
    vec4 vertex = uMVMatrix * vec4(aVertexPosition, 1.0);
    gl_Position = uPMatrix * vertex;
    
    vTextureCoord = aTextureCoord;
    
    vec3 lightDirection = normalize(vec3(0.0, 1.0, 0.5)); // Luz vinda de cima/frente
    vec3 transformedNormal = normalize((uNMatrix * vec4(aVertexNormal, 0.0)).xyz);
    
    float directionalLightWeighting = max(dot(transformedNormal, lightDirection), 0.0);
    vLightWeighting = vec3(0.4) + vec3(0.6) * directionalLightWeighting; // DESCOMENTADO!
}
