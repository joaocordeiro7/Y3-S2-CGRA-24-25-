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
            // Face +Z (frente)
            0.5, 0.5, 0.5,   -0.5, 0.5, 0.5,   0.5, -0.5, 0.5,  -0.5, -0.5, 0.5,
            // Face -Z (trás)
            0.5, 0.5, -0.5,  -0.5, 0.5, -0.5,  0.5, -0.5, -0.5, -0.5, -0.5, -0.5,
            // Face +X (direita)
            0.5, 0.5, 0.5,    0.5, -0.5, 0.5,   0.5, 0.5, -0.5,   0.5, -0.5, -0.5,
            // Face -X (esquerda)
            -0.5, 0.5, 0.5,  -0.5, -0.5, 0.5,  -0.5, 0.5, -0.5,  -0.5, -0.5, -0.5,
            // Face +Y (cima)
            0.5, 0.5, 0.5,    0.5, 0.5, -0.5,   -0.5, 0.5, 0.5,  -0.5, 0.5, -0.5,
            // Face -Y (baixo)
            0.5, -0.5, 0.5,   0.5, -0.5, -0.5,  -0.5, -0.5, 0.5, -0.5, -0.5, -0.5,
        ];

        this.indices = [
            // Face +Z (frente)
            0, 1, 2,   1, 3, 2,
            // Face -Z (trás)
            4, 6, 5,   5, 6, 7,
            // Face +X (direita)
            8, 9, 10,  9, 11, 10,
            // Face -X (esquerda)
            12, 14, 13,  13, 14, 15,
            // Face +Y (cima)
            16, 17, 18,  17, 19, 18,
            // Face -Y (baixo)
            20, 22, 21,  21, 22, 23
        ];

        this.normals = [
            // Face +Z (0, 0, 1)
            0, 0, 1,   0, 0, 1,   0, 0, 1,   0, 0, 1,
            // Face -Z (0, 0, -1)
            0, 0, -1,  0, 0, -1,  0, 0, -1,  0, 0, -1,
            // Face +X (1, 0, 0)
            1, 0, 0,   1, 0, 0,   1, 0, 0,   1, 0, 0,
            // Face -X (-1, 0, 0)
            -1, 0, 0,  -1, 0, 0,  -1, 0, 0,  -1, 0, 0,
            // Face +Y (0, 1, 0)
            0, 1, 0,   0, 1, 0,   0, 1, 0,   0, 1, 0,
            // Face -Y (0, -1, 0)
            0, -1, 0,  0, -1, 0,  0, -1, 0,  0, -1, 0
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        
        this.initGLBuffers();
    }
}
