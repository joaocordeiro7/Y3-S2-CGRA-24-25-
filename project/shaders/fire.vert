attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;

uniform float timeFactor;
uniform float randomOffset;
uniform float breathingAmplitude;
uniform float breathingFrequency;
uniform vec2 windDirection;
uniform float mainUndulationAmplitude;
uniform float mainUndulationFrequency;

varying vec2 vTextureCoord;
varying float vVerticalPosition;

void main() {
    vTextureCoord = aTextureCoord;
    vVerticalPosition = aVertexPosition.y;

    // Normaliza Y de -1~1 → 0~1
    float normalizedHeight = (aVertexPosition.y + 1.0) / 2.0;

    // ---------- BREATHING (Vertical) ----------
    // Aplica pow(normalizedHeight, 2.0) para garantir que a base quase não se move
    float breathingEffect = breathingAmplitude * sin(timeFactor * breathingFrequency + randomOffset);
    float actualBreathingOffset = breathingEffect * pow(normalizedHeight, 2.0); // MAIS suave na base

    // ---------- ONDULAÇÃO LATERAL ----------
    float undulationInfluence = pow(normalizedHeight, 2.0); // Pode ajustar expoente para mais/menos efeito

    float lateralX = mainUndulationAmplitude * sin(timeFactor * mainUndulationFrequency + aVertexPosition.y * 4.0 + randomOffset) * undulationInfluence;
    float lateralZ = mainUndulationAmplitude * cos(timeFactor * mainUndulationFrequency * 0.85 + aVertexPosition.y * 3.0 + randomOffset) * undulationInfluence;

    // ---------- VENTO ----------
    float windInfluence = pow(normalizedHeight, 1.5); // Opcional: ajusta o "empurrão" com o vento
    float currentLateralStrength = sin(timeFactor * 3.0 + aVertexPosition.y * 4.0 + randomOffset) * 0.5 * windInfluence;

    // ---------- POSIÇÃO FINAL ----------
    vec3 displacedPosition = vec3(
        aVertexPosition.x + windDirection.x * currentLateralStrength + lateralX,
        aVertexPosition.y + actualBreathingOffset,
        aVertexPosition.z + windDirection.y * currentLateralStrength + lateralZ
    );

    gl_Position = uPMatrix * uMVMatrix * vec4(displacedPosition, 1.0);
}
