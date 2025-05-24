import { CGFobject } from '../../lib/CGF.js';

export class MyWavyTriangle extends CGFobject {
    constructor(scene, subdivisions = 5) {
        super(scene);
        this.subdivisions = subdivisions;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.texCoords = [];

        const N = this.subdivisions;

        // Triângulo com vértices:
        // Base: (-1, -1, 0) e (1, -1, 0)
        // Topo: (0, 1, 0)
        for (let i = 0; i <= N; i++) {
            for (let j = 0; j <= i; j++) {
                const u = j / i || 0;       // posição entre base esquerda e direita
                const v = i / N;            // altura normalizada

                // Barycentric weights
                const w1 = 1 - v;          // base (ambos os lados)
                const w2 = v * (1 - u);    // topo → base esquerda
                const w3 = v * u;          // topo → base direita

                const x = w1 * (-1) + w2 * 0 + w3 * 0;
                const y = w1 * (-1) + w2 * 1 + w3 * 1;
                const z = 0;

                this.vertices.push(x, y, z);
                this.texCoords.push(u, v);
            }
        }

        // Índices (careful, as always)
        let index = 0;
        for (let i = 0; i < N; i++) {
            for (let j = 0; j < i; j++) {
                let a = index;
                let b = index + i + 1;
                let c = index + i + 2;
                let d = index + 1;

                this.indices.push(a, b, c);
                this.indices.push(a, c, d);
                this.indices.push(c, b, a);
                this.indices.push(d, c, a);

                index++;
            }

            // Último triângulo da linha
            this.indices.push(index, index + i + 1, index + i + 2);
            this.indices.push(index + i + 2, index + i + 1, index);
            index++;
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}
