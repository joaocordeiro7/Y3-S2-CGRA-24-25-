import {CGFobject} from '../lib/CGF.js';
/**
 * MyUnitCube
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCube extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            //Face frontal (a que o z atravessa)
            0.5, 0.5, 0.5,    // vertice 0
            -0.5, 0.5, 0.5,    // vertice 1
            0.5, -0.5, 0.5,    // vertice 2
            -0.5, -0.5, 0.5,   // vertice 3

            //Face traseira
            0.5, 0.5, -0.5,    // vertice 4
            -0.5, 0.5, -0.5,   // vertice 5
            0.5, -0.5, -0.5,   // vertice 6
            -0.5, -0.5, -0.5,  // vertice 7

            //Face direita
            0.5, 0.5, 0.5,     // vertice 8 (repetido)
            0.5, -0.5, 0.5,    // vertice 9
            0.5, 0.5, -0.5,    // vertice 10
            0.5, -0.5, -0.5,  // vertice 11

            //Face esquerda
            -0.5, 0.5, 0.5,    // vertice 12 (repetido)
            -0.5, 0.5, -0.5,   // vertice 13
            -0.5, -0.5, 0.5,   // vertice 14
            -0.5, -0.5, -0.5,  // vertice 15

            //Face superior  dir esq tras dir esq
            0.5, 0.5, 0.5,     // vertice 16 (repetido)
            -0.5, 0.5, 0.5,    // vertice 17
            0.5, 0.5, -0.5,    // vertice 18
            -0.5, 0.5, -0.5,   // vertice 19

            //Face inferior
            0.5, -0.5, 0.5,    // vertice 20 (repetido)
            -0.5, -0.5, 0.5,   // vertice 21
            0.5, -0.5, -0.5,   // vertice 22
            -0.5, -0.5, -0.5  // vertice 23
        ];

        this.indices = [
            //Face frontal 
            0, 1, 2,
            1, 3, 2,

            // Face traseira 
            4, 6, 5,
            6,7, 5,

            //Face direita 
            8, 9, 10,
            9, 11, 10,

            //Face esquerda 
            12, 13, 14,
            13, 15, 14,

            //Face superior 
            16, 18, 17,
            18, 19, 17,

            //Face inferior 
            20, 21, 22,
            21, 23, 22
        ];

        this.normals = [
            //Face frontal (normal: 0, 0, 1)
            0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1,

            // Face traseira (normal: 0, 0, -1)
            0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1,

            //Face direita (normal: 1, 0, 0)
            1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0,

            //Face esquerda (normal: -1, 0, 0)
            -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0,

            //Face superior (normal: 0, 1, 0)
            0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0,

            //Face inferior (normal: 0, -1, 0)
            0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0
        ];


        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;
        
        this.initGLBuffers();
    }
}

