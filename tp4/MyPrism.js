import {CGFobject} from '../lib/CGF.js';
/**
 * MyQuand
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyPrism extends CGFobject {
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

        for (let stack = 0; stack < this.stacks; stack++) {
            let z1 = stack * stackHeight - 0.5;
            let z2 = (stack + 1) * stackHeight - 0.5;

            for (let i = 0; i < this.slices; i++) {
                let theta1 = i * angle;
                let theta2 = (i + 1) * angle;

                let x1 = Math.cos(theta1);
                let y1 = Math.sin(theta1);
                let x2 = Math.cos(theta2);
                let y2 = Math.sin(theta2);

                // vertices para cada stack
                this.vertices.push(x1, y1, z1);
                this.vertices.push(x2, y2, z1);
                this.vertices.push(x1, y1, z2);
                this.vertices.push(x2, y2, z2);

                // calcular normal perpendicular a cada face
                let normal = [
                    y2 - y1,
                    -(x2 - x1),
                    0
                ];

                // normalizar
                let normSize = Math.sqrt(normal[0] * normal[0] + normal[1] * normal[1] + normal[2] * normal[2]);
                normal[0] /= normSize;
                normal[1] /= normSize;
                normal[2] /= normSize;

                // normais para cada vertice
                this.normals.push(...normal);
                this.normals.push(...normal);
                this.normals.push(...normal);
                this.normals.push(...normal);

                let baseIndex = stack * this.slices * 4 + i * 4;

                // faces laterais (2 triangulos por face)
                this.indices.push(baseIndex, baseIndex + 1, baseIndex + 2);
                this.indices.push(baseIndex + 1, baseIndex + 3, baseIndex + 2);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}

