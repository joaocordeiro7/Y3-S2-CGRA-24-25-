import { CGFobject } from '../../lib/CGF.js';

export class MyBucket extends CGFobject {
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
        let stackHeight = 2.0 / this.stacks;

        for (let stack = 0; stack <= this.stacks; stack++) {
            let z = stack * stackHeight - 1.0;

            for (let i = 0; i < this.slices; i++) {
                let theta = i * angle;
                let x = Math.cos(theta);
                let y = Math.sin(theta);

                this.vertices.push(x, y, z);
                this.normals.push(x, y, 0);
                this.texCoords.push(i / this.slices, stack / this.stacks);
            }
        }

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

        for (let stack = 0; stack <= this.stacks; stack++) {
            let z = stack * stackHeight - 1.0;

            for (let i = 0; i < this.slices; i++) {
                let theta = i * angle;
                let x = Math.cos(theta);
                let y = Math.sin(theta);

                this.vertices.push(x, y, z);
                this.normals.push(-x, -y, 0);
                this.texCoords.push(i / this.slices, stack / this.stacks);
            }
        }

        let offset = (this.stacks + 1) * this.slices;
        for (let stack = 0; stack < this.stacks; stack++) {
            for (let i = 0; i < this.slices; i++) {
                let current = stack * this.slices + i + offset;
                let next = current + this.slices;
                let nextSlice = (i + 1) % this.slices;

                let nextIndex = stack * this.slices + nextSlice + offset;
                let nextTopIndex = nextIndex + this.slices;

                this.indices.push(current, next, nextIndex);
                this.indices.push(nextIndex, next, nextTopIndex);
            }
        }

        let baseCenterBottomIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, -1.0);
        this.normals.push(0, 0, -1);

        for (let i = 0; i < this.slices; i++) {
            let theta = i * angle;
            let x = Math.cos(theta);
            let y = Math.sin(theta);

            this.vertices.push(x, y, -1.0);
            this.normals.push(0, 0, -1);
        }

        for (let i = 0; i < this.slices; i++) {
            let nextSlice = (i + 1) % this.slices;
            this.indices.push(baseCenterBottomIndex, baseCenterBottomIndex + 1 + nextSlice, baseCenterBottomIndex + 1 + i);
        }

        let baseCenterInnerBottomIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, -1.0);
        this.normals.push(0, 0, 1);

        for (let i = 0; i < this.slices; i++) {
            let theta = i * angle;
            let x = Math.cos(theta);
            let y = Math.sin(theta);

            this.vertices.push(x, y, -1.0);
            this.normals.push(0, 0, 1);
        }

        for (let i = 0; i < this.slices; i++) {
            let nextSlice = (i + 1) % this.slices;
            this.indices.push(baseCenterInnerBottomIndex, baseCenterInnerBottomIndex + 1 + i, baseCenterInnerBottomIndex + 1 + nextSlice);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}