# CG 2024/2025

## Group T11G11

## Project Notes

This project is a 3D interactive scene developed using WebCGF, featuring a variety of custom objects, textures, and shaders. The main features implemented are:

- **Panoramic Environment:**  
  A large panoramic sphere surrounds the scene, textured with a sky panorama for immersive background visuals.

- **Terrain and Lake:**  
  The terrain includes a dynamic lake, rendered with a custom shader for animated water effects. The terrain and water mask are blended in the shader.

- **Building with Heliport:**  
  A multi-story building with textured windows, doors, and a rooftop heliport. The heliport features animated red lights using a custom shader.

- **Helicopter:**  
  A fully interactive helicopter with animated rotors, tilting, and movement controls (WASD for movement, P to take off, L to land, R to reset, K to fill the bucket).

- **Forest with Fire:**  
  A forest composed of multiple trees, some of which catch fire. Fire is rendered using a custom flame shader. The helicopter can extinguish the fire by filling its bucket at the lake and dropping water.

- **Materials and Textures:**  
  Use of `CGFappearance` for realistic materials, including water, foliage, trunk, metal.

- **Lighting:**  
  The scene uses a positional light source for realistic shading on all objects except those rendered with custom shaders.

- **User Interface:**  
  A GUI allows toggling wireframe, switching between Earth and the main scene, and adjusting the helicopter's speed factor.

- **Other Features:**  
  - Animated water and fire using shaders.
  - Blending enabled for transparent effects (e.g., water, fire).
  - Modular code structure with reusable objects

---
### Screenshots

![Screecshot 2](screenshots/project-t11-g11-1.png)
![Screecshot 3](screenshots/project-t11-g11-2.png)
![Screecshot 4](screenshots/project-t11-g11-3.png)
![Screecshot 1](screenshots/project-t11-g11-4.png)
![Screecshot 5](screenshots/project-t11-g11-5.jpg)
![Screecshot 6](screenshots/project-t11-g11-7.jpg)
![Screecshot 7](screenshots/project-t11-g11-8.jpg)

---
### Controls

- **W/A/S/D:** Move helicopter
- **P:** Take off
- **L:** Land (when above the heliport)
- **R:** Reset helicopter and fire
- **K:** Fill bucket (when above the lake)

---

### Authors

| Name             | Number    | E-Mail             | Contribution |
| ---------------- | --------- | ------------------ | ------------ |
| João Cordeiro    | 202205682 | up202205682@up.pt  | 50%          |
| Gonçalo Barroso  | 202207832 | up202207832@up.pt  | 50%          |