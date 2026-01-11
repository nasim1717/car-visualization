import fs from 'fs';

const data = JSON.parse(fs.readFileSync('./public/models/RangeRover/scene.gltf', 'utf8'));
const names = new Set();

if (data.nodes) {
    data.nodes.forEach(node => {
        if (node.name) names.add(node.name);
    });
}

// Also check meshes if nodes point to meshes with different names (though usually node names are used for scene graph)
if (data.meshes) {
    data.meshes.forEach(mesh => {
        if (mesh.name) names.add(mesh.name);
    })
}

console.log(JSON.stringify([...names], null, 2));
