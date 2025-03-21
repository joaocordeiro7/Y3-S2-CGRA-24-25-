import {CGFobject} from '../lib/CGF.js';
/**
 * MyDiamond
 * @constructor
 * @param scene - Reference to MyScene object
 * @param {Array} coords - Array of texture coordinates (optional)
 */
export class MyTriangle extends CGFobject {
	constructor(scene, coords) {
		super(scene);
		this.initBuffers();
		if (coords != undefined)
			this.updateTexCoords(coords);
    }
    
    initBuffers() {
        this.vertices = [
            -1, 1, 0,
            -1, -1, 0,
            1, -1, 0,

            -1, 1, 0,
            -1, -1, 0,
            1, -1, 0
        ];

        //Counter-clockwise reference of vertices
        this.indices = [
            2, 0, 1,
            
            4, 3, 5
        ];

        this.normals = [
            0, 0, 1, 0, 0, 1, 0, 0, 1,
            0, 0, -1, 0, 0, -1, 0, 0, -1
        ];

        this.texCoords = [
            0, 0,
            0, 1,
            1, 1,

            0, 0,
            0, 1,
            1, 1
        ]

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }

    updateTexCoords(texCoords) {
        this.texCoords = texCoords;
        this.updateTexCoordsGLBuffers();
    }
}

