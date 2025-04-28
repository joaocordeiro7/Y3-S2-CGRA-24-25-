import {CGFobject} from '../../lib/CGF.js';

export class MyCross extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
            // Horizontal bar - front face
            -3.0, -0.15, 0.0, 
             3.0, -0.15, 0.0, 
             3.0,  0.15, 0.0, 
            -3.0,  0.15, 0.0,

            // Vertical bar - front face
            -0.15, -3.0, 0.0, 
             0.15, -3.0, 0.0, 
             0.15,  3.0, 0.0, 
            -0.15,  3.0, 0.0,

            // Horizontal bar - back face
            -3.0, -0.15, 0.0, 
             3.0, -0.15, 0.0, 
             3.0,  0.15, 0.0, 
            -3.0,  0.15, 0.0,

            // Vertical bar - back face
            -0.15, -3.0, 0.0, 
             0.15, -3.0, 0.0, 
             0.15,  3.0, 0.0, 
            -0.15,  3.0, 0.0
        ];

        this.indices = [
            // Front faces
            0, 1, 2,
            0, 2, 3,
            4, 5, 6,
            4, 6, 7,

            // Back faces
            10, 9, 8,
            11, 10, 8,
            14, 13, 12,
            15, 14, 12
        ];

        this.normals = [
            // Front normals (pointing +Z)
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,

            // Back normals (pointing -Z)
            0, 0, -1,
            0, 0, -1,
            0, 0, -1,
            0, 0, -1,
            0, 0, -1,
            0, 0, -1,
            0, 0, -1,
            0, 0, -1
        ];

        this.texCoords = [
            // Horizontal bar front
            0, 1,
            1, 1,
            1, 0,
            0, 0,

            // Vertical bar front
            0, 1,
            1, 1,
            1, 0,
            0, 0,

            // Horizontal bar back
            0, 1,
            1, 1,
            1, 0,
            0, 0,

            // Vertical bar back
            0, 1,
            1, 1,
            1, 0,
            0, 0
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}