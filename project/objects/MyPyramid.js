import {CGFobject} from '../../lib/CGF.js';
/**
* MyPyramid
* @constructor
 * @param scene - Reference to MyScene object
 * @param slices - number of divisions around the Y axis
 * @param stacks - number of divisions along the Y axis
*/
export class MyPyramid extends CGFobject {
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

        var ang = 0;
        var alphaAng = 2 * Math.PI / this.slices;

        // Lados da pirâmide
        for (var i = 0; i < this.slices; i++) {
            var sa = Math.sin(ang);
            var saa = Math.sin(ang + alphaAng);
            var ca = Math.cos(ang);
            var caa = Math.cos(ang + alphaAng);

            // Triângulo lateral
            this.vertices.push(0, 1, 0); // topo
            this.vertices.push(ca, 0, -sa); // base atual
            this.vertices.push(caa, 0, -saa); // próxima base

            // Normal lateral
            var normal = [
                saa - sa,
                ca * saa - caa * sa,
                caa - ca
            ];

            var nsize = Math.sqrt(normal[0]*normal[0] + normal[1]*normal[1] + normal[2]*normal[2]);
            normal = normal.map(n => n / nsize);

            this.normals.push(...normal, ...normal, ...normal);

            this.indices.push(3*i, 3*i+1, 3*i+2);

            this.texCoords.push(1, 1); // Top vertex
            this.texCoords.push(i / this.slices, 0); // Current base vertex
            this.texCoords.push((i + 1) / this.slices, 0); // Next base vertex
            

            ang += alphaAng;
        }

        // BASE da pirâmide

        let baseCenterIndex = this.vertices.length/3; // guarda índice do centro da base
        this.vertices.push(0, 0, 0); // centro da base
        this.normals.push(0, -1, 0); // normal para baixo
        this.texCoords.push(0.5, 0.5);

        ang = 0;
        for (var i = 0; i < this.slices; i++) {
            var ca = Math.cos(ang);
            var sa = Math.sin(ang);

            this.vertices.push(ca, 0, -sa);
            this.normals.push(0, -1, 0);
            this.texCoords.push(0.5 + 0.5 * ca, 0.5 - 0.5 * sa);

            ang += alphaAng;
        }

        for (var i = 0; i < this.slices; i++) {
            let first = baseCenterIndex;
            let second = baseCenterIndex + 1 + i;
            let third = baseCenterIndex + 1 + ((i + 1) % this.slices);

            this.indices.push(first, third, second); // Ordem para ficar virado para baixo
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    updateBuffers(complexity) {
        this.slices = 3 + Math.round(9 * complexity); 
        this.initBuffers();
        this.initNormalVizBuffers();
    }
}


