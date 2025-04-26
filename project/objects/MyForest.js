import { CGFobject } from '../../lib/CGF.js';
import { MyTree } from './MyTree.js';

export class MyForest extends CGFobject {
    constructor(scene, rows, cols, areaWidth, areaHeight, trunkTexture, foliageTexture) {
        super(scene);
        this.rows = rows;
        this.cols = cols;
        this.areaWidth = areaWidth;
        this.areaHeight = areaHeight;
        this.trees = [];
        this.trunkTexture = trunkTexture; // textura do tronco
        this.foliageTexture = foliageTexture; // textura da folhagem

        this.initForest();
    }

    initForest() {
        const cellWidth = this.areaWidth / this.cols;
        const cellHeight = this.areaHeight / this.rows;

        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const rotationAngle = (Math.random() * 20) - 10;
                const rotationAxis = Math.random() < 0.5 ? 'x' : 'z'; // aleatório entre x e z
                const trunkRadius = 0.2 + Math.random() * 0.3; 
                const height = 2 + Math.random() * 3; 
                const foliageColor = [
                    0.2 + Math.random() * 0.6,
                    0.5 + Math.random() * 0.5,
                    0.2 + Math.random() * 0.3
                ]; // tons de verde aleatórios
                const trunkColor = [0.4, 0.2, 0.1]; // castanho

                // posição aleatória dentro da célula
                const offsetX = (Math.random() - 0.5) * cellWidth * 0.4;
                const offsetZ = (Math.random() - 0.5) * cellHeight * 0.4; 

                const x = col * cellWidth - this.areaWidth / 2 + offsetX;
                const z = row * cellHeight - this.areaHeight / 2 + offsetZ;

                // cria a árvore e adiciona à lista
                const tree = new MyTree(this.scene, {
                    rotationAngle: rotationAngle,
                    rotationAxis: rotationAxis,
                    trunkRadius: trunkRadius,
                    height: height,
                    foliageColor: foliageColor,
                    trunkColor: trunkColor,
                    trunkTexture: this.trunkTexture,
                    foliageTexture: this.foliageTexture
                });
                this.trees.push({ tree, x, z });
            }
        }
    }

    display() {
        for (const { tree, x, z } of this.trees) {
            this.scene.pushMatrix();
            this.scene.translate(x/2, 0, z/2);
            tree.display();
            this.scene.popMatrix();
        }
    }
}