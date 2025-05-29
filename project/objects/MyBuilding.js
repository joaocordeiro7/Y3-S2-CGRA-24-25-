import { CGFobject, CGFappearance, CGFtexture, CGFshader } from '../../lib/CGF.js';
import { MyQuad } from './MyQuad.js';
import { MyWindow } from './MyWindow.js';
import { MyPlane } from './MyPlane.js';
import { MyUnitCubeQuad } from './MyUnitCubeQuad.js';

class MyBuilding extends CGFobject {
    constructor(scene, width, numFloors, windowsPerFloor, windowTexture, buildingColor) {
        super(scene);

        this.scene = scene;
        this.totalWidth = width;
        this.numFloors = numFloors;
        this.windowsPerFloor = windowsPerFloor;
        this.windowTexture = windowTexture;
        this.buildingColor = buildingColor;

        // Proporções e medidas
        this.centralWidth = width / 3;
        this.sideWidth = this.centralWidth;
        this.centralDepth = this.centralWidth;
        this.sideDepth = this.centralDepth * 0.8;
        this.moduleRetreat = this.centralDepth * 0.1;

        this.floorHeight = 1.2;
        this.sideHeight = (numFloors - 1) * this.floorHeight;
        this.centralHeight = numFloors * this.floorHeight;

        // Objetos gráficos
        this.quad = new MyQuad(scene);
        this.door = new MyQuad(scene);
        this.window = new MyWindow(scene, windowTexture);
        this.sign = new MyQuad(scene);
        this.roof = new MyQuad(scene);

        // Materiais
        this.texture = new CGFappearance(scene);
        this.texture.setAmbient(0.4, 0.4, 0.4, 1);
        this.texture.setDiffuse(0.6, 0.6, 0.6, 1);
        this.texture.setSpecular(0.3, 0.3, 0.3, 1);
        this.texture.setShininess(5.0);

        this.doorMaterial = this.#createTexturedMaterial("textures/door.jpg");
        this.signMaterial = this.#createTexturedMaterial("textures/sign.jpg");

        // Telhado e shader do heliporto
        this.roofTexture = new CGFtexture(scene, "textures/heliport.png");
        this.roofUpTexture = new CGFtexture(scene, "textures/heliport_up.png");
        this.roofDownTexture = new CGFtexture(scene, "textures/heliport_down.png");


        this.heliportShader = new CGFshader(scene.gl, "shaders/heliport.vert", "shaders/heliport.frag");
        this.heliportShader.setUniformsValues({ blink: 0.0 });
    }

