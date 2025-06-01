import { CGFobject } from '../../lib/CGF.js';
import { MySphere } from './MySphere.js';
import { MyCylinder } from './MyCylinder.js';
import { MyPyramid } from './MyPyramid.js';  
import { MyQuad } from './MyQuad.js';
import { MyTriangle } from './MyTriangle.js';
import { MyCross } from './MyCross.js';
import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFtexture } from "../../lib/CGF.js";
import { MyBucket } from './MyBucket.js';
import { MyLake } from './MyLake.js';
import { MyUnitCube } from './MyUnitCube.js';


export class MyHeli extends CGFobject {
    constructor(scene, x = 0, y = 0, z = 0, helitexture, helicetexture, watertexture) {
        super(scene);
        this.x = x;
        this.y = y;
        this.z = z; 
        this.helitexture = helitexture;
        this.helicetexture = helicetexture;
        this.watertexture = watertexture;
        this.filled = false;
        this.fireextinguished = false;
        this.canFillBucket = false; 

        // Partes do helicóptero
        

        this.cabin = new MySphere(scene, 40, 40, false);
        this.tail = new MyCylinder(scene, 40, 40);
        this.butt = new MyPyramid(scene, 4, 1);
        this.helixAxis = new MyCylinder(scene, 10, 10);
        this.mainHelix = new MyQuad(scene);
        this.tailHelix = new MyQuad(scene);
        this.landingGear = new MyCylinder(scene, 40, 10);
        this.helix = new MyCross(scene);
        this.bucket = new MyBucket(scene, 20, 20);
        this.bucketwater = new MyLake(scene, 20, 20);

        this.offset = 4.2;
        this.altitudeoffset = 9.2 ; 

        this.x = 0;
        this.y = this.scene.building.centralHeight * 5 + this.offset;
        this.z = 0;

        this.speed = 0;
        this.velocity = [0, 0, 0]; // vetor velocidade
        this.speedFactor = 1.0;

        this.cruiseAltitude = this.scene.building.centralHeight * 5 + this.altitudeoffset; // altitude em voo
        this.state = "idle"; // idle, takingOff, flying, landing

        this.orientation = 0; // radianos, em torno do eixo Y

        this.tiltAngle = 0; // em radianos
        this.maxTilt = Math.PI / 12; // ~15 graus
        this.tiltSpeed = 0.01;

        this.mainHelixRotation = 0; // em radianos
        this.tailHelixRotation = 0; // em radianos


        this.heliMaterial = new CGFappearance(scene);
        this.heliMaterial.setAmbient(1, 1, 1, 1.0);
        this.heliMaterial.setDiffuse(1.0, 1.0, 1.0, 1.0);
        this.heliMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.heliMaterial.setShininess(10.0);

        this.bucketAppearance = new CGFappearance(scene);
        this.bucketAppearance.setAmbient(1, 1,1, 1.0);
        this.bucketAppearance.setDiffuse(1.0, 1.0, 1.0, 1.0);
        this.bucketAppearance.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.bucketAppearance.setShininess(10.0);
        this.bucketAppearance.setTexture(this.helicetexture);


        this.bucketState = "idle";
        this.bucketY = -2;
        this.bucketWaitTime = 1000;
        this.bucketTimer = 0;
    }

    startFillingBucket() {
        if (this.state === "flying" && !this.filled && this.canFillBucket) {
            this.state = "fillingBucket";
            this.bucketState = "lowering";
            this.bucketTimer = 0;
        }
        else if (this.state === "flying" && this.filled) {
            this.state = "throwwingWater";
        }
    }

