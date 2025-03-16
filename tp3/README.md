# CG 2024/2025

## Group T11G11

## TP 3 Notes

In Part 1, we added MyTangram and MyUnitCube to the scene and the GUI. We defined normals for correct lighting and created a wood-like material for the cube.

![Screenshot 1](screenshots/cg-t11g11-tp3-1.png)


Each Tangram piece got a material with high specular reflection, and MyDiamond was assigned a customizable material, set to magenta

![Screenshot 2](screenshots/cg-t11g11-tp3-2.png)


In Part 2, we created MyPrism.js, allowing for a prism with variable sides (slices) and height divisions (stacks). Initially, we implemented a single-stack version, ensuring correct normals for proper lighting. Then, we extended it to support multiple stacks, using 20 for the final column representation. The prism was imported into MyScene, hiding other elements, and transformations were applied to position it correctly.

![Screenshot 3](screenshots/cg-t11g11-tp3-3.png)


In Part 3, we derived MyCylinder.js from MyPrism.js, modifying the normals to be perpendicular to the cylindrical surface for smooth shading. Duplicate vertices were removed, improving efficiency. The cylinder was then added to MyScene with 8 slices and 20 stacks, ensuring smoother lighting transitions for a curved appearance. 

![Screenshot 4](screenshots/cg-t11g11-tp3-4.png)
