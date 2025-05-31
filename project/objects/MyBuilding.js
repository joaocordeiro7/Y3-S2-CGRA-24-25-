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
        
        // Material das luzes vermelhas - versão normal
        this.redlightMaterial = new CGFappearance(scene);
        this.redlightMaterial.setAmbient(0.4, 0.0, 0.0, 1.0);
        this.redlightMaterial.setDiffuse(0.8, 0.0, 0.0, 1.0);
        this.redlightMaterial.setSpecular(0.2, 0.0, 0.0, 1.0);
        this.redlightMaterial.setShininess(10.0);
        this.redlightMaterial.setTexture(new CGFtexture(scene, "textures/redlight.jpg"));
        
        // Telhado e shader do heliporto
        this.roofTexture = new CGFtexture(scene, "textures/heliport.png");
        this.roofUpTexture = new CGFtexture(scene, "textures/heliport_up.png");
        this.roofDownTexture = new CGFtexture(scene, "textures/heliport_down.png");
        
        // Shader para as luzes pulsantes
        this.redlightShader = new CGFshader(scene.gl, "shaders/redlight.vert", "shaders/redlight.frag");
        this.redlightShader.setUniformsValues({ 
            time: 0.0,
        });

        // Shader para o heliporto
        this.heliportShader = new CGFshader(scene.gl, "shaders/heliport.vert", "shaders/heliport.frag");
        this.heliportShader.setUniformsValues({ 
            blink: 0.0,
            textureH: 0,
            textureAlt: 1
        });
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
        this.scene.translate(0, height / 2, 0.01);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.scale(width, depth, 1);
        this.roof.display();
        this.scene.popMatrix();

        // Telhado central com heliporto
        if (isCentral) {
            this.#displayHeliport(width, height, depth);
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

    #displayHeliport(width, height, depth) {
        const state = this.scene.helicopter.state;
        const time = this.scene.time;
        let blink = 0.0;
        let altTexture = this.roofUpTexture;

        // Determinar estado de piscamento e textura alternativa
        if (state === "takingOff" || state === "landing") {
            blink = (Math.floor(time / 400) % 2 === 0) ? 1.0 : 0.0;
            altTexture = state === "takingOff" ? this.roofUpTexture : this.roofDownTexture;
        }

        // Renderizar heliporto com shader
        this.scene.setActiveShader(this.heliportShader);
        this.heliportShader.setUniformsValues({ blink });
        
        // Bind das texturas para o heliporto
        this.roofTexture.bind(0);
        altTexture.bind(1);
        
        this.heliportShader.setUniformsValues({ 
            textureH: 0, 
            textureAlt: 1 
        });

        this.scene.pushMatrix();
        this.scene.translate(0, height / 2 + 0.02, 0.05);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.scale(width * 0.8, depth * 0.8, 1);
        this.roof.display();
        this.scene.popMatrix();

        // Resetar shader e limpar texturas
        this.scene.setActiveShader(this.scene.defaultShader);
        
        // Limpar bindings de texturas para evitar conflitos
        this.scene.gl.activeTexture(this.scene.gl.TEXTURE0);
        this.scene.gl.bindTexture(this.scene.gl.TEXTURE_2D, null);
        this.scene.gl.activeTexture(this.scene.gl.TEXTURE1);
        this.scene.gl.bindTexture(this.scene.gl.TEXTURE_2D, null);

        // Luzes nos cantos do heliporto
        this.#displayHeliportLights(width, height, depth, state, time);
    }

    #displayHeliportLights(width, height, depth, state, time) {
        const cubeSize = 0.2;
        const positions = [
            [-width/2 + cubeSize/2, height/2 + cubeSize/2, -depth/2 + cubeSize/2], // back-left
            [ width/2 - cubeSize/2, height/2 + cubeSize/2, -depth/2 + cubeSize/2], // back-right
            [-width/2 + cubeSize/2, height/2 + cubeSize/2,  depth/2 - cubeSize/2], // front-left
            [ width/2 - cubeSize/2, height/2 + cubeSize/2,  depth/2 - cubeSize/2], // front-right
        ];

        const isManobra = state === "takingOff" || state === "landing";
        const cube = new MyUnitCubeQuad(this.scene);

        for (const pos of positions) {
            this.scene.pushMatrix();
            this.scene.translate(...pos);
            this.scene.scale(cubeSize, cubeSize, cubeSize);

            if (isManobra) {
                const normalizedTime = (time % 10000) / 1000.0; // 10 segundos
                console.log(`Normalized time: ${normalizedTime}`);
                
                this.redlightMaterial.apply();
                
                this.scene.setActiveShader(this.redlightShader);
                
                this.redlightShader.setUniformsValues({ 
                    time: normalizedTime
                });
            } else {
                this.redlightMaterial.apply();
            }

            cube.display();
            
            if (isManobra) {
                this.scene.setActiveShader(this.scene.defaultShader);
            }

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