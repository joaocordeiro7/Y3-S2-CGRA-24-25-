import {CGFobject, CGFappearance, CGFtexture} from '../../lib/CGF.js';
import {MyQuad} from './MyQuad.js';
import {MyWindow} from './MyWindow.js';
import {MyPlane} from './MyPlane.js';
/**
 * MyBuilding.js
 * @constructor
    * @param scene - Reference to MyScene object
    * @param width - Largura total do edifício
    * @param numFloors - Número de andares
    * @param windowsPerFloor - Número de janelas por andar
    * @param windowTexture - Textura para as janelas
    * @param buildingColor - Cor do edifício (RGBA)
    */

class MyBuilding extends CGFobject {
    constructor(scene, width, numFloors, windowsPerFloor, windowTexture, buildingColor) {
        super(scene);
        this.scene = scene;
    
        // params
        this.totalWidth = width;
        this.numFloors = numFloors;
        this.windowsPerFloor = windowsPerFloor;
        this.windowTexture = windowTexture;
        this.buildingColor = buildingColor;
    
        // proportions
        this.centralWidth = width / 3;
        this.sideWidth = this.centralWidth;
        this.centralDepth = this.centralWidth;
        this.sideDepth = this.centralDepth * 0.8;   
        this.moduleRetreat = this.centralDepth * 0.1; 
    
        // module heights
        this.floorHeight = 1.2;
        this.sideHeight = (this.numFloors - 1) * this.floorHeight;
        this.centralHeight = this.numFloors * this.floorHeight;
    
        // elements
        this.quad = new MyQuad(this.scene);
        this.door = new MyQuad(this.scene);
        this.window = new MyWindow(this.scene, windowTexture);
        this.sign = new MyQuad(this.scene);
        this.roof = new MyQuad(this.scene);
        
        // textures

        // building texture
        this.texture = new CGFappearance(this.scene);
        this.texture.setAmbient(0.4, 0.4, 0.4, 1);    
        this.texture.setDiffuse(0.6, 0.6, 0.6, 1);
        this.texture.setSpecular(0.1, 0.1, 0.1, 1);   
        this.texture.setShininess(5.0);

        this.doorTexture = new CGFtexture(this.scene, "textures/door.jpg");
        this.doorMaterial = new CGFappearance(this.scene);
        this.doorMaterial.setAmbient(0.4, 0.4, 0.4, 1);    
        this.doorMaterial.setDiffuse(0.6, 0.6, 0.6, 1);    
        this.doorMaterial.setSpecular(0.1, 0.1, 0.1, 1);   
        this.doorMaterial.setShininess(5.0);                
        this.doorMaterial.setTexture(this.doorTexture);
        
        this.signTexture = new CGFtexture(this.scene, "textures/sign.jpg");
        this.signMaterial = new CGFappearance(this.scene);
        this.signMaterial.setAmbient(0.4, 0.4, 0.4, 1);    
        this.signMaterial.setDiffuse(0.6, 0.6, 0.6, 1);    
        this.signMaterial.setSpecular(0.1, 0.1, 0.1, 1);   
        this.signMaterial.setShininess(5.0);                
        this.signMaterial.setTexture(this.signTexture);

        this.roofTexture = new CGFtexture(this.scene, "textures/heliport.png");
        this.roofMaterial = new CGFappearance(this.scene);
        this.roofMaterial.setAmbient(0.4, 0.4, 0.4, 1);
        this.roofMaterial.setDiffuse(0.6, 0.6, 0.6, 1);
        this.roofMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.roofMaterial.setShininess(5.0);
        this.roofMaterial.setTexture(this.roofTexture);
    }
  
    display() {
      // left module
      this.scene.pushMatrix();
      this.scene.translate(-this.centralWidth/2 - this.sideWidth/2, this.sideHeight / 2, -this.moduleRetreat);
      this.displayModule(this.sideWidth, this.sideHeight, false, this.sideDepth);
      this.scene.popMatrix();
  
      // central module
      this.scene.pushMatrix();
      this.scene.translate(0, this.centralHeight / 2, 0);
      this.displayModule(this.centralWidth, this.centralHeight, true, this.centralDepth);
      this.scene.popMatrix();
  
      // right module
      this.scene.pushMatrix();
      this.scene.translate(this.centralWidth/2 + this.sideWidth/2, this.sideHeight / 2, -this.moduleRetreat);
      this.displayModule(this.sideWidth, this.sideHeight, false, this.sideDepth);
      this.scene.popMatrix();
    }
  
    displayModule(width, height, isCentral = false, depth) {
        this.texture.apply();
  
        // Front face
        this.scene.pushMatrix();
        this.scene.translate(0, 0, depth/2);
        this.scene.scale(width, height, 1);
        this.quad.display();
        this.scene.popMatrix();

        // Back face
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -depth/2);
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.scene.scale(width, height, 1);
        this.quad.display();
        this.scene.popMatrix();

        // Left face
        this.scene.pushMatrix();
        this.scene.translate(-width/2, 0, 0);
        this.scene.rotate(-Math.PI/2, 0, 1, 0);
        this.scene.scale(depth, height, 1);
        this.quad.display();
        this.scene.popMatrix();

        // Right face
        this.scene.pushMatrix();
        this.scene.translate(width/2, 0, 0);
        this.scene.rotate(Math.PI/2, 0, 1, 0);
        this.scene.scale(depth, height, 1);
        this.quad.display();
        this.scene.popMatrix();

        // Top face
        this.scene.pushMatrix();
        this.scene.translate(0, height/2, 0);
        this.scene.rotate(-Math.PI/2, 1, 0, 0);
        this.texture.apply();
        this.scene.scale(width, depth, 1);
        this.quad.display();
        if(isCentral) {
            this.roofMaterial.apply();
            this.scene.translate(0, 0, 0.01); 
            this.scene.scale(0.8, 0.8, 1);    
            this.roof.display();
        }
        this.scene.popMatrix();
  
        // windows
        let numFloors = Math.floor(height / this.floorHeight);  // Ensure whole number of floors
        let windowsPerFloor = this.windowsPerFloor;  
        
        for (let floor = 0; floor < numFloors; floor++) {
            if (isCentral && floor === 0) continue;
            
            for (let w = 0; w < windowsPerFloor; w++) {
                this.scene.pushMatrix();
                let y = (floor + 0.6) * this.floorHeight;
                let x = ((w + 0.5) - windowsPerFloor / 2) * (width / windowsPerFloor);
                this.scene.translate(x, y - height/2 - 0.15, depth/2 + 0.01);
                
                let scale =  0.6;
                this.scene.scale(scale, scale, 1);
                this.window.display();
                this.scene.popMatrix();
            }
        }

        // door and sign for central module
        if (isCentral) {
            // door
            this.scene.pushMatrix();
            this.doorMaterial.apply();
            this.scene.translate(0, -height / 2 + 0.4, depth / 2 + 0.01);
            this.scene.scale(0.8, 0.8, 1);
            this.door.display();
            this.scene.popMatrix();
            // sign
            this.scene.pushMatrix();
            this.signMaterial.apply();
            this.scene.translate(0, -height / 2 + 1.15, depth / 2 + 0.01);
            this.scene.scale(1.3, 0.5, 1);
            this.sign.display();
            this.scene.popMatrix();
        }
    }
}


export { MyBuilding };  