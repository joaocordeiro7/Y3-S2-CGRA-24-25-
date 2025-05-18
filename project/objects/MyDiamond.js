import {CGFobject} from '../../lib/CGF.js';
/**
 * MyDiamond
 * @constructor
 * @param scene - Reference to MyScene object
 */


export class MyDiamond extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
            0, -0.3, 0,  // 0 - bottom (shorter)
            0,  0.8, 0,  // 1 - top (taller)
            -0.3, 0.0, 0, // 2 - left
            0.3, 0.0, 0   // 3 - right
        ];

        this.indices = [
            1, 2, 0,
            3, 1, 0,
            2, 1, 0,    // left triangle back
            1, 3, 0     // right triangle back
        ];

        this.normals = [
            0, 0, 1, // bottom
            0, 0, 1, // top
            0, 0, 1, // left
            0, 0, 1  // right
        ];

        this.texCoords = [
            0.5, 1.0,  // bottom
            0.5, 0.0,  // top
            0.0, 0.5,  // left
            1.0, 0.5   // right
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}

