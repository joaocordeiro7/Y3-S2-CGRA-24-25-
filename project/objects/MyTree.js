import {CGFobject} from '../../lib/CGF.js';
import { MyPyramid } from './MyPyramid.js';
/**
 * MyTree
 * @constructor
 * @param scene - Reference to MyScene object
 * @param options - Object with customizable parameters  
 */

class MyTree extends CGFobject {
    constructor(scene, options) {
      super(scene);
  
      this.scene = scene;
  
      // parametros
      this.rotationAngle = options.rotationAngle || 0;
      this.rotationAxis = options.rotationAxis || 'x';
      this.trunkRadius = options.trunkRadius || 0.2;
      this.height = options.height || 2;
      this.foliageColor = options.foliageColor || [0, 1, 0]; 
      this.trunkColor = options.trunkColor || [0.5, 0.25, 0.08];
      this.trunkTexture = options.trunkTexture || null; 
      this.foliageTexture = options.foliageTexture || null;
  
      
      this.foliageHeight = this.height * 0.8;
      this.trunkHeight = this.foliageHeight * 0.7;
      this.numPyramids = Math.floor(this.foliageHeight / 0.4);
      this.pyramidHeight = this.foliageHeight / this.numPyramids;
  
      this.trunk = new MyPyramid(scene, 60, 1); 
      this.foliage = [];
  
      for (let i = 0; i < this.numPyramids; i++) {
        this.foliage.push(new MyPyramid(scene, 6)); // escolher nº de faces 
      }
    }
  
    display() {
      this.scene.pushMatrix();
  
      // inclinação
      if (this.rotationAxis === 'x') {
        this.scene.rotate(this.rotationAngle * Math.PI / 180, 1, 0, 0);
      } else {
        this.scene.rotate(this.rotationAngle * Math.PI / 180, 0, 0, 1);
      }
  
      // tronco
      this.scene.pushMatrix();
      this.scene.scale(this.trunkRadius, this.trunkHeight, this.trunkRadius);
      this.scene.setDiffuse(...this.trunkColor, 1);
      this.scene.setAmbient(...this.trunkColor, 1);
      this.trunkTexture.bind();
      this.trunk.display();
      this.scene.popMatrix();
  
      // pirâmides da copa;
      const foliageStart = this.height * 0.2;
      let currentHeight = foliageStart - this.pyramidHeight * 0.3;
      for (let i = 0; i < this.numPyramids; i++) {
        this.scene.pushMatrix();

        const scaleFactor = 1 - (i / this.numPyramids);
        const baseScale = this.trunkRadius * 2.4 * scaleFactor;
        const heightScale = this.pyramidHeight * 1.3 
        
        this.scene.translate(0, currentHeight, 0);
        this.scene.scale(baseScale, heightScale, baseScale);
        this.scene.setDiffuse(...this.foliageColor, 1);
        this.scene.setAmbient(...this.foliageColor, 1);
        this.foliageTexture.bind();
        this.foliage[i].display();
        this.scene.popMatrix();

        currentHeight += heightScale * 0.5;
      }
  
      this.scene.popMatrix();
    }
}

export { MyTree };