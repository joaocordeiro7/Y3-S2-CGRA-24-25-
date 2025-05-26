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

    // Normalize height (-1 to 1 → 0 to 1)
    float normalizedHeight = (aVertexPosition.y + 1.0) / 2.0;

    // Breathing effect
    float breathing = breathingAmplitude * sin(timeFactor * (breathingFrequency * 0.2) + randomOffset);
    float verticalOffset = breathing * pow(normalizedHeight, 2.0);

    // Sway effect
    float swayStrength = 0.06 * normalizedHeight + 0.2 * pow(normalizedHeight, 3.0);
    float swayX = swayStrength * sin(timeFactor * 0.5 + randomOffset + bendPhase);
    float swayZ = swayStrength * cos(timeFactor * 0.5 + randomOffset + bendPhase);

    vec3 displacedPosition = vec3(
        aVertexPosition.x + swayX + windDirection.x * 0.01,
        aVertexPosition.y + verticalOffset,
        aVertexPosition.z + swayZ + windDirection.y * 0.01
    );

    gl_Position = uPMatrix * uMVMatrix * vec4(displacedPosition, 1.0);
}