    #createTexturedMaterial(texturePath) {
        const material = new CGFappearance(this.scene);
        material.setAmbient(0.4, 0.4, 0.4, 1);
        material.setDiffuse(0.6, 0.6, 0.6, 1);
        material.setSpecular(0.3, 0.3, 0.3, 1);
        material.setShininess(5.0);
        material.setTexture(new CGFtexture(this.scene, texturePath));
        return material;
    }

    display() {
        // Módulo esquerdo
        this.scene.pushMatrix();
        this.scene.translate(-this.centralWidth / 2 - this.sideWidth / 2, this.sideHeight / 2, -this.moduleRetreat);
        this.displayModule(this.sideWidth, this.sideHeight, false, this.sideDepth);
        this.scene.popMatrix();

        // Módulo central
        this.scene.pushMatrix();
        this.scene.translate(0, this.centralHeight / 2, 0);
        this.displayModule(this.centralWidth, this.centralHeight, true, this.centralDepth);
        this.scene.popMatrix();

        // Módulo direito
        this.scene.pushMatrix();
        this.scene.translate(this.centralWidth / 2 + this.sideWidth / 2, this.sideHeight / 2, -this.moduleRetreat);
        this.displayModule(this.sideWidth, this.sideHeight, false, this.sideDepth);
        this.scene.popMatrix();
    }

    displayModule(width, height, isCentral = false, depth) {
        this.texture.apply();

        // Faces do módulo
        this.#displayFace(0, 0, depth / 2, 0, 0, 0, width, height);
        this.#displayFace(0, 0, -depth / 2, 0, Math.PI, 0, width, height);
        this.#displayFace(-width / 2, 0, 0, 0, -Math.PI / 2, 0, depth, height);
        this.#displayFace(width / 2, 0, 0, 0, Math.PI / 2, 0, depth, height);

        // Telhado base (quad simples, cobre toda a área)
        this.scene.pushMatrix();
        this.scene.translate(0, height / 2, 0.01); // ligeiramente acima
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.scale(width, depth, 1); // cobre toda a área do módulo
        this.roof.display();
        this.scene.popMatrix();

        // Telhado central
        if (isCentral) {
            const state = this.scene.helicopter.state;
            const time = this.scene.time;
            let blink = 0.0;
            let altTexture = this.roofUpTexture;

            if (state === "takingOff" || state === "landing") {
                blink = (Math.floor(time / 400) % 2 === 0) ? 1.0 : 0.0;
                altTexture = state === "takingOff" ? this.roofUpTexture : this.roofDownTexture;
            }

            this.scene.setActiveShader(this.heliportShader);
            this.heliportShader.setUniformsValues({ blink });
            this.roofTexture.bind(0);
            altTexture.bind(1);
            this.heliportShader.setUniformsValues({ textureH: 0, textureAlt: 1 });

            this.scene.pushMatrix();
            this.scene.translate(0, height / 2 + 0.02, 0.05); // um pouco acima do quad base
            this.scene.rotate(-Math.PI / 2, 1, 0, 0);
            this.scene.scale(width * 0.8, depth * 0.8, 1); // menor que o quad base
            this.roof.display();
            this.scene.popMatrix();

            this.scene.setActiveShader(this.scene.defaultShader);

            // Luzes no telhado
            const positions = [
                [-width / 2 + 1.55, height / 2 - 2.85, -depth / 2 + 2.2],
                [width / 2 - 1.55, height / 2 - 2.85, -depth / 2 + 2.2],
                [-width / 2 + 1.55, height / 2 - 1.95, -depth / 2 + 2.2],
                [width / 2 - 1.55, height / 2 - 1.95, -depth / 2 + 2.2]
            ];

            for (const pos of positions) {
                this.scene.pushMatrix();
                this.scene.translate(...pos);
                this.scene.scale(0.04, 0.04, 0.4);
                const cube = new MyUnitCubeQuad(this.scene);
                cube.display();
                this.scene.popMatrix();
            }
        }

        // Janelas
        const floors = Math.floor(height / this.floorHeight);
        for (let floor = 0; floor < floors; floor++) {
            if (isCentral && floor === 0) continue;
            for (let w = 0; w < this.windowsPerFloor; w++) {
                const y = (floor + 0.6) * this.floorHeight;
                const x = ((w + 0.5) - this.windowsPerFloor / 2) * (width / this.windowsPerFloor);
                this.scene.pushMatrix();
                this.scene.translate(x, y - height / 2 - 0.15, depth / 2 + 0.01);
                this.scene.scale(0.6, 0.6, 1);
                this.window.display();
                this.scene.popMatrix();
            }
        }

        // Porta e sinal
        if (isCentral) {
            this.scene.pushMatrix();
            this.doorMaterial.apply();
            this.scene.translate(0, -height / 2 + 0.4, depth / 2 + 0.01);
            this.scene.scale(0.8, 0.8, 1);
            this.door.display();
            this.scene.popMatrix();

            this.scene.pushMatrix();
            this.signMaterial.apply();
            this.scene.translate(0, -height / 2 + 1.15, depth / 2 + 0.01);
            this.scene.scale(1.3, 0.5, 1);
            this.sign.display();
            this.scene.popMatrix();
        }
    }

    #displayFace(tx, ty, tz, rx, ry, rz, sx, sy) {
        this.scene.pushMatrix();
        this.scene.translate(tx, ty, tz);
        this.scene.rotate(rx, 1, 0, 0);
        this.scene.rotate(ry, 0, 1, 0);
        this.scene.rotate(rz, 0, 0, 1);
        this.scene.scale(sx, sy, 1);
        this.quad.display();
        this.scene.popMatrix();
    }
}

export { MyBuilding };
