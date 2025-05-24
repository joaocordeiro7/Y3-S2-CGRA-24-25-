import { CGFobject } from '../../lib/CGF.js';

export class MyWavyTriangle extends CGFobject {
    constructor(scene, subdivisions = 20) {
        super(scene);
        this.subdivisions = subdivisions;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.texCoords = [];

        const N = this.subdivisions;

        // Generate vertices and texCoords
        for (let i = 0; i <= N; i++) {
            for (let j = 0; j <= i; j++) {
                const u = j / (i === 0 ? 1 : i);
                const v = i / N;
                // Barycentric coordinates for triangle (-1,-1,0), (1,-1,0), (0,1,0)
                const x = (1 - v) * (-1) + v * (1 - u) * (1) + v * u * (0);
                const y = (1 - v) * (-1) + v * (1 - u) * (-1) + v * u * (1);
                const z = 0;
                this.vertices.push(x, y, z);
                this.texCoords.push(u, v);
            }
        }

        // Generate indices
        let idx = 0;
        for (let i = 0; i < N; i++) {
            let rowStart = (i * (i + 1)) / 2;
            let nextRowStart = ((i + 1) * (i + 2)) / 2;
            for (let j = 0; j < i; j++) {
                // Lower triangle
                this.indices.push(rowStart + j, nextRowStart + j, nextRowStart + j + 1);
                this.indices.push(nextRowStart + j + 1, nextRowStart + j, rowStart + j); // backface
        
                // Upper triangle
                this.indices.push(rowStart + j, nextRowStart + j + 1, rowStart + j + 1);
                this.indices.push(rowStart + j + 1, nextRowStart + j + 1, rowStart + j); // backface
            }
            // Last triangle in the row (left edge)
            this.indices.push(rowStart + i, nextRowStart + i, nextRowStart + i + 1);
            this.indices.push(nextRowStart + i + 1, nextRowStart + i, rowStart + i); // backface
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}