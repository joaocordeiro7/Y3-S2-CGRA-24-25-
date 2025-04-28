import {CGFobject} from '../../lib/CGF.js';
/**
 * MyQuad
 * @constructor
 * @param scene - Reference to MyScene object
 */

class MyQuad extends CGFobject {
    constructor(scene) {
      super(scene);
  
      this.initBuffers();
    }
  
    initBuffers() {
      this.vertices = [
        -0.5, -0.5, 0,  // 0: bottom left
         0.5, -0.5, 0,  // 1: bottom right
        -0.5,  0.5, 0,  // 2: top left
         0.5,  0.5, 0,  // 3: top right
        -0.5, -0.5, 0,  // 4: bottom left back
         0.5, -0.5, 0,  // 5: bottom right back
        -0.5,  0.5, 0,  // 6: top left back
         0.5,  0.5, 0   // 7: top right back
    ];

    this.indices = [
        // Front face
        0, 1, 2,
        1, 3, 2,
        // Back face
        5, 4, 6,
        5, 6, 7
    ];

    this.normals = [
        // Front normals
        0, 0, 1,
        0, 0, 1,
        0, 0, 1,
        0, 0, 1,
        // Back normals
        0, 0, -1,
        0, 0, -1,
        0, 0, -1,
        0, 0, -1
    ];

        this.texCoords = [
            // Front texture coords
            0, 1,
            1, 1,
            0, 0,
            1, 0,
            // Back texture coords
            0, 1,
            1, 1,
            0, 0,
            1, 0
        ];
  
      this.primitiveType = this.scene.gl.TRIANGLES;
      this.initGLBuffers();
    }
}
  
export { MyQuad };