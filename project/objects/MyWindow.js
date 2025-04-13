import {CGFobject, CGFtexture, CGFappearance} from '../../lib/CGF.js';
import {MyQuad} from './MyQuad.js';
/**
 * MyWindow
 * @constructor
 * @param scene - Reference to MyScene object
 * @param texture - Texture for the window
 */

class MyWindow extends CGFobject {
    constructor(scene, texture) {
      super(scene);
      this.quad = new MyQuad(scene);
      this.windowTexture = new CGFtexture(scene, texture);

      this.material = new CGFappearance(scene);
      this.material.setAmbient(0.8, 0.8, 0.8, 1.0);
      this.material.setDiffuse(0.8, 0.8, 0.8, 1.0);
      this.material.setSpecular(0.1, 0.1, 0.1, 1.0);
      this.material.setShininess(10.0);
      this.material.setTexture(this.windowTexture);
    }

  
    display() {
      this.material.apply();
      this.quad.display();
    }
}

export { MyWindow };

