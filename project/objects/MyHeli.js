import { CGFobject } from '../../lib/CGF.js';
import { MySphere } from './MySphere.js';
import { MyCylinder } from './MyCylinder.js';
import { MyPyramid } from './MyPyramid.js';  
import { MyQuad } from './MyQuad.js';
import { MyTriangle } from './MyTriangle.js';

export class MyHeli extends CGFobject {
    constructor(scene) {
        super(scene);

        // Partes do helicóptero
        this.cabin = new MySphere(scene, 40, 40, false);
        this.tail = new MyCylinder(scene, 40, 40);
        this.butt = new MyPyramid(scene, 4, 1);
        this.helixAxis = new MyCylinder(scene, 10, 10);
        this.mainHelix = new MyQuad(scene);
        this.tailHelix = new MyQuad(scene);
        this.landingGear = new MyCylinder(scene, 40, 10);
        this.bucket = new MyPyramid(scene, 20, 1);
    }

    display() {
        // Cabine
        this.scene.pushMatrix();
        this.scene.scale(2.92, 1.75, 2.19); 
        this.cabin.display();
        this.scene.popMatrix();

        // Cauda
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 0, 1, 0);  
        this.scene.scale(0.51, 0.51, 7.3);
        this.scene.translate(0, 0, -0.8);
        this.tail.display();
        this.scene.popMatrix();

        // Eixo da hélice principal
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 1, 0, 0);
        this.scene.translate(0, 0, -2); 
        this.scene.scale(0.1, 0.1, 1); 
        this.helixAxis.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.scale(2,2,2);
        this.butt.display();
        this.scene.popMatrix();


        // Agrupar a rotação das hélices num único push
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 1, 0, 0);  
        this.scene.translate(0, 0, -2.05); 

        // HÉLICE 1
        this.scene.pushMatrix();
        this.scene.translate(3, 0, 0);  
        this.scene.scale(6, 0.3, 0.1);
        this.mainHelix.display();
        this.scene.popMatrix();

        // HÉLICE 2
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 0, 0, 1); 
        this.scene.translate(3, 0, 0); 
        this.scene.scale(6, 0.3, 0.1);
        this.mainHelix.display();
        this.scene.popMatrix();

        // HÉLICE 3
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI, 0, 0, 1); 
        this.scene.translate(3, 0, 0);
        this.scene.scale(6, 0.3, 0.1);
        this.mainHelix.display();
        this.scene.popMatrix();

        // HÉLICE 4
        this.scene.pushMatrix();
        this.scene.rotate(3*Math.PI/2, 0, 0, 1); 
        this.scene.translate(3, 0, 0);
        this.scene.scale(6, 0.3, 0.1);
        this.mainHelix.display();
        this.scene.popMatrix();

        this.scene.popMatrix(); // fecha o grupo da hélice

        // estrutura do fim da cauda
        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI/2, 0, 0, 1); 
        this.scene.rotate(-Math.PI/2, 0, 1, 0);
        this.scene.scale(2,2,2);
        this.scene.translate(0,-5,0);
        this.scene.scale(0.4, 1, 0.7);
        this.butt.display();
        this.scene.popMatrix();
        
        // Eixo da hélice da cauda
        this.scene.pushMatrix();
        this.scene.translate(-9.5, 0.5, 0.65);
        this.scene.scale(0.1, 0.1 , 0.85);
        this.tail.display();
        this.scene.popMatrix();


        // Tail helix (Hélice da cauda)
        this.scene.pushMatrix();
        this.scene.translate(-9.5, 0.5, 0.95); 
        this.scene.scale(0.5, 0.5, 0.5); 
        this.scene.rotate(Math.PI/2, 0, 1, 0); 

        // Primeira pá
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 0, 1, 0); 
        this.scene.scale(4, 0.3, 0.3);
        this.tailHelix.display();
        this.scene.popMatrix();

        // Segunda pá
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 0, 1, 0); 
        this.scene.rotate(Math.PI/2, 0, 0, 1); 
        this.scene.scale(4, 0.3, 0.3);
        this.tailHelix.display();
        this.scene.popMatrix();

        this.scene.popMatrix();


        // Trem de aterragem (esquerdo)
        this.scene.pushMatrix();
        this.scene.translate(1, -1.5, -1);
        this.scene.rotate(5 * Math.PI/3, 1, 0, 0);
        this.scene.scale(0.05, 0.05, 1);
        this.landingGear.display();
        this.scene.popMatrix();

        // Trem de aterragem (esquerdo)
        this.scene.pushMatrix();
        this.scene.translate(-1, -1.5, -1);
        this.scene.rotate(5 * Math.PI/3, 1, 0, 0);
        this.scene.scale(0.05, 0.05, 1);
        this.landingGear.display();
        this.scene.popMatrix();

        // Trem de aterragem (esquerdo)
        this.scene.pushMatrix();
        this.scene.translate(0, -2, 1.3);
        this.scene.rotate(Math.PI/2, 0, 1, 0);
        this.scene.scale(0.1, 0.1, 5);
        this.landingGear.display();
        this.scene.popMatrix();


        // Trem de aterragem (esquerdo)
        this.scene.pushMatrix();
        this.scene.translate(-1, -1.5, 1);
        this.scene.rotate(-5 * Math.PI/3, 1, 0, 0);
        this.scene.scale(0.05, 0.05, 1);
        this.landingGear.display();
        this.scene.popMatrix();

        // Trem de aterragem (esquerdo)
        this.scene.pushMatrix();
        this.scene.translate(1, -1.5, 1);
        this.scene.rotate(-5 * Math.PI/3, 1, 0, 0);
        this.scene.scale(0.05, 0.05, 1);
        this.landingGear.display();
        this.scene.popMatrix();

        // Trem de aterragem (esquerdo)
        this.scene.pushMatrix();
        this.scene.translate(0, -2, -1.3);
        this.scene.rotate(Math.PI/2, 0, 1, 0);
        this.scene.scale(0.1, 0.1, 5);
        this.landingGear.display();
        this.scene.popMatrix();


        /** 
        // Balde de água
        this.scene.pushMatrix();
        this.scene.translate(0, -2, 0);
        this.scene.scale(0.5, 0.7, 0.5);
        this.bucket.display();
        this.scene.popMatrix();**/
    }
}