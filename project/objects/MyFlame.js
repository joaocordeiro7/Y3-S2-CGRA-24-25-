import { CGFobject, CGFshader } from '../../lib/CGF.js';
import { CGFappearance } from '../../lib/CGF.js';
import { MyDiamond } from './MyDiamond.js';

export class MyFlame extends CGFobject {
    constructor(scene, texture) {
        super(scene);
        this.texture = texture;

        // Criar material SÓ para o fogo
        this.flameMaterial = new CGFappearance(scene);
        this.flameMaterial.setAmbient(1, 1, 1, 1);
        this.flameMaterial.setDiffuse(1, 1, 1, 1);
        this.flameMaterial.setSpecular(0, 0, 0, 1);
        this.flameMaterial.setEmission(0.9, 0.9, 0.9, 1.0);   
        this.flameMaterial.setShininess(10.0);
        this.flameMaterial.setTexture(this.texture);
        this.flameMaterial.setTextureWrap('REPEAT', 'REPEAT');

        // Create separate shader for flames
        this.flameShader = new CGFshader(this.scene.gl, "shaders/flame.vert", "shaders/flame.frag");
        this.flameShader.setUniformsValues({ timeFactor: 0.0 });

        // Criar os dois triângulos
        this.diamond1 = new MyDiamond(scene);
        this.diamond2 = new MyDiamond(scene);
    }

    update(t) {
        const normalizedTime = t % 10000; // Ciclo de 10 segundos
        this.flameShader.setUniformsValues({
            timeFactor: normalizedTime / 1000.0 // Normalizado para segundos
        });
    }

    display() {
        this.scene.setActiveShader(this.flameShader);

        const oldShader = this.scene.activeShader;
        
        this.flameMaterial.apply();
        
        // Diamond 1 - facing Z
        this.scene.pushMatrix();
        this.scene.scale(0.25, 1, 0.25);  // scale uniformly
        this.scene.rotate(Math.PI / 4, 0, 1, 0);  // rotate 45° around Y
        this.diamond1.display();
        this.scene.popMatrix();

        // Diamond 2 - crossing the first one, facing X
        this.scene.pushMatrix();
        this.scene.scale(0.25, 1, 0.25);  // same scale
        this.scene.rotate(-Math.PI / 4, 0, 1, 0);  // rotate -45° to cross
        this.diamond2.display();
        this.scene.popMatrix();

        this.scene.setActiveShader(oldShader);
        //this.scene.setDefaultAppearance();
    }
}
