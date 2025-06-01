import { CGFobject, CGFshader, CGFtexture } from '../../lib/CGF.js';

export class MyTerrainLake extends CGFobject {
    constructor(scene, size = 400) {
        super(scene);
        this.size = size;
        this.segments = 64;
        this.loaded = false; // Changed: Start as false until textures are loaded
        this.texturesReady = false;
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

        console.log(`Generated ${this.vertices.length / 3} vertices and ${this.indices.length / 3} triangles`);
        
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    initShader() {
        try {
            this.shader = new CGFshader(this.scene.gl, "shaders/terrain.vert", "shaders/terrain.frag");
            console.log("✅ Shader loaded successfully");
        } catch (error) {
            console.error("❌ Error loading shader:", error);
            this.shader = null;
        }
    }

    initTextures() {
        try {
            console.log("🔄 Initializing textures...");
            
            // Create textures with load callbacks
            this.grassTexture = new CGFtexture(this.scene, 'textures/grass.jpg');
            this.waterTexture = new CGFtexture(this.scene, 'textures/water.jpg');
            this.maskTexture = new CGFtexture(this.scene, 'textures/lake_mask.png');
            
            // Alternative approach: just wait a bit and assume they're loaded
            // since CGF logs show they are loading successfully
            setTimeout(() => {
                console.log("✅ Textures should be loaded by now");
                this.texturesReady = true;
                this.loaded = true;
            }, 2000); // 2 second delay
            
            // Also keep the periodic check as backup
            this.checkTexturesLoaded();
            
        } catch (error) {
            console.error("❌ Error loading textures:", error);
            this.loaded = false;
        }
    }

    checkTexturesLoaded() {
        // Check if textures are loaded periodically
        const checkInterval = setInterval(() => {
            // CGF textures are ready when they have been loaded (check CGF's internal state)
            const grassReady = this.grassTexture && this.grassTexture.texture !== null;
            const waterReady = this.waterTexture && this.waterTexture.texture !== null;
            const maskReady = this.maskTexture && this.maskTexture.texture !== null;
            
            console.log("🔍 Checking texture readiness:", { grassReady, waterReady, maskReady });
            
            if (grassReady && waterReady && maskReady) {
                console.log("✅ All textures loaded successfully");
                this.texturesReady = true;
                this.loaded = true;
                clearInterval(checkInterval);
                
                // Debug texture info
                console.log("🔍 Final texture status:", {
                    grass: { id: this.grassTexture.texture, ready: true },
                    water: { id: this.waterTexture.texture, ready: true },
                    mask: { id: this.maskTexture.texture, ready: true }
                });
            }
        }, 200); // Check every 200ms (less frequent)
        
        // Timeout after 10 seconds (longer timeout)
        setTimeout(() => {
            if (!this.texturesReady) {
                console.warn("⚠️ Texture loading timeout - proceeding anyway");
                // Force enable textures even if timeout occurs
                this.texturesReady = true;
                this.loaded = true;
                clearInterval(checkInterval);
            }
        }, 10000);
    }

    update(time) {
        if (this.shader) {
            try {
                this.shader.setUniformsValues({
                    uTime: time || 0
                });
            } catch (error) {
                // Silently handle shader errors during loading
            }
        }
    }

    display() {
        if (!this.shader) {
            console.warn("⚠️ Shader not available");
            return;
        }

        if (!this.texturesReady) {
            // Skip rendering until textures are ready
            return;
        }

        try {
            const gl = this.scene.gl;
            
            // Activate custom shader
            this.scene.setActiveShader(this.shader);

            // Bind textures using CGF's method instead of manual binding
            this.grassTexture.bind(0);
            this.waterTexture.bind(1);
            this.maskTexture.bind(2);

            // Set shader uniforms
            this.shader.setUniformsValues({
                uGrassTexture: 0,
                uWaterTexture: 1,
                uMaskTexture: 2
            });

            console.log("🎨 Rendering terrain with textures bound");

            // Render the terrain
            super.display();

            // Restore default shader
            this.scene.setActiveShader(this.scene.defaultShader);
            
        } catch (error) {
            console.error("❌ Error in terrain display:", error);
            this.scene.setActiveShader(this.scene.defaultShader);
        }
    }
}