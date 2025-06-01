  import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFtexture } from "../lib/CGF.js";
  import { MyPlane } from "./objects/MyPlane.js";
  import { MySphere } from "./objects/MySphere.js";
  import { MyPanorama } from "./objects/MyPanorama.js";
  import { MyBuilding } from "./objects/MyBuilding.js";
  import { MyTree } from "./objects/MyTree.js";
  import { MyForest } from "./objects/MyForest.js";
  import { MyHeli } from "./objects/MyHeli.js";
  import { MyCross } from "./objects/MyCross.js";
  import { MyBucket } from "./objects/MyBucket.js";
  import { MyLake } from "./objects/MyLake.js";
  import { MyFire } from "./objects/MyFire.js";
  import { MyFlame } from "./objects/MyFlame.js";
  import { MyDiamond } from "./objects/MyDiamond.js";
  import { MyUnitCubeQuad } from "./objects/MyUnitCubeQuad.js";
  import { MyTerrainLake } from "./objects/MyTerrainLake.js";

  /**
   * MyScene
   * @constructor
   */
  export class MyScene extends CGFscene {
    constructor() {
      super();
      this.selectedObject = 1;
      this.wireframe = false;
    }
    init(application) {
      super.init(application);

      this.initCameras();
      this.initLights();

      //Background color
      this.gl.clearColor(0, 0, 0, 1.0);

      this.gl.clearDepth(100.0);
      this.gl.enable(this.gl.DEPTH_TEST);
      this.gl.enable(this.gl.CULL_FACE);
      this.gl.depthFunc(this.gl.LEQUAL);

      this.enableTextures(true);

      this.setUpdatePeriod(50);

      this.earthTexture= new CGFtexture(this, 'textures/earth.jpg');
      this.panoramaTexture = new CGFtexture(this, 'textures/panorama.jpg');
      //this.grassTexture = new CGFtexture(this, 'textures/grass.jpg');
      this.trunkTexture = new CGFtexture(this, 'textures/trunk.png');
      this.foliageTexture = new CGFtexture(this, 'textures/leaf.png');
      this.helitexture = new CGFtexture(this, 'textures/yellowplate.png');
      this.helicetexture = new CGFtexture(this, 'textures/metal.png');
      this.waterTexture = new CGFtexture(this, 'textures/water.jpg');
      this.fireTexture = new CGFtexture(this, 'textures/fire.jpg');

      //Initialize scene objects
      this.axis = new CGFaxis(this, 20, 1);
      this.plane = new MyPlane(this, 64);

      this.earth = new MySphere(this, 64, 64, false);
      this.panorama = new MySphere(this, 64, 64, true);
      this.building = new MyBuilding(
        this,
        12,                     // Largura total do edifício
        4,                      // Nº andares dos módulos 
        2,                      // Nº janelas por andar
        "textures/window.jpg",    // Textura da janela 
        [0.7, 0.7, 0.7]          // Cor do edifício
      );  
      this.helicopter = new MyHeli(this, 0, 26, 0, this.helitexture, this.helicetexture, this.waterTexture);

      this.forest = new MyForest(this, 5, 4, 20, 20, this.trunkTexture, this.foliageTexture, this.fireTexture, 42);

      this.lake = new MyLake(this);
      this.lakeMaterial = new CGFappearance(this);
      this.lakeMaterial.setDiffuse(0.7, 0.7, 0.7, 1.0); 
      this.lakeMaterial.setSpecular(1, 1, 1, 1.0);
      this.lakeMaterial.setShininess(10.0);
      this.lakeMaterial.setTexture(this.waterTexture);

      this.block = new MyUnitCubeQuad(this, this.waterTexture);

      this.terrainLake = new MyTerrainLake(this, 400);

      this.displayEarth = false;

      this.speedFactor = 1.0;

      this.objects = [
        this.plane,
        this.earth,
        this.helicopter
      ];

      

      this.gl.enable(this.gl.BLEND);
      this.gl.blendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA);

    }
    initLights() {
      this.lights[0].setPosition(200, 200, 200, 1);
      this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
      this.lights[0].enable();
      this.lights[0].update();
    }
    initCameras() {
      this.camera = new CGFcamera(
        0.4,
        0.1,
        1000,
        vec3.fromValues(200, 200, 200),
        vec3.fromValues(0, 0, 0)
      );
    }

    onSelectedObjectChanged(v) {
      // update wireframe mode when the object changes
      this.onWireframeChanged(this.wireframe);
    }

    // updates the selected object's wireframe mode
    onWireframeChanged(v) {
      if (v)
        this.objects[this.selectedObject].setLineMode();
      else
        this.objects[this.selectedObject].setFillMode();

    }

    checkKeys() {
      let forward = false;
      let backward = false;

      if (this.gui.isKeyPressed("KeyW")) {
          this.helicopter.accelerate(0.01);
          forward = true;
        }
      if (this.gui.isKeyPressed("KeyS")) {
          this.helicopter.accelerate(-0.01);
          backward = true;
        }
      if (this.gui.isKeyPressed("KeyA")) {
          this.helicopter.turn(-0.05);
      }
      if (this.gui.isKeyPressed("KeyD")) {
          this.helicopter.turn(0.05);
      }
      if (this.gui.isKeyPressed("KeyP")) {
          this.helicopter.state = "takingOff";
      }
      if (this.gui.isKeyPressed("KeyL")) {
        if (this.helicopter.x > -10 && this.helicopter.x < 10 && this.helicopter.z > -10 && this.helicopter.z < 10) {
          this.helicopter.state = "landing";
        }
      }
      if (this.gui.isKeyPressed("KeyR")) { 
          this.helicopter.x = 0;
          this.helicopter.y = this.building.centralHeight * 5 + 4.2;
          this.helicopter.z = 0;
          this.helicopter.orientation = 0;
          this.helicopter.speed = 0;
          this.helicopter.state = "idle";
          this.helicopter.updateVelocityDirection();
          this.helicopter.mainHelixRotation = 0;
          this.helicopter.fireextinguished = false;
          this.forest.enableFlames();
      }
      
      if (this.gui.isKeyPressed("KeyK")) {
          this.helicopter.startFillingBucket();
      }

      this.helicopter.updateTilt(forward, backward);
      this.helicopter.updateHelix();
    }
    
    setSpeedFactor(v) {
      this.speedFactor = v;
      this.helicopter.speedFactor = v;
    }

    update(t) {
      this.time = t;
      this.checkKeys();
      this.helicopter.update(t);
      this.forest.update(t);
      this.terrainLake.update(t); 

      if (this.terrainLake.isWater(this.helicopter.x, this.helicopter.z)) {
        this.helicopter.canFillBucket = true;
      } else {
          this.helicopter.canFillBucket = false;
      }

      if (this.helicopter.fireextinguished) {
        this.forest.disableFlames();
      }

    }

    setDefaultAppearance() {
      this.setAmbient(1, 1, 1, 1.0);
      this.setDiffuse(0.7, 0.7, 0.7, 1.0);
      this.setSpecular(0.5, 0.5, 0.5, 1.0);
      this.setEmission(0.0, 0.0, 0.0, 1.0);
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
      this.lights[0].update();

      // Draw axis
      this.axis.display();

      this.setDefaultAppearance();

      if(this.displayEarth) {
        this.earthTexture.bind(0);
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.gl.LINEAR);
        this.pushMatrix();
        this.scale(10, 10, 10);
        this.translate(0, 0, 0);
        this.earth.display();
        this.popMatrix(); 
      }
      else { 
        //plano 
        /*this.grassTexture.bind(0);
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.gl.LINEAR);
        this.pushMatrix();
        this.scale(400, 1, 400); // deixar assim
        this.translate(0,0, 0);
        this.rotate(-Math.PI / 2, 1, 0, 0);
        this.plane.display();
        this.popMatrix();*/

        //panorama
        this.panoramaTexture.bind(0);
        //this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.gl.LINEAR);
        //this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.LINEAR);
        this.pushMatrix();

        const camPos = this.camera.position;
        this.translate(camPos[0], camPos[1], camPos[2]);

        this.scale(1000, 1000, 1000); // deixar assim
        this.panorama.display();
        this.popMatrix();

        this.pushMatrix();
        this.scale(5, 5, 5);
        this.translate(0, 2.0 / 5, 0); 
        this.building.display();
        this.popMatrix();

        //floresta
        this.pushMatrix();
        this.scale(10, 10, 10);
        this.translate(8, 0, 8);
        this.forest.display();
        this.popMatrix(); 

        //helicoptero
        this.pushMatrix();
        this.translate(this.helicopter.x, this.helicopter.y, this.helicopter.z);
        this.rotate(-this.helicopter.orientation, 0, 1, 0);
        this.rotate(-this.helicopter.tiltAngle, 0, 0, 1);
        //this.scale(7, 7, 7);
        this.helicopter.display();
        this.popMatrix();

        //lago
        this.pushMatrix();
        this.translate(0, -0.4, 0);
        this.terrainLake.display();
        this.popMatrix();
        
        this.pushMatrix();
        this.translate(-70, 50, 40);
        this.scale(30, 30, 30);
        //this.diamond.display();
        this.popMatrix();


      } 
    }
  }
