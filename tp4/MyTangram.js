import { CGFscene, CGFcamera, CGFaxis, CGFobject, CGFappearance } from "../lib/CGF.js";
import { MyDiamond } from "./MyDiamond.js";
import { MyParallelogram } from "./MyParallelogram.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";
import { MyTriangleBig } from "./MyTriangleBig.js";

export class MyTangram extends CGFobject {
    constructor(scene) {
      super(scene);
      this.diamond = new MyDiamond(scene);
      this.parallelogram = new MyParallelogram(scene);
      this.triangle1 = new MyTriangle(scene);
      this.triangle2 = new MyTriangle(scene);
      this.triangle3 = new MyTriangle(scene);
      this.triangle4 = new MyTriangleSmall(scene);
      this.triangle5 = new MyTriangle(scene);

      this.materialDiamond = new CGFappearance(scene);
      this.materialDiamond.setDiffuse(1, 1, 1, 1);
      this.materialDiamond.setSpecular(1,1,1,1);
      this.materialDiamond.setShininess(100);
  
      this.materialParallelogram = new CGFappearance(scene);
      this.materialParallelogram.setDiffuse(1, 1, 1, 1);
      this.materialParallelogram.setSpecular(1,1,1,1);
      this.materialParallelogram.setShininess(100);
  
      this.materialTriangle1 = new CGFappearance(scene);
      this.materialTriangle1.setDiffuse(1, 1, 1, 1); 
      this.materialTriangle1.setSpecular(1,1,1,1);
      this.materialTriangle1.setShininess(100);
  
      this.materialTriangle2 = new CGFappearance(scene);
      this.materialTriangle2.setDiffuse(1, 1, 1, 1); 
      this.materialTriangle2.setSpecular(1,1,1,1);
      this.materialTriangle2.setShininess(100);
  
      this.materialTriangle3 = new CGFappearance(scene);
      this.materialTriangle3.setDiffuse(1, 1, 1, 1); 
      this.materialTriangle3.setSpecular(1,1,1,1);
      this.materialTriangle3.setShininess(100);
  
      this.materialTriangle4 = new CGFappearance(scene);
      this.materialTriangle4.setDiffuse(1, 1, 1, 1); 
      this.materialTriangle4.setSpecular(1,1,1,1);
      this.materialTriangle4.setShininess(100);
  
      this.materialTriangle5 = new CGFappearance(scene);
      this.materialTriangle5.setDiffuse(1, 0, 0, 1); 
      this.materialTriangle5.setSpecular(1,1,1,1);
      this.materialTriangle5.setShininess(100);
    }

    loadDiamondTexture(texture) {
        this.materialDiamond.loadTexture(texture);
    }

    loadParallelogramTexture(texture) {
        this.materialParallelogram.loadTexture(texture);
    }

    loadTriangle4Texture(texture) {
        this.materialTriangle4.loadTexture(texture);
    }

    loadTriangle1Texture(texture) {
        this.triangle1.updateTexCoords([
            1, 0,
            0.5, 0.5,
            1, 1,

            1, 0,
            0.5, 0.5,
            1, 1
          ]
        )
        this.materialTriangle1.loadTexture(texture);
    }

    loadTriangle2Texture(texture) {
        this.triangle2.updateTexCoords([
            0, 0,
            0.5, 0.5,
            1, 0,

            0, 0,
            0.5, 0.5,
            1, 0
          ]
        )
        this.materialTriangle2.loadTexture(texture);
    }

    loadTriangle3Texture(texture) {
        this.triangle3.updateTexCoords([
            0, 0.5,
            0.25, 0.25,
            0, 0,

            0, 0.5,
            0.25, 0.25,
            0, 0            
          ]
        )
        this.materialTriangle3.loadTexture(texture);
    }

    loadTriangle5Texture(texture) {
        this.triangle5.updateTexCoords([
            0.75, 0.75,
            0.5, 0.5,
            0.25, 0.75,

            0.75, 0.75,
            0.5, 0.5,
            0.25, 0.75
          ]
        )
        this.materialTriangle5.loadTexture(texture);
    }

    display() {
        this.scene.pushMatrix();
        var translateDiamond = [
          1, 0, 0, 0,
          0, 1, 0, 0,
          0, 0, 1, 0,
          -1.5, 3, 0, 1
        ];
        this.scene.multMatrix(translateDiamond);
        this.materialDiamond.apply();
        this.diamond.display();
        this.scene.popMatrix();
    
        this.scene.pushMatrix();
        this.materialTriangle1.apply();
        this.scene.translate(-0.75, 1.25, 0);
        this.triangle1.display();
        this.scene.popMatrix();
    
        this.scene.pushMatrix();
        this.materialTriangle2.apply();
        this.scene.rotate(-Math.PI / 2, 0, 0, 1);
        this.scene.translate(0.75, 0.5, 0);
        this.triangle2.display();
        this.scene.popMatrix();
    
        this.scene.pushMatrix();
        this.materialTriangle3.apply();
        this.scene.scale(0.5, 0.5, 0.5);
        this.scene.rotate(-3 * Math.PI / 4, 0, 0, 1);
        this.scene.translate(-2.75, 2.05, 0);
        this.triangle3.display();
        this.scene.popMatrix();
    
        this.scene.pushMatrix();
        this.materialParallelogram.apply();
        this.scene.translate(-2.8, 3, 0);
        this.scene.scale(-0.75, 0.75, 0.75);
        this.scene.rotate(-3 * Math.PI / 4, 0, 0, 1);
        this.parallelogram.display();
        this.scene.popMatrix();
    
        this.scene.pushMatrix();
        this.materialTriangle4.apply();
        this.scene.translate(0.5, -1.75, 0);
        this.triangle4.display();
        this.scene.popMatrix();
    
        this.scene.pushMatrix();
        this.materialTriangle5.apply();
        this.scene.translate(1.75, -2, 0);
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.scene.scale(0.5, 0.5, 0.5);
        this.triangle5.display();
        this.scene.popMatrix();
      }

      enableNormalViz() {
        this.diamond.enableNormalViz();
        this.parallelogram.enableNormalViz();
        this.triangle1.enableNormalViz();
        this.triangle2.enableNormalViz();
        this.triangle3.enableNormalViz();
        this.triangle4.enableNormalViz();
        this.triangle5.enableNormalViz();
    }
    
    disableNormalViz() {
        this.diamond.disableNormalViz();
        this.parallelogram.disableNormalViz();
        this.triangle1.disableNormalViz();
        this.triangle2.disableNormalViz();
        this.triangle3.disableNormalViz();
        this.triangle4.disableNormalViz();
        this.triangle5.disableNormalViz();
    }
  }