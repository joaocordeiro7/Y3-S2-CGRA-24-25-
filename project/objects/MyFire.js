import { CGFobject, CGFappearance, CGFshader } from "../../lib/CGF.js";
import { MyTriangle } from "./MyTriangle.js";

export class MyFire extends CGFobject {
    constructor(scene, texture, height=2) {
        super(scene);
        this.texture = texture;
        this.height = height;

        this.randomOffset = Math.random() * Math.PI * 2;
        this.breathingAmplitude = 0.01 + Math.random() * 0.02; // 0.03 ~ 0.08
        this.breathingFrequency = 1 + Math.random() * 1.2; 

        // Parâmetros de animação independentes para cada chama
        this.animationSpeed = 2.1 + Math.random() * 0.4; // Velocidade de animação única
        this.animationPhase = Math.random() * Math.PI * 2; // Fase de animação única
        this.flameHeight = 0.9 + Math.random() * 0.2; // Altura relativa da chama

        const angle = Math.random() * 2 * Math.PI;
        const intensity = 0.5 + Math.random() * 0.5; // Intensidade entre 0.5 e 1.0
        this.windDirection = [
            Math.cos(angle) * intensity,
            Math.sin(angle) * intensity
        ];

        // NOVAS PROPRIEDADES PARA ONDULAÇÃO PRINCIPAL
        this.mainUndulationAmplitude = 0.25 + Math.random() * 0.5; // Ex: entre 0.25 e 0.5
        this.mainUndulationFrequency = 1 + Math.random() * 1.5;   // Ex: entre 2.0 e 4.5


        // Criar material SÓ para o fogo
        this.fireMaterial = new CGFappearance(scene);
        this.fireMaterial.setAmbient(1, 1, 1, 1);
        this.fireMaterial.setDiffuse(1, 1, 1, 1);
        this.fireMaterial.setSpecular(0, 0, 0, 1);
        this.fireMaterial.setEmission(0.9, 0.9, 0.9, 1.0);   
        this.fireMaterial.setShininess(10.0);
        this.fireMaterial.setTexture(this.texture);
        this.fireMaterial.setTextureWrap('REPEAT', 'REPEAT');

        this.fireShader = new CGFshader(this.scene.gl, "shaders/fire.vert", "shaders/fire.frag");
        this.fireShader.setUniformsValues({ 
            timeFactor: 0.0,
            breathingAmplitude: this.breathingAmplitude,
            breathingFrequency: this.breathingFrequency,
            randomOffset: this.randomOffset,
            windDirection: this.windDirection,
            mainUndulationAmplitude: this.mainUndulationAmplitude, // NOVO
            mainUndulationFrequency: this.mainUndulationFrequency  // NOVO
        });

        // Criar os dois triângulos
        this.triangle1 = new MyTriangle(scene);
        this.triangle2 = new MyTriangle(scene);
    }

   update(t) {
        // Calcular tempo com fase e velocidade independentes
        const timeValue = (t % 4000) / 4000.0;
        const animatedTime = timeValue * this.animationSpeed + this.animationPhase;
        
        // Atualizar uniforms do shader
        this.fireShader.setUniformsValues({ 
            timeFactor: animatedTime,
            breathingAmplitude: this.breathingAmplitude,
            breathingFrequency: this.breathingFrequency,
            windDirection: this.windDirection,
            mainUndulationAmplitude: this.mainUndulationAmplitude, // NOVO
            mainUndulationFrequency: this.mainUndulationFrequency  // NOVO
        });
    }

    display() {
        const baseWidth = 1;

        const oldShader = this.scene.activeShader;
        
        this.fireMaterial.apply();
        
        // Triângulo 1 - standing vertically
        this.scene.pushMatrix();
        this.scene.scale(1, this.height, baseWidth);
        this.scene.rotate(-3*Math.PI/4, 1, 0, 0);  // rotate 135° around Y
        this.scene.rotate(Math.PI/2, 0, 1, 0);  // rotate 45° around Y to position first triangle
        this.triangle1.display();
        this.scene.popMatrix();

        // Triângulo 2 - crossed with first one
        this.scene.pushMatrix();
        this.scene.scale(baseWidth, this.height, 1);
        this.scene.rotate(-3*Math.PI/4, 0, 0, 1);  // rotate 135° around Y
        this.triangle2.display();
        this.scene.popMatrix();


        // Restore original shader
        this.scene.setActiveShader(oldShader);
        this.scene.setDefaultAppearance();
    }
}