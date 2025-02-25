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
            0.5, 0.5, 0.5,
            -0.5, 0.5, 0.5,
            0.5, 0.5, -0.5,
            -0.5, 0.5, -0.5,
            0.5, -0.5, 0.5,
            -0.5, -0.5, 0.5,
            0.5, -0.5, -0.5,
            -0.5, -0.5, -0.5
        ];

        //Counter-clockwise reference of vertices
        this.indices = [
            //face 1
            0, 2 ,1,
            2, 3, 1,

            //face 2
            4, 5, 6,
            7, 6, 5,

            //face 3
            0, 1, 4,
            5, 4, 1,

            //face 4
            4, 6, 0,
            2, 0, 6,

            //face 5
            2, 6, 3,
            7, 3, 6,

            //face 6
            1, 3, 5,
            7, 5, 3
        ];

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;
        
        this.initGLBuffers();
    }
}

