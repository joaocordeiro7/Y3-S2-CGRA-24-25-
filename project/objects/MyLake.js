import { CGFobject } from '../../lib/CGF.js';

/**
 * MyLake
 * @constructor
 * @param scene - Reference to MyScene object
 */

export class MyLake extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const radius = 1;
        const numSides = 6;
        const angleIncrement = (2 * Math.PI) / numSides;

        this.vertices.push(0, 0, 0);
        this.normals.push(0, 0, 1);
        this.texCoords.push(0.5, 0.5);

        for (let i = 0; i <= numSides; i++) {
            const angle = i * angleIncrement;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            this.vertices.push(x, y, 0);
            this.normals.push(0, 0, 1);
            this.texCoords.push((x + 1) / 2, (y + 1) / 2);
        }

        for (let i = 1; i <= numSides; i++) {
            this.indices.push(0, i, i + 1);
        }

        

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}