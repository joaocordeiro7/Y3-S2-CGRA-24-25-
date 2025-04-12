import {CGFobject} from '../../lib/CGF.js';
/**
 * MyQuand
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MySphere extends CGFobject {
    constructor(scene, slices, stacks, inverted) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.inverted = inverted;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        let angle = (2 * Math.PI) / this.slices;

        for (let stack = 0; stack <= this.stacks; stack++) {
            let phi = (Math.PI / this.stacks) * stack;
            let sinPhi = Math.sin(phi);
            let cosPhi = Math.cos(phi);

            for (let slice = 0; slice <= this.slices; slice++) {
                let theta = angle * slice;
                let sinTheta = Math.sin(theta);
                let cosTheta = Math.cos(theta);

                let x = cosTheta * sinPhi;
                let y = cosPhi;
                let z = sinTheta * sinPhi;

                this.vertices.push(x, y, z);

                if(this.inverted == false) {
                    this.normals.push(x, y, z);
                }
                else {
                    this.normals.push(-x, -y, -z);
                }
            }
        }

        for (let stack = 0; stack < this.stacks; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                let first = stack * (this.slices + 1) + slice;
                let second = first + this.slices + 1;

                if(this.inverted == false) {
                    this.indices.push(first, first + 1, second);
                    this.indices.push(second, first + 1, second + 1);
                }
                else {
                    this.indices.push(first, second, first + 1);
                    this.indices.push(second, second + 1, first + 1);
                }
            }
        }

        for (let stack = 0; stack <= this.stacks; stack++) {
            for (let slice = this.slices; slice >= 0; slice--) {
                let s = slice / this.slices;
                let t = stack / this.stacks;
                
                this.texCoords.push(s, t);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
    
    setFillMode() { 
		this.primitiveType=this.scene.gl.TRIANGLES;
	}

	setLineMode() 
	{ 
		this.primitiveType=this.scene.gl.LINES;
	};
}