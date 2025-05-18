import { CGFobject, CGFappearance, CGFshader } from "../../lib/CGF.js";
import { MyTriangle } from "./MyTriangle.js";

export class MyFire extends CGFobject {
    constructor(scene, texture, height=2) {
        super(scene);
        this.texture = texture;
        this.height = height;

        this.randomOffset = Math.random() * Math.PI * 2;
        this.flameOffset = Math.random() * 100.0;

        // Parâmetros de animação independentes para cada chama
        this.animationSpeed = 0.8 + Math.random() * 0.4; // Velocidade de animação única
        this.animationPhase = Math.random() * Math.PI * 2; // Fase de animação única
        this.flameHeight = 0.9 + Math.random() * 0.2; // Altura relativa da chama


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
            randomOffset: this.randomOffset,
            uOffSet: this.flameOffset
        });

        // Criar os dois triângulos
        this.triangle1 = new MyTriangle(scene);
        this.triangle2 = new MyTriangle(scene);
    }

   update(t) {
        // Calcular tempo com fase e velocidade independentes
        const timeValue = (t % 5000) / 5000.0;
        const animatedTime = timeValue * this.animationSpeed + this.animationPhase;
        
        // Atualizar uniforms do shader
        this.fireShader.setUniformsValues({ 
            timeFactor: animatedTime,
            randomOffset: this.randomOffset,
            uOffSet: this.flameOffset
        });
    }

    display() {
        const baseWidth = 1;

        const oldShader = this.scene.activeShader;
        
        // Activate fire shader
        this.fireMaterial.apply()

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