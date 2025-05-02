import { CGFobject } from '../../lib/CGF.js';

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
        this.texCoords = [];

        let angle = (2 * Math.PI) / this.slices;
        let stackHeight = 1.0 / this.stacks;

        // Corpo lateral
        for (let stack = 0; stack <= this.stacks; stack++) {
            let z = stack * stackHeight - 0.5; // altura no centro do eixo Z

            for (let i = 0; i < this.slices; i++) {
                let theta = i * angle;
                let x = Math.cos(theta);
                let y = Math.sin(theta);

                this.vertices.push(x, y, z);
                this.normals.push(x, y, 0); // normal na direção radial
            }
        }

        // Ligações laterais
        for (let stack = 0; stack < this.stacks; stack++) {
            for (let i = 0; i < this.slices; i++) {
                let current = stack * this.slices + i;
                let next = current + this.slices;
                let nextSlice = (i + 1) % this.slices;

                let nextIndex = stack * this.slices + nextSlice;
                let nextTopIndex = nextIndex + this.slices;

                this.indices.push(current, nextIndex, next);
                this.indices.push(nextIndex, nextTopIndex, next);
            }
        }

        // --- BASES (agora o bom) ---

        let baseCenterBottomIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, -0.5); // centro da base de baixo
        this.normals.push(0, 0, -1);     // normal para baixo

        for (let i = 0; i < this.slices; i++) {
            let theta = i * angle;
            let x = Math.cos(theta);
            let y = Math.sin(theta);

            this.vertices.push(x, y, -0.5);
            this.normals.push(0, 0, -1); // normal para baixo
        }

        for (let i = 0; i < this.slices; i++) {
            let nextSlice = (i + 1) % this.slices;
            this.indices.push(baseCenterBottomIndex, baseCenterBottomIndex + 1 + nextSlice, baseCenterBottomIndex + 1 + i);
        }

        let baseCenterTopIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, 0.5); // centro da base de cima
        this.normals.push(0, 0, 1);    // normal para cima

        for (let i = 0; i < this.slices; i++) {
            let theta = i * angle;
            let x = Math.cos(theta);
            let y = Math.sin(theta);

            this.vertices.push(x, y, 0.5);
            this.normals.push(0, 0, 1); // normal para cima
        }

        for (let i = 0; i < this.slices; i++) {
            let nextSlice = (i + 1) % this.slices;
            this.indices.push(baseCenterTopIndex, baseCenterTopIndex + 1 + i, baseCenterTopIndex + 1 + nextSlice);
        }

        // Texture coordinates
        for (let stack = 0; stack <= this.stacks; stack++) {
            let t = stack / this.stacks;

            for (let i = 0; i < this.slices; i++) {
            let s = i / this.slices;
            this.texCoords.push(s, t);
            }
        }

        // Texture coordinates for bottom base
        this.texCoords.push(0.5, 0.5); // Center of the bottom base
        for (let i = 0; i < this.slices; i++) {
            let theta = i * angle;
            let x = 0.5 + 0.5 * Math.cos(theta);
            let y = 0.5 + 0.5 * Math.sin(theta);
            this.texCoords.push(x, y);
        }

        // Texture coordinates for top base
        this.texCoords.push(0.5, 0.5); // Center of the top base
        for (let i = 0; i < this.slices; i++) {
            let theta = i * angle;
            let x = 0.5 + 0.5 * Math.cos(theta);
            let y = 0.5 + 0.5 * Math.sin(theta);
            this.texCoords.push(x, y);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}