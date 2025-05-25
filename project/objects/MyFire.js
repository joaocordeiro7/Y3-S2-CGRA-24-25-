import { CGFobject, CGFappearance, CGFshader } from "../../lib/CGF.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyWavyTriangle } from "./MyWavyTriangle.js";             

export class MyFire extends CGFobject {
    constructor(scene, texture, height=2, x=0, z=0) {
        super(scene);
        this.texture = texture;
        this.height = height;
        this.x = x;
        this.z = z;

        this.randomOffset = Math.random() * Math.PI * 2;
        this.breathingAmplitude = 0.01 + Math.random() * 0.02; // 0.03 ~ 0.08
        this.breathingFrequency = 1 + Math.random() * 1.2; 
        this.bendPhase = ((this.x * 0.5 + this.z * 0.3 + Math.random()) * Math.PI) % (Math.PI * 2);
        // Parâmetros de animação independentes para cada chama
        this.animationSpeed = 3.1 + Math.random() * 0.4; // Velocidade de animação única
        this.animationPhase = Math.random() * Math.PI * 2; // Fase de animação única
        this.flameHeight = 0.9 + Math.random() * 0.2; // Altura relativa da chama
        this.animatedTime = 0.0; // Tempo animado inicial

        const angle = Math.random() * 2 * Math.PI;
        const intensity = 0.4 + Math.random() * 0.4; // Intensidade entre 0.5 e 1.0
        this.windDirection = [
            Math.cos(angle) * intensity,
            Math.sin(angle) * intensity
        ];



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
            bendPhase: this.bendPhase,
        });

        // Criar os dois triângulos
        this.triangle1 = new MyWavyTriangle(scene);
        this.triangle2 = new MyWavyTriangle(scene);
        
    }

   update(t) {
        // Calcular tempo com fase e velocidade independentes
        const timeValue = (t % 4000) / 4000.0;
        this.animatedTime = timeValue * this.animationSpeed + this.animationPhase;
        
    }

    display() {
        const baseWidth = 1;

        // Atualizar uniforms do shader
        this.fireShader.setUniformsValues({ 
            timeFactor: this.animatedTime,
            breathingAmplitude: this.breathingAmplitude,
            breathingFrequency: this.breathingFrequency,
            windDirection: this.windDirection,
            bendPhase: this.bendPhase 
        });
        
        this.fireMaterial.apply();
        
        // Triângulo 1 - crossed
        this.scene.pushMatrix();
        this.scene.scale(1, this.height, baseWidth);
        this.scene.rotate(Math.PI/2, 0, 1, 0);  
        this.triangle1.display();
        this.scene.popMatrix();

        // Triângulo 2 - standing vertically
        this.scene.pushMatrix();
        this.scene.scale(baseWidth, this.height, 1);
        this.triangle2.display();
        this.scene.popMatrix();


    }
}