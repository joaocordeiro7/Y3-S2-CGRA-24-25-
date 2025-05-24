import { CGFobject } from '../../lib/CGF.js';
import { MyTree } from './MyTree.js';
import { MyFire } from './MyFire.js';
import { MyFlame } from './MyFlame.js';

export class MyForest extends CGFobject {
    constructor(scene, rows, cols, areaWidth, areaHeight, trunkTexture, foliageTexture, fireTexture, seed = Math.random()) {
        super(scene);
        this.rows = rows;
        this.cols = cols;
        this.areaWidth = areaWidth;
        this.areaHeight = areaHeight;
        this.trees = [];
        this.fires = [];
        this.trunkTexture = trunkTexture; // textura do tronco
        this.foliageTexture = foliageTexture; // textura da folhagem
        this.fireTexture = fireTexture; // textura do fogo
        this.seed = seed; // semente para o gerador de números aleatórios

        this.random = this.seededRandom(seed); 

        this.initForest();
    }

    seededRandom(seed) {
        let s = seed;
        return function() {
            s = Math.sin(s) * 10000;
            return s - Math.floor(s);
        };
    }
    
    update(t) {
        // Update ground fires
        for (const { fire } of this.fires) {
            fire.update(t);
        }
        
        // Update tree flames
        for (const { flames } of this.trees) {
            if (flames) {
                for (const { flame } of flames) {
                    flame.update(t);
                }
            }
        }
    }
    