    update(t) { 
        if (this.state === "takingOff") {
            if (this.y < this.cruiseAltitude) {
                this.y += 0.1 * this.speedFactor;
            } else {
                this.state = "flying";
            }
        } else if (this.state === "flying") {
            this.x += this.velocity[0];
            this.z += this.velocity[2];
            if (Math.abs(this.speed) > 0) {
                const friction = 0.005;
                if (this.speed > 0)
                    this.speed = Math.max(0, this.speed - friction);
                else
                    this.speed = Math.min(0, this.speed + friction);
                this.updateVelocityDirection();
            }  
        } else if (this.state === "landing") {
            if (this.y > this.scene.building.centralHeight * 5 + this.offset) {
                this.y -= 0.1 * this.speedFactor;
                this.speed *= 0.95; 
            } else {
                this.state = "idle";
                this.y = this.scene.building.centralHeight * 5 + this.offset;
                this.speed = 0;
                this.velocity = [0, 0, 0];
            }
        } else if (this.state === "fillingBucket") {
      
            if (this.bucketState === "lowering") {
                if (this.bucketY > -40.2) { 
                    this.bucketY -= 1 * this.speedFactor; 
                    if (this.bucketY <= -39) {
                        this.bucketY = -39;
                        this.bucketState = "waiting";
                        this.bucketTimer = t;
                    }
                }
            }

            else if (this.bucketState === "waiting") {
                if (t - this.bucketTimer > this.bucketWaitTime) {
                    this.filled = true;
                    this.bucketState = "raising";
                    this.speed = 0;
                }
            }

            else if (this.bucketState === "raising") {
                if (this.bucketY < -2) {
                    this.bucketY += 1 * this.speedFactor;
                    if (this.bucketY >= -2) {
                        this.bucketY = -2;
                        this.bucketState = "idle";
                        this.state = "flying";
                    }
                }
            }

            return;
        } else if (this.state === "throwwingWater") {

            if (!this.throwingWaterStartTime) {
                this.throwingWaterStartTime = t;
                this.thrownSquares = [];
                this.numSquares = 20;
                for (let i = 0; i < this.numSquares; i++) {
                    this.thrownSquares.push({
                        x: (Math.random() - 0.5) * 12,
                        y: this.bucketY - 0.5,
                        z: (Math.random() - 0.5) * 12, 
                        vy: -0.07 - Math.random() * 0.05
                    });
                }
            if (this.x > 0 && this.x < 200 && this.z > 0 && this.z < 200) {
                this.fireextinguished = true;
            }
            }
        
            let allBelow = true;
            for (let sq of this.thrownSquares) {
                sq.y += sq.y;
                if (sq.y > -30) allBelow = false;
            }

            if (allBelow || t - this.throwingWaterStartTime > 2000) {
                this.state = "flying";
                this.filled = false;
                this.throwingWaterStartTime = null;
                this.thrownSquares = [];
            }

            return;
        }
    }

    updateTilt(forward, backward) {
        if(this.state !== "flying") {
            this.tiltAngle = 0;
            return;
        }
        if (forward) {
            this.tiltAngle = Math.min(this.tiltAngle + this.tiltSpeed, this.maxTilt);
        } else if (backward) {
            this.tiltAngle = Math.max(this.tiltAngle - this.tiltSpeed, -this.maxTilt);
        } else {
            if (this.tiltAngle > 0) {
                this.tiltAngle = Math.max(this.tiltAngle - this.tiltSpeed, 0);
            } else if (this.tiltAngle < 0) {
                this.tiltAngle = Math.min(this.tiltAngle + this.tiltSpeed, 0);
            }
        }
    }

    updateHelix() {
        if (this.state !== "idle") {
            this.mainHelixRotation += Math.PI / 8;
            this.mainHelixRotation %= 2 * Math.PI;
        }
    }

    turn(v) {
        this.orientation += v * this.speedFactor;
        this.updateVelocityDirection();
      }
    
    accelerate(v) {
        const newSpeed = this.speed + v * this.speedFactor;
        
        if ((this.speed >= 3 && v < 0) || (this.speed <= -3 && v > 0)) {
            this.speed += v * this.speedFactor;
        }
        else if (newSpeed >= -3 && newSpeed <= 3) {
            this.speed = newSpeed;
        }
        else {
            this.speed = Math.sign(newSpeed) * 3;
        }
        
        this.updateVelocityDirection();
    }
    
    updateVelocityDirection() {
        this.velocity[0] = this.speed * Math.cos(-this.orientation);  
        this.velocity[2] = this.speed * -Math.sin(-this.orientation);   
    }


    display() {
        this.heliMaterial.apply();

        // Cabine
        this.scene.pushMatrix();

        this.scene.scale(2.92, 1.75, 2.19); 
        this.helitexture.bind();
        this.cabin.display();
        this.scene.popMatrix();

        // Cauda
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 0, 1, 0);  
        this.scene.scale(0.51, 0.51, 7.3);
        this.scene.translate(0, 0, -0.8);
        this.tail.display();
        this.scene.popMatrix();

