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

        this.rotationY = 0; 

        this.randomOffset = Math.random() * Math.PI * 2;
        this.breathingAmplitude = 0.01 + Math.random() * 0.02; // 0.03 ~ 0.08
        this.breathingFrequency = 0.2 + Math.random() * 0.3; 
        this.bendPhase = ((this.x * 0.5 + this.z * 0.3 + Math.random()) * Math.PI) % (Math.PI * 2);
        // Parâmetros de animação independentes para cada chama
        this.animationSpeed = 2.1 + Math.random() * 0.4; // Velocidade de animação única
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
        this.triangle3 = new MyWavyTriangle(scene);
        
    }

    update(t) {
        // Atualizar o tempo animado
        this.animatedTime = (t * 0.5 * this.animationSpeed + this.animationPhase) % 10000; // Ciclo de 10 segundos

        // Passar o timeFactor normalizado para o shader
        this.fireShader.setUniformsValues({
            timeFactor: this.animatedTime / 1000.0 // Normalizado para segundos
        });
    }

    display() {

        this.scene.setActiveShader(this.fireShader);

        const baseWidth = 1;

        this.fireMaterial.apply();

        this.scene.pushMatrix();
        this.scene.rotate((this.rotationY || 0) * Math.PI / 180, 0, 1, 0); // Aplicar rotação em Y
        
        // Triangle 1 - rotated 90° around Y-axis
        this.scene.pushMatrix();
        this.scene.scale(1, this.height, baseWidth);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);  
        this.triangle1.display();
        this.scene.popMatrix();

        // Triangle 2 - standing vertically
        this.scene.pushMatrix();
        this.scene.scale(baseWidth, this.height, 1);
        this.triangle2.display();
        this.scene.popMatrix();

        // Triangle 3 - rotated 45° around Y-axis
        this.scene.pushMatrix();
        this.scene.scale(baseWidth, this.height, 1);
        this.scene.rotate(Math.PI / 4, 0, 1, 0);  
        this.triangle3.display();
        this.scene.popMatrix();

        this.scene.popMatrix();


    }
}