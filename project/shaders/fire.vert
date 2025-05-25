attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;


uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;

uniform float timeFactor;
uniform float randomOffset;
uniform float breathingAmplitude;
uniform float breathingFrequency;
uniform vec2 windDirection;
uniform float bendPhase;

varying vec2 vTextureCoord;

void main() {
    vTextureCoord = aTextureCoord;

    // Normaliza altura -1 a 1 → 0 a 1
    float normalizedHeight = (aVertexPosition.y + 1.0) / 2.0;

    // ---------- EFEITO DE RESPIRAÇÃO ----------
    float breathing = breathingAmplitude * sin(timeFactor * breathingFrequency + randomOffset);
    float verticalOffset = breathing * pow(normalizedHeight, 2.0); // agora o topo mexe mais

    // ---------- BALANÇO NO TOPO ----------
    float swayStrength = 0.06 * normalizedHeight + 0.2 * pow(normalizedHeight, 3.0);

    float swayX = swayStrength * sin(timeFactor * 2.0 + randomOffset * 3.0 + aVertexPosition.y * 2.0 + bendPhase * normalizedHeight);
    float swayZ = swayStrength * cos(timeFactor * 2.5 + randomOffset * 1.5 + aVertexPosition.y * 2.5 + bendPhase * normalizedHeight);

    vec3 displacedPosition = vec3(
        aVertexPosition.x + swayX + windDirection.x * 0.01,
        aVertexPosition.y + verticalOffset,
        aVertexPosition.z + swayZ + windDirection.y * 0.01
    );

    gl_Position = uPMatrix * uMVMatrix * vec4(displacedPosition, 1.0);
}