    initForest() {
        const cellWidth = this.areaWidth / this.cols;
        const cellHeight = this.areaHeight / this.rows;

        // zona central da floresta para fogos
        const fireRowStart = Math.floor(this.rows / 2) - 1;
        const fireRowEnd = fireRowStart + 2;
        const fireColStart = Math.floor(this.cols / 2) - 1;
        const fireColEnd = fireColStart + 2;

        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const rotationAngle = (Math.random() * 20) - 10;
                const rotationAxis = Math.random() < 0.5 ? 'x' : 'z';
                const trunkRadius = 0.2 + Math.random() * 0.3;
                const height = 2 + Math.random() * 3;
                const foliageColor = [
                    0.2 + Math.random() * 0.6,
                    0.5 + Math.random() * 0.5,
                    0.2 + Math.random() * 0.3
                ];
                const trunkColor = [0.4, 0.2, 0.1];

                const offsetX = (Math.random() - 0.5) * cellWidth * 0.4;
                const offsetZ = (Math.random() - 0.5) * cellHeight * 0.4;

                const x = col * cellWidth - this.areaWidth / 2 + offsetX;
                const z = row * cellHeight - this.areaHeight / 2 + offsetZ;

                const tree = new MyTree(this.scene, {
                    rotationAngle,
                    rotationAxis,
                    trunkRadius,
                    height,
                    foliageColor,
                    trunkColor,
                    trunkTexture: this.trunkTexture,
                    foliageTexture: this.foliageTexture
                });

                this.trees.push({ tree, x, z });

                const inFireZone = row >= fireRowStart && row <= fireRowEnd &&
                                col >= fireColStart && col <= fireColEnd;

                if (inFireZone) {
                    const numFires = 1 + Math.floor(Math.random() * 3); // entre 1 e 3 fogos por célula
                    for (let i = 0; i < numFires; i++) {
                        const angle = Math.random() * 2 * Math.PI;
                        const distance = trunkRadius + 1 + Math.random() * 0.6; // afastar do tronco

                        const fireX = x + Math.cos(angle) * distance;
                        const fireZ = z + Math.sin(angle) * distance;
                        const fireHeight = 4 + Math.random() * 10; // random height
                        const fireY = fireHeight; // This will bring the base to y=0 after scaling
                        const fire = new MyFire(this.scene, this.fireTexture, fireHeight);
                        this.fires.push({ fire, x: fireX, z: fireZ, y: fireY });
                    }

                    if (Math.random() < 0.8) {
                        // Match exact tree parameters
                        const foliageHeight = height * 0.8;
                        const trunkHeight = foliageHeight * 0.7;
                        const numPyramids = Math.floor(foliageHeight / 0.4);
                        const pyramidHeight = foliageHeight / numPyramids;

                        // Choose a pyramid index (skip the top one)
                        const pyramidIndex = Math.floor(numPyramids * 0.5); // mid-upper

                        // Accumulate height up to selected pyramid (replicating MyTree logic)
                        let flameY = height * 0.2 - pyramidHeight * 0.3;
                        for (let i = 0; i < pyramidIndex; i++) {
                            const heightScale = pyramidHeight * 1.3;
                            flameY += heightScale * 0.5;
                        }

                        const scaleFactor = 1 - (pyramidIndex / numPyramids);
                        const pyramidBaseWidth = trunkRadius * 2.4 * scaleFactor;

                        // Pick a face (angle) of the pyramid
                        const angle = Math.floor(Math.random() * 6) * (Math.PI / 3);

                        // Flame position on that face
                        const offsetX = Math.cos(angle) * pyramidBaseWidth;
                        const offsetZ = Math.sin(angle) * pyramidBaseWidth;

                        const flames = [{
                            flame: new MyFlame(this.scene, this.fireTexture),
                            offsetX,
                            offsetZ,
                            height: flameY
                        }];

                        this.trees[this.trees.length - 1].flames = flames;

                    }
                }
            }
        }
    }


    display() {
        // First draw all trees (no shaders)
        for (const { tree, x, z } of this.trees) {
            this.scene.pushMatrix();
            this.scene.translate(x/2, 0, z/2);
            tree.display();
            this.scene.popMatrix();
        }

        // Store current shader
        const oldShader = this.scene.activeShader;

        // Now draw all shaded objects together
        // Set shader once 
         
        this.scene.setActiveShader(this.fires[0]?.fire.fireShader);
        // Draw ground fires
        for (const { fire, x, z, y } of this.fires) {
            this.scene.pushMatrix();
            this.scene.translate(x/2, 1, z/2); 
            this.scene.scale(0.3, 0.10, 0.3);
            fire.display();
            this.scene.popMatrix();
        }

    // 2. DESENHAR TODAS AS FLAMES (com flameShader)
        let hasFlames = false;
        for (const t of this.trees) {
            if (t.flames && t.flames.length > 0) {
                hasFlames = true;
                break;
            }
        }
        
        if (hasFlames) {
            // Encontra primeira flame e seu shader
            let flameShader = null;
            for (const t of this.trees) {
                if (t.flames && t.flames.length > 0) {
                    flameShader = t.flames[0].flame.flameShader;
                    break;
                }
            }
            
            // Ativa o flameShader UMA VEZ
            this.scene.setActiveShader(flameShader);
            
            // Aplica o material para todas as flames
            let flameMaterial = null;
            for (const t of this.trees) {
                if (t.flames && t.flames.length > 0) {
                    flameMaterial = t.flames[0].flame.flameMaterial;
                    break;
                }
            }
            if (flameMaterial) flameMaterial.apply();
            
            // Desenha todas as flames com o mesmo shader
            for (const { tree, x, z, flames } of this.trees) {
                if (flames) {
                    for (const { flame, offsetX, offsetZ, height } of flames) {
                        this.scene.pushMatrix();
                        this.scene.translate(x/2, 0, z/2);
                        if (tree.rotationAxis === 'x') {
                            this.scene.rotate(tree.rotationAngle * Math.PI / 180, 1, 0, 0);
                        } else {
                            this.scene.rotate(tree.rotationAngle * Math.PI / 180, 0, 0, 1);
                        }
                        this.scene.translate(offsetX, height - 0.2, offsetZ);
                        this.scene.scale(0.8, 0.4, 0.8);
                        
                        // Desenha os diamantes sem trocar shader
                        this.scene.pushMatrix();
                        this.scene.scale(0.25, 1, 0.25);
                        this.scene.rotate(Math.PI / 4, 0, 1, 0);
                        flame.diamond1.display();
                        this.scene.popMatrix();
                        
                        this.scene.pushMatrix();
                        this.scene.scale(0.25, 1, 0.25);
                        this.scene.rotate(-Math.PI / 4, 0, 1, 0);
                        flame.diamond2.display();
                        this.scene.popMatrix();
                        
                        this.scene.popMatrix();
                    }
                }
            }
        }
        // Restore original shader once at the end
        this.scene.setActiveShader(oldShader);
    }
}