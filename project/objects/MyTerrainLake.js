import { CGFobject, CGFshader, CGFtexture } from '../../lib/CGF.js';

export class MyTerrainLake extends CGFobject {
    constructor(scene, size = 400) {
        super(scene);
        this.size = size;
        this.segments = 64;
        this.loaded = false;
        this.texturesReady = false;
        this.maskImageData = null; // Store mask image data for water detection
        this.initBuffers();
        this.initShader();
        this.initTextures();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        // Generate plane vertices
        for (let i = 0; i <= this.segments; i++) {
            for (let j = 0; j <= this.segments; j++) {
                const x = (j / this.segments - 0.5) * this.size;
                const z = (i / this.segments - 0.5) * this.size;
                const y = 0;

                this.vertices.push(x, y, z);
                this.normals.push(0, 1, 0);
                this.texCoords.push(j / this.segments, i / this.segments);
            }
        }

        // Generate indices - Fixed calculation to prevent vertex overflow
        const vertexCount = this.vertices.length / 3;
        for (let i = 0; i < this.segments; i++) {
            for (let j = 0; j < this.segments; j++) {
                const a = i * (this.segments + 1) + j;
                const b = a + this.segments + 1;
                const c = a + 1;
                const d = b + 1;

                // Check all vertices exist before adding triangles
                if (a < vertexCount && b < vertexCount && c < vertexCount && d < vertexCount) {
                    // First triangle
                    this.indices.push(a, b, c);
                    // Second triangle  
                    this.indices.push(b, d, c);
                }
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    initShader() {
        try {
            this.shader = new CGFshader(this.scene.gl, "shaders/terrain.vert", "shaders/terrain.frag");
        } catch (error) {
            this.shader = null;
        }
    }

    initTextures() {
        try {
            this.grassTexture = new CGFtexture(this.scene, 'textures/grass.jpg');
            this.waterTexture = new CGFtexture(this.scene, 'textures/water.jpg');
            this.maskTexture = new CGFtexture(this.scene, 'textures/lake_mask.png');
            
            // Load mask image data for water detection
            this.loadMaskImageData();
            
            setTimeout(() => {
                this.texturesReady = true;
                this.loaded = true;
            }, 2000);
            
        } catch (error) {
            this.loaded = false;
        }
    }

    loadMaskImageData() {
        // Create an image element to load the mask
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            // Create a canvas to extract pixel data
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = img.width;
            canvas.height = img.height;
            
            // Draw image and get pixel data
            ctx.drawImage(img, 0, 0);
            this.maskImageData = ctx.getImageData(0, 0, img.width, img.height);
            this.maskWidth = img.width;
            this.maskHeight = img.height;
        };
        img.src = 'textures/lake_mask.png';
    }

    isWater(worldX, worldZ) {
        if (!this.maskImageData) return false;
        
        // Convert world coordinates to texture coordinates (0-1)
        const texX = (worldX / this.size) + 0.5;
        const texZ = (worldZ / this.size) + 0.5;
        
        // Clamp to valid range
        if (texX < 0 || texX > 1 || texZ < 0 || texZ > 1) return false;
        
        // Convert to pixel coordinates
        const pixelX = Math.floor(texX * this.maskWidth);
        const pixelY = Math.floor(texZ * this.maskHeight);
        
        // Get pixel data (RGBA format)
        const index = (pixelY * this.maskWidth + pixelX) * 4;
        const red = this.maskImageData.data[index];
        
        // Only white (red > 200) is water
        return red > 200;
    }

    // Get water level at position (always 0 for flat lake)
    getWaterLevel(worldX, worldZ) {
        return this.isWater(worldX, worldZ) ? 0 : null;
    }

    update(time) {
        if (this.shader) {
            try {
                this.shader.setUniformsValues({
                    uTime: time || 0
                });
            } catch (error) {
                // Silent error handling
            }
        }
    }

    display() {
        if (!this.shader || !this.texturesReady) {
            return;
        }

        try {
            this.scene.setActiveShader(this.shader);

            this.grassTexture.bind(0);
            this.waterTexture.bind(1);
            this.maskTexture.bind(2);

            this.shader.setUniformsValues({
                uGrassTexture: 0,
                uWaterTexture: 1,
                uMaskTexture: 2
            });

            super.display();
            this.scene.setActiveShader(this.scene.defaultShader);
            
        } catch (error) {
            this.scene.setActiveShader(this.scene.defaultShader);
        }
    }
}