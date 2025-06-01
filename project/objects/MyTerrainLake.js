import { CGFobject, CGFshader, CGFtexture } from '../../lib/CGF.js';

export class MyTerrainLake extends CGFobject {
    constructor(scene, size = 400) {
        super(scene);
        this.size = size;
        this.segments = 64;
        
        this.initBuffers();
        this.initShader();
        this.initTextures();
    }
    
    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];
        
        // Gerar vértices do plano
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
        
        // Gerar índices
        for (let i = 0; i < this.segments; i++) {
            for (let j = 0; j < this.segments; j++) {
                const a = i * (this.segments + 1) + j;
                const b = a + this.segments + 1;
                
                this.indices.push(a, b, a + 1);
                this.indices.push(b, b + 1, a + 1);
            }
        }
        
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
    
    initShader() {
        this.shader = new CGFshader(this.scene.gl, "shaders/terrain.vert", "shaders/terrain.frag");
        this.shader.setUniformsValues({
            uGrassTexture: 0,
            uWaterTexture: 1,
            uMaskTexture: 2,
            uTime: 0
        });
    }
    
    initTextures() {
        this.grassTexture = new CGFtexture(this.scene, 'textures/grass.jpg');
        this.waterTexture = new CGFtexture(this.scene, 'textures/water.jpg');
        this.maskTexture = new CGFtexture(this.scene, 'textures/lake_mask.png'); // O teu mapa 400x400
    }
    
    update(time) {
        this.shader.setUniformsValues({
            uTime: time || 0
        });
    }
    
    display() {
        // Ativar texturas
        this.scene.gl.activeTexture(this.scene.gl.TEXTURE0);
        this.grassTexture.bind();
        
        this.scene.gl.activeTexture(this.scene.gl.TEXTURE1);
        this.waterTexture.bind();
        
        this.scene.gl.activeTexture(this.scene.gl.TEXTURE2);
        this.maskTexture.bind();
        
        // Usar shader customizado
        this.scene.setActiveShader(this.shader);
        
        // Renderizar
        super.display();
        
        // Voltar ao shader padrão
        this.scene.setActiveShader(this.scene.defaultShader);
    }
}