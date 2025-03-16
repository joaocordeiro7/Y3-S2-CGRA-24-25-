import {CGFobject} from '../lib/CGF.js';
/**
 * MyQuand
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyCylinder extends CGFobject {
    constructor(scene, slices, stacks) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.initBuffers();
    }

   
    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];

        let angle = (2 * Math.PI) / this.slices;
        let stackHeight = 1.0 / this.stacks;

        // vertices e normais 
        for (let stack = 0; stack <= this.stacks; stack++) {
            let z = stack * stackHeight - 0.5; // altura no centro do eixo Z

            for (let i = 0; i < this.slices; i++) {
                let theta = i * angle;
                let x = Math.cos(theta);
                let y = Math.sin(theta);

                this.vertices.push(x, y, z);

            // posição no plano XY normalizada
                this.normals.push(x, y, 0);
            }
        }

        // indices das faces laterais
        for (let stack = 0; stack < this.stacks; stack++) {
            for (let i = 0; i < this.slices; i++) {
                let current = stack * this.slices + i;
                let next = current + this.slices;
                let nextSlice = (i + 1) % this.slices; // loop circular

                let nextIndex = stack * this.slices + nextSlice;
                let nextTopIndex = nextIndex + this.slices;

                this.indices.push(current, nextIndex, next);
                this.indices.push(nextIndex, nextTopIndex, next);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}

