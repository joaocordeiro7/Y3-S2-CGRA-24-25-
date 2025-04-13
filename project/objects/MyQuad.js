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
         0.5,  0.5, 0   // 3: top right
        ];
  
        //Counter-clockwise reference of vertices
        this.indices = [
            0, 1, 2,
            1, 3, 2
        ];

        //Facing Z positive
        this.normals = [
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1
        ];

        this.texCoords = [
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