        // Eixo da hélice principal
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 1, 0, 0);
        this.scene.translate(0, 0, -2); 
        this.scene.scale(0.1, 0.1, 1); 
        this.helixAxis.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.scale(2,2,2);
        this.butt.display();
        this.scene.popMatrix();


        // Hélice principal
        this.scene.pushMatrix();
        this.scene.translate(0, 2.2, 0);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.scene.rotate(this.mainHelixRotation, 0, 0, 1);
        this.scene.scale(2, 2, 2);
        this.helicetexture.bind();
        this.helix.display();
        this.scene.popMatrix();

        // estrutura do fim da cauda
        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI/2, 0, 0, 1); 
        this.scene.rotate(-Math.PI/2, 0, 1, 0);
        this.scene.scale(2,2,2);
        this.scene.translate(0,-5,0);
        this.scene.scale(0.4, 1, 0.7);
        this.helitexture.bind();
        this.butt.display();
        this.scene.popMatrix();
        
        // Eixo da hélice da cauda
        this.scene.pushMatrix();
        this.scene.translate(-9.5, 0.5, 0.65);
        this.scene.scale(0.1, 0.1 , 0.85);
        this.tail.display();
        this.scene.popMatrix();

        
        // HÉLICE da cauda
        this.scene.pushMatrix();
        this.scene.translate(-9.5, 0.5, 0.95);
        this.scene.scale(0.5,0.5,1);
        this.scene.rotate(this.mainHelixRotation, 0, 0, 1);
        this.helicetexture.bind();
        this.helix.display();
        this.scene.popMatrix(); 


        // Trem de aterragem (esquerdo)
        this.scene.pushMatrix();
        this.scene.translate(1, -1.5, -1);
        this.scene.rotate(5 * Math.PI/3, 1, 0, 0);
        this.scene.scale(0.05, 0.05, 1);
        this.helicetexture.bind();
        this.landingGear.display();
        this.scene.popMatrix();

        // Trem de aterragem (esquerdo)
        this.scene.pushMatrix();
        this.scene.translate(-1, -1.5, -1);
        this.scene.rotate(5 * Math.PI/3, 1, 0, 0);
        this.scene.scale(0.05, 0.05, 1);
        this.landingGear.display();
        this.scene.popMatrix();

        // Trem de aterragem (esquerdo)
        this.scene.pushMatrix();
        this.scene.translate(0, -2, 1.3);
        this.scene.rotate(Math.PI/2, 0, 1, 0);
        this.scene.scale(0.1, 0.1, 5);
        this.landingGear.display();
        this.scene.popMatrix();


        // Trem de aterragem (esquerdo)
        this.scene.pushMatrix();
        this.scene.translate(-1, -1.5, 1);
        this.scene.rotate(-5 * Math.PI/3, 1, 0, 0);
        this.scene.scale(0.05, 0.05, 1);
        this.landingGear.display();
        this.scene.popMatrix();

        // Trem de aterragem (esquerdo)
        this.scene.pushMatrix();
        this.scene.translate(1, -1.5, 1);
        this.scene.rotate(-5 * Math.PI/3, 1, 0, 0);
        this.scene.scale(0.05, 0.05, 1);
        this.landingGear.display();
        this.scene.popMatrix();

        // Trem de aterragem (esquerdo)
        this.scene.pushMatrix();
        this.scene.translate(0, -2, -1.3);
        this.scene.rotate(Math.PI/2, 0, 1, 0);
        this.scene.scale(0.1, 0.1, 5);
        this.landingGear.display();
        this.scene.popMatrix();
        // Balde de água
        
        if (
            ["flying", "landing", "takingOff", "fillingBucket", "throwwingWater"].includes(this.scene.helicopter.state) &&
            this.scene.helicopter.y > this.scene.building.centralHeight * 5 + this.offset + 3
        ) {
            this.scene.pushMatrix();
            this.scene.rotate(-Math.PI/2, 1, 0, 0);
            this.scene.translate(0, 0, this.bucketY);
            this.helicetexture.bind();
            this.bucketAppearance.apply();
            this.bucket.display();
            this.scene.popMatrix();
        }

        if (this.filled)
        {
            // Água no balde
            this.scene.pushMatrix();
            this.scene.rotate(-Math.PI/2, 1, 0, 0);
            this.scene.translate(0, 0, this.bucketY-0.05);
            this.watertexture.bind();
            this.bucketwater.display();
            this.scene.popMatrix();
        }

        if (this.state === "throwwingWater" && this.thrownSquares) {

            // Água lançada
            this.scene.pushMatrix();
            for (let sq of this.thrownSquares) {
                this.scene.pushMatrix();

                this.scene.translate(sq.x, sq.y, sq.z);
                this.scene.scale(1, 1, 1); 

                this.scene.setDiffuse(0.0, 1.0, 1.0, 1.0);   
                this.scene.setAmbient(0.0, 0.5, 0.5, 1.0);   
                this.scene.setSpecular(0.2, 0.8, 0.8, 1.0);  
                if (!this.waterCube) this.waterCube = new MyUnitCube(this.scene);
                this.waterCube.display();
                this.scene.popMatrix();
            }
            this.scene.popMatrix();

            this.heliMaterial.apply();
        }
    }
}