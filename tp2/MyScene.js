import { CGFscene, CGFcamera, CGFaxis } from "../lib/CGF.js";
import { MyDiamond } from "./MyDiamond.js";
import { MyParallelogram } from "./MyParallelogram.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";
import { MyTriangleBig } from "./MyTriangleBig.js";

import { CGFappearance } from "../lib/CGF.js"; 

/**
 * MyScene
 * @constructor
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
  }
  init(application) {
    super.init(application);
    
    this.initCameras();
    this.initLights();

    //Background color
    this.gl.clearColor(0.0, 0.0, 0.0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    //Initialize scene objects
    this.axis = new CGFaxis(this);
    this.diamond = new MyDiamond(this);
    this.displayDiamond = true;

    this.parallelogram = new MyParallelogram(this);
    this.displayParallelogram = true;
    this.materialParallelogram = new CGFappearance(this);
    this.materialParallelogram.setDiffuse(1, 0.97, 0, 1);  

    this.triangle1 = new MyTriangle(this);
    this.displayTriangle1 = true;
    this.materialTriangle1 = new CGFappearance(this);
    this.materialTriangle1.setDiffuse(1, 0.65, 0, 1);

    this.triangle2 = new MyTriangle(this);
    this.displayTriangle2 = true;

    this.triangle3 = new MyTriangle(this);
    this.displayTriangle3 = true;
    this.materialTriangle3 = new CGFappearance(this);
    this.materialTriangle3.setDiffuse(0.67, 0.17, 0.82, 1);

    this.triangle4 = new MyTriangleSmall(this);
    this.displayTriangle4 = true;
    this.materialTriangle4 = new CGFappearance(this);
    this.materialTriangle4.setDiffuse(1, 0.5, 0.9, 1);    

    this.triangle5 = new MyTriangle(this);
    this.displayTriangle5 = true;
    this.materialTriangle5 = new CGFappearance(this);
    this.materialTriangle5.setDiffuse(1, 0, 0, 1);
    


    //Objects connected to MyInterface
    this.displayAxis = true;
    this.scaleFactor = 1;
  }
  initLights() {
    this.lights[0].setPosition(15, 2, 5, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
  }
  initCameras() {
    this.camera = new CGFcamera(
      0.4,
      0.1,
      500,
      vec3.fromValues(15, 15, 15),
      vec3.fromValues(0, 0, 0)
    );
  }
  setDefaultAppearance() {
    this.setAmbient(0.2, 0.4, 0.8, 1.0);
    this.setDiffuse(0.2, 0.4, 0.8, 1.0);
    this.setSpecular(0.2, 0.4, 0.8, 1.0);
    this.setShininess(10.0);
  }
  display() {
    // ---- BEGIN Background, camera and axis setup
    // Clear image and depth buffer everytime we update the scene
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    // Initialize Model-View matrix as identity (no transformation
    this.updateProjectionMatrix();
    this.loadIdentity();
    // Apply transformations corresponding to the camera position relative to the origin
    this.applyViewMatrix();

    // Draw axis
    if (this.displayAxis) this.axis.display();

    this.setDefaultAppearance();

    var sca = [
      this.scaleFactor,
      0.0,
      0.0,
      0.0,
      0.0,
      this.scaleFactor,
      0.0,
      0.0,
      0.0,
      0.0,
      this.scaleFactor,
      0.0,
      0.0,
      0.0,
      0.0,
      1.0,
    ];

    this.multMatrix(sca);
    
    // ---- BEGIN Primitive drawing section

    this.pushMatrix();
    this.translate(-1.5, 3, 0);
    if (this.displayDiamond) this.diamond.display();
    this.popMatrix();
    
    this.pushMatrix();
    this.translate(-0.75, 1.25, 0);
    if (this.displayTriangle1) this.triangle1.display();
    this.popMatrix();

    this.pushMatrix();
    this.rotate(- Math.PI / 2, 0, 0, 1);
    this.translate(0.75, 0.5, 0);
    if (this.displayTriangle2) this.triangle2.display();
    this.popMatrix();

    this.pushMatrix();
    this.materialTriangle3.apply();
    this.scale(0.5, 0.5, 0.5);
    this.rotate(- 3*Math.PI /4, 0, 0, 1);
    this.translate(-2.75, 2.05, 0);
    if (this.displayTriangle3) this.triangle3.display();
    this.popMatrix();

    this.pushMatrix();
    this.materialParallelogram.apply();
    this.scale(0.75, 0.75, 0.75);
    this.rotate(Math.PI, 1, 0, 0);
    this.rotate(-3*Math.PI/4, 0, 0, 1);
    this.translate(2.5, -0.8, 0);
    if(this.displayParallelogram) this.parallelogram.display();
    this.popMatrix();
    
    this.pushMatrix();
    this.materialTriangle4.apply();
    this.translate(0.5, -1.75, 0);
    if (this.displayTriangle4) this.triangle4.display();
    this.popMatrix();

    this.pushMatrix();
    this.materialTriangle5.apply();
    this.translate(1.75, -2,0);
    this.rotate(Math.PI, 0, 0, 1);
    this.scale(0.5, 0.5, 0.5);
    if (this.displayTriangle5) this.triangle5.display();
    this.popMatrix();

  }